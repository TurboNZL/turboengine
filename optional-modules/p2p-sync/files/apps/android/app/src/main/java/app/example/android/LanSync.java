package app.example.android;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.Locale;

/**
 * LAN sync, the phone's half: while the person has "Sync with a computer" open, a tiny HTTP server on the local network hands out this
 * phone's history and takes the computer's. Both are sealed backups (AES-GCM, key from the pairing code, see src/core/backup.ts), so the
 * server never sees plain history and anyone else on the network gets only ciphertext. It answers two requests and stops after 10 minutes.
 */
final class LanSync {
    static final int PORT = 8765;
    /** Computers on the network ask "EXSYNC?" here; the phone answers with its name and sync port while its sync screen is open. */
    static final int DISCOVERY_PORT = 8766;
    private DatagramSocket discovery;
    private static final long LIFETIME_MS = 10 * 60 * 1000;
    private static final int MAX_BODY = 64 * 1024 * 1024;

    private ServerSocket server;
    private volatile String outgoing = "";
    private volatile String incoming = null;
    private volatile long until;
    /** (round 23) a computer asking to pair: its name and address, and the person's answer on the phone ("" waiting, "yes", "no") */
    private volatile String askName = null, askFrom = null, askAnswer = "", code = "";

    /** The code the sealed backups use; it goes to the computer only after the person accepts it on the phone. */
    synchronized void setCode(String c) { code = c == null ? "" : c; askName = null; askFrom = null; askAnswer = ""; }
    /** The computer waiting for an answer, or null. */
    String asking() { return askName != null && askAnswer.isEmpty() ? askName : null; }
    synchronized void answer(boolean yes) { if (askName != null) askAnswer = yes ? "yes" : "no"; }

    synchronized String start(String sealedJson) {
        stop();
        outgoing = sealedJson == null ? "" : sealedJson;
        incoming = null;
        until = System.currentTimeMillis() + LIFETIME_MS;
        try {
            ServerSocket s = new ServerSocket();
            s.setReuseAddress(true);
            s.bind(new java.net.InetSocketAddress(PORT));
            s.setSoTimeout(1000);
            server = s;
        } catch (Exception e) {
            return "";
        }
        startDiscovery();
        final ServerSocket s = server;
        Thread t = new Thread(() -> loop(s), "the app LAN sync");
        t.setDaemon(true);
        t.start();
        String ip = localAddress();
        return ip == null ? "" : "http://" + ip + ":" + PORT;
    }

    private void startDiscovery() {
        try {
            DatagramSocket d = new DatagramSocket(null);
            d.setReuseAddress(true);
            d.bind(new java.net.InetSocketAddress(DISCOVERY_PORT));
            discovery = d;
            Thread t = new Thread(() -> answerProbes(d), "the app LAN discovery");
            t.setDaemon(true);
            t.start();
        } catch (Exception e) {
            discovery = null; // typing the address still works
        }
    }

    private void answerProbes(DatagramSocket d) {
        byte[] buf = new byte[64];
        while (!d.isClosed()) {
            try {
                DatagramPacket p = new DatagramPacket(buf, buf.length);
                d.receive(p);
                String got = new String(p.getData(), 0, p.getLength(), StandardCharsets.US_ASCII).trim();
                if (!got.equals("EXSYNC?") || !Policy.privateIpv4(p.getAddress().getHostAddress())) continue;
                byte[] r = ("{\"tv\":1,\"name\":" + org.json.JSONObject.quote(name) + ",\"port\":" + PORT + "}").getBytes(StandardCharsets.UTF_8);
                d.send(new DatagramPacket(r, r.length, p.getAddress(), p.getPort()));
            } catch (Exception e) {
                if (d.isClosed()) return;
            }
        }
    }

    /** What computers see in the list of phones that answered (the phone's model, not a person's name). */
    volatile String name = "Phone";

    synchronized void stop() {
        if (discovery != null) {
            discovery.close();
            discovery = null;
        }
        if (server != null) {
            try {
                server.close();
            } catch (Exception ignored) {
                // closed
            }
            server = null;
        }
    }

    /** The computer's sealed history once it has sent it, then null again. */
    String take() {
        String in = incoming;
        incoming = null;
        return in;
    }

    boolean running() {
        return server != null && System.currentTimeMillis() < until;
    }

