package app.turbokeep.android

import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import android.os.Handler
import android.os.HandlerThread
import android.os.IBinder
import android.os.Message
import android.os.Messenger
import org.json.JSONObject
import java.security.MessageDigest

/**
 * Voice hook for TurboDroid Auto (spec: docs/turbosuite-hooks.md in TurboNZL/turbodroid-auto). The app gives its voice commands as data and
 * runs them when asked; TurboDroid Auto does the listening and matching. A bound Messenger service: what = 1 DESCRIBE, what = 2 INVOKE,
 * the JSON travels in the "json" string of the Bundle.
 *
 * Only the TurboDroid Auto app may call it: its package name AND its signing certificate (the TurboSuite key) are checked on every message,
 * so another app cannot send commands by claiming the same action or the same name. Apps are signed with different keys today, which is
 * why this checks the caller's certificate itself instead of using a signature permission.
 */
abstract class DroidAutoHookService : Service() {
    /** package name -> SHA-256 (lowercase hex) of the signing certificate of the apps allowed to call */
    protected open val trustedCallers: Map<String, String> = mapOf(
        "turbonzl.turbodroidauto.android" to "5039379be5058a5ed1c1299b79ecf2304efda0e1fe75e8e62d91d656f5a11364",
    )

    /** `{"v":1,"app":"id","name":"Name","commands":[{"id":"..","sentences":[".."]}]}` */
    protected abstract fun describe(): JSONObject

    /** Runs a command. Blocking (called on a background thread). Returns ok and the sentence to read aloud. */
    protected abstract fun invoke(command: String, captures: Map<String, String>, lang: String): Pair<Boolean, String>

    private val thread = HandlerThread("droid-auto-hook").apply { start() }
    private val messenger by lazy {
        Messenger(object : Handler(thread.looper) {
            override fun handleMessage(msg: Message) = onMessage(msg)
        })
    }

    override fun onBind(intent: Intent?): IBinder = messenger.binder

    override fun onDestroy() {
        thread.quit()
        super.onDestroy()
    }

    private fun onMessage(msg: Message) {
        val out = try {
            when {
                !callerIsTrusted(msg.sendingUid) -> reply(false, "Not allowed")
                msg.what == 1 -> describe().toString()
                msg.what == 2 -> {
                    val req = JSONObject(msg.data?.getString("json") ?: "{}")
                    val caps = req.optJSONObject("captures")
                    val map = caps?.keys()?.asSequence()?.associateWith { caps.optString(it) } ?: emptyMap()
                    val (ok, speech) = invoke(req.optString("command"), map, req.optString("lang", "en"))
                    reply(ok, speech)
                }
                else -> "{}"
            }
        } catch (e: Exception) {
            reply(false, "Something went wrong")
        }
        val answer = Message.obtain(null, msg.what).apply { data = Bundle().apply { putString("json", out) } }
        try { msg.replyTo?.send(answer) } catch (_: Exception) {}
    }

    private fun reply(ok: Boolean, speech: String) = JSONObject().put("ok", ok).put("speech", speech).toString()

    private fun callerIsTrusted(uid: Int): Boolean {
        val pm = packageManager
        for (pkg in pm.getPackagesForUid(uid) ?: return false) {
            val expected = trustedCallers[pkg] ?: continue
            val signers = pm.getPackageInfo(pkg, PackageManager.GET_SIGNING_CERTIFICATES).signingInfo?.apkContentsSigners ?: continue
            if (signers.any { sha256(it.toByteArray()) == expected }) return true
        }
        return false
    }

    private fun sha256(bytes: ByteArray) = MessageDigest.getInstance("SHA-256").digest(bytes).joinToString("") { "%02x".format(it) }
}
