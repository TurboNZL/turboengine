// org.json as the painter reads it.
@file:Suppress("unused")
package org.json

import kotlinx.serialization.json.*

private fun wrap(e: JsonElement): Any? = when (e) {
    is JsonNull -> null
    is JsonObject -> JSONObject(LinkedHashMap<String, Any?>().also { m -> for ((k, v) in e) m[k] = wrap(v) })
    is JsonArray -> JSONArray(e.map { wrap(it) }.toMutableList())
    is JsonPrimitive -> if (e.isString) e.content else e.booleanOrNull ?: e.intOrNull ?: e.longOrNull ?: e.doubleOrNull ?: e.content
}

private fun unwrap(v: Any?): JsonElement = when (v) {
    null -> JsonNull
    is JSONObject, is JSONArray -> Json.parseToJsonElement(v.toString())
    is Boolean -> JsonPrimitive(v)
    is Number -> JsonPrimitive(v)
    else -> JsonPrimitive(v.toString())
}

class JSONObject internal constructor(private val map: LinkedHashMap<String, Any?>) {
    constructor() : this(LinkedHashMap())
    constructor(text: String) : this((wrap(Json.parseToJsonElement(text)) as JSONObject).map)
    fun has(k: String) = k in map
    fun isNull(k: String) = map[k] == null
    fun length() = map.size
    fun keys(): Iterator<String> = map.keys.toList().iterator()
    fun opt(k: String): Any? = map[k]
    fun get(k: String): Any = map[k] ?: error("no $k")
    fun put(k: String, v: Any?): JSONObject { if (v == null) map.remove(k) else map[k] = v; return this }
    fun getString(k: String) = get(k).toString()
    fun getBoolean(k: String) = get(k) as Boolean
    fun getInt(k: String) = (get(k) as Number).toInt()
    fun getDouble(k: String) = (get(k) as Number).toDouble()
    fun getJSONObject(k: String) = get(k) as JSONObject
    fun getJSONArray(k: String) = get(k) as JSONArray
    fun optString(k: String, or: String = "") = map[k]?.toString() ?: or
    fun optBoolean(k: String, or: Boolean = false) = map[k] as? Boolean ?: or
    fun optInt(k: String, or: Int = 0) = (map[k] as? Number)?.toInt() ?: (map[k] as? String)?.toIntOrNull() ?: or
    fun optLong(k: String, or: Long = 0) = (map[k] as? Number)?.toLong() ?: or
    fun optDouble(k: String, or: Double = Double.NaN) = (map[k] as? Number)?.toDouble() ?: or
    fun optJSONObject(k: String) = map[k] as? JSONObject
    fun optJSONArray(k: String) = map[k] as? JSONArray
    override fun toString(): String = JsonObject(map.mapValues { unwrap(it.value) }).toString()
}
class JSONArray internal constructor(private val list: MutableList<Any?>) {
    constructor() : this(mutableListOf<Any?>())
    constructor(text: String) : this((wrap(Json.parseToJsonElement(text)) as JSONArray).list)
    fun length() = list.size
    fun opt(i: Int): Any? = list.getOrNull(i)
    fun get(i: Int): Any = list[i] ?: error("null at $i")
    fun put(v: Any?): JSONArray { list.add(v); return this }
    fun getString(i: Int) = get(i).toString()
    fun getInt(i: Int) = (get(i) as Number).toInt()
    fun getDouble(i: Int) = (get(i) as Number).toDouble()
    fun getBoolean(i: Int) = get(i) as Boolean
    fun getJSONObject(i: Int) = get(i) as JSONObject
    fun getJSONArray(i: Int) = get(i) as JSONArray
    fun optString(i: Int, or: String = "") = list.getOrNull(i)?.toString() ?: or
    fun optDouble(i: Int, or: Double = Double.NaN) = (list.getOrNull(i) as? Number)?.toDouble() ?: or
    fun optInt(i: Int, or: Int = 0) = (list.getOrNull(i) as? Number)?.toInt() ?: or
    fun optJSONObject(i: Int) = list.getOrNull(i) as? JSONObject
    fun optJSONArray(i: Int) = list.getOrNull(i) as? JSONArray
    override fun toString(): String = JsonArray(list.map { unwrap(it) }).toString()
}