    private void loop(ServerSocket s) {
        while (!s.isClosed() && System.currentTimeMillis() < until) {
            try (Socket c = s.accept()) {
                c.setSoTimeout(15000);
                handle(c);
            } catch (java.net.SocketTimeoutException ignored) {
                // check the time and the socket again
            } catch (Exception ignored) {
                // one bad request must not stop the server
            }
        }
        synchronized (this) {
            if (server == s) stop();
        }
    }

    private void handle(Socket c) throws Exception {
        InputStream in = new BufferedInputStream(c.getInputStream());
        String request = line(in);
        int length = 0;
        for (String h; !(h = line(in)).isEmpty(); ) {
            String low = h.toLowerCase(Locale.ROOT);
            if (low.startsWith("content-length:")) length = Integer.parseInt(low.substring(15).trim());
        }
        String[] parts = request.split(" ");
        String method = parts.length > 0 ? parts[0] : "", path = parts.length > 1 ? parts[1] : "";
        OutputStream out = c.getOutputStream();
        String from = c.getInetAddress().getHostAddress();
        if (path.equals("/example-sync/hello")) {
            reply(out, 200, "{\"tv\":1,\"name\":" + org.json.JSONObject.quote(name) + "}");
        } else if (path.equals("/example-sync/ask") && method.equals("POST") && length > 0 && length <= 2000) {
            // a computer asks to pair: the phone shows its name and the person accepts or declines; only then does that computer get the code
            byte[] body = new byte[length];
            for (int off = 0, n; off < length && (n = in.read(body, off, length - off)) > 0; ) off += n;
            String name = "A computer";
            try { name = new org.json.JSONObject(new String(body, StandardCharsets.UTF_8)).optString("device", name).replaceAll("[^\\w .()-]", "").trim(); } catch (Exception ignored) { /* keep the default */ }
            if (name.isEmpty()) name = "A computer";
            synchronized (this) { askName = name.length() > 40 ? name.substring(0, 40) : name; askFrom = from; askAnswer = ""; }
            reply(out, 200, "{\"state\":\"waiting\"}");
        } else if (path.equals("/example-sync/ask") && method.equals("GET")) {
            String st = !from.equals(askFrom) ? "none" : askAnswer.isEmpty() ? "waiting" : askAnswer;
            reply(out, 200, st.equals("yes") ? "{\"state\":\"yes\",\"code\":" + org.json.JSONObject.quote(code) + "}" : "{\"state\":\"" + st + "\"}");
        } else if (method.equals("OPTIONS")) {
            reply(out, 204, "");
        } else if (!path.equals("/example-sync")) {
            reply(out, 404, "not found");
        } else if (method.equals("GET")) {
            reply(out, 200, outgoing);
        } else if (method.equals("POST") && length > 0 && length <= MAX_BODY) {
            byte[] body = new byte[length];
            for (int off = 0, n; off < length && (n = in.read(body, off, length - off)) > 0; ) off += n;
            incoming = new String(body, StandardCharsets.UTF_8);
            reply(out, 200, "{\"ok\":true}");
        } else {
            reply(out, 400, "bad request");
        }
    }

    private static void reply(OutputStream out, int code, String body) throws Exception {
        byte[] b = body.getBytes(StandardCharsets.UTF_8);
        String head = "HTTP/1.1 " + code + " " + (code < 300 ? "OK" : "Error") + "\r\nContent-Type: application/json; charset=utf-8\r\nContent-Length: " + b.length
                + "\r\nAccess-Control-Allow-Origin: *\r\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\r\nAccess-Control-Allow-Headers: Content-Type\r\nConnection: close\r\n\r\n";
        out.write(head.getBytes(StandardCharsets.US_ASCII));
        out.write(b);
        out.flush();
    }

    private static String line(InputStream in) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        for (int ch; (ch = in.read()) != -1 && ch != '\n'; ) {
            if (ch != '\r') b.write(ch);
            if (b.size() > 8192) break;
        }
        return b.toString("US-ASCII");
    }

    /** This phone's address on the local network (Wi-Fi or hotspot), or null. */
    static String localAddress() {
        try {
            for (NetworkInterface ni : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp() || ni.isLoopback()) continue;
                for (InetAddress a : Collections.list(ni.getInetAddresses())) {
                    if (a instanceof Inet4Address && a.isSiteLocalAddress()) return a.getHostAddress();
                }
            }
        } catch (Exception ignored) {
            // none
        }
        return null;
    }
}
