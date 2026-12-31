package com.thirtyatrpr.app

import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import org.json.JSONArray
import org.json.JSONObject

/** Everything the page says about the day on show. */
@Immutable data class Lesson(val key: String, val start: Int, val end: Int, val title: String, val who: String, val where: String, val desc: String, val moved: String, val color: Color, val state: String, val note: String, val link: String, val picture: String, val guess: String = "", val tag: String = "")
@Immutable data class WeekDay(val iso: String, val n: Int, val today: Boolean, val colors: List<Color>)
@Immutable data class Tile(val id: String, val name: String, val color: Color, val badge: String)
@Immutable data class Leaf(val iso: String, val till: String, val text: String, val exam: Boolean, val inDays: Int)

@Immutable data class Day(
    val screen: String = "home", val ready: Boolean = false, val told: Boolean = false, val me: String = "", val hello: String = "", val t: Int = 0, val from: Int = 420, val to: Int = 1320, val clock: String = "", val iso: String = "", val today: String = "",
    val long: String = "", val name: String = "", val live: Boolean = true, val sunUp: Boolean = true, val dark: Boolean = false, val weather: String = "", val wind: String = "", val title: String = "Opening the campus", val lines: List<String> = emptyList(),
    val acts: List<String> = emptyList(), val items: List<Lesson> = emptyList(), val week: List<WeekDay> = emptyList(), val wait: String = "", val saved: String = "", val note: String = "", val empty: String = "", val next: String = "", val rest: String = "", val dates: List<Leaf> = emptyList(),
    val tiles: List<Tile> = STARTERS, val names: Boolean = false, val room: String = "", val pane: Pane? = null, val ask: Ask? = null,
    /** Whose timetable is open when it isn't yours, and whether a screen led to this one. */
    val whose: String = "", val deep: Boolean = false,
    /** The entry number whose Google account is connected. */
    val google: String = "", val phone: String = "", /** No number given yet, and not said no to. */ val askTel: Boolean = false, val settling: Boolean = false, val done: Boolean = false, /** An announcement not read yet, and who made it. */ val news: Pair<String, String>? = null, /** A branch rep, who may change classes. */ val rep: Boolean = false, /** Red banners: what it is, and the line under it. */ val alarm: List<Pair<String, String>> = emptyList()) {
    companion object {
        /** The tiles before the page has loaded. */
        val STARTERS = listOf("timetable" to "Timetable", "map" to "Campus map", "attendance" to "Attendance", "mess" to "Food", "exams" to "Exams", "squads" to "Squads", "buses" to "Buses", "rooms" to "Free rooms", "spectate" to "Spectate", "resources" to "Resources", "team" to "Team", "find" to "Find")
            .zip(listOf(0xFF2F86E0, 0xFF35B44A, 0xFFFFC21A, 0xFFFF8A1F, 0xFFEA3F2E, 0xFFF0559B, 0xFF8A54D6, 0xFF12A5A0, 0xFF38AEF0, 0xFF46558F, 0xFFC43FA8, 0xFFFFE9BD)) { a, c -> Tile(a.first, a.second, Color(c), "") }
        private fun <T> JSONArray?.each(f: (JSONObject) -> T): List<T> = if (this == null) emptyList() else (0 until length()).map { f(getJSONObject(it)) }
        private fun JSONArray?.words(): List<String> = if (this == null) emptyList() else (0 until length()).map { getString(it) }
        fun of(o: JSONObject) = Day(
            o.getString("screen"), o.getBoolean("ready"), true, o.getString("me"), o.getString("hello"), o.getInt("t"), o.getInt("from"), o.getInt("to"), o.getString("clock"), o.getString("iso"), o.getString("today"),
            o.getString("day"), o.getString("dayName"), o.getBoolean("live"), o.getBoolean("up"), o.getBoolean("dark"), o.getString("wx"), o.getString("wind"), o.getString("title"), o.optJSONArray("lines").words().filter { it.isNotBlank() },
            o.optJSONArray("acts").words(),
            o.optJSONArray("items").each { Lesson(it.getString("k"), it.getInt("s"), it.getInt("e"), it.getString("title"), it.getString("who"), it.getString("where"), it.getString("desc"), it.getString("moved"), hex(it.getString("c")), it.getString("st"), it.getString("note"), it.getString("link"), it.getString("pic"), it.optString("guess"), it.optString("tag")) },
            o.optJSONArray("week").each { w -> WeekDay(w.getString("iso"), w.getInt("n"), w.getBoolean("today"), w.optJSONArray("c").words().map(::hex)) },
            o.getString("wait"), o.getString("saved"), o.getString("note"), o.getString("empty"), o.getString("next"), o.optString("rest"),
            o.optJSONArray("free").each { Leaf(it.getString("iso"), it.getString("till"), it.getString("text"), it.getBoolean("exam"), it.getInt("in")) },
            o.optJSONArray("tiles").each { Tile(it.getString("id"), it.getString("name"), hex(it.getString("c")), it.getString("badge")) }, o.getBoolean("names"), o.getString("room"),
            o.optJSONObject("pane")?.let { Pane(it.getString("id"), it.getJSONObject("d").toString()) },
            o.optJSONObject("ask")?.let { a -> Ask(a.getString("kind"), a.getString("title"), a.getString("text"), a.getString("skip"), a.list("all").map { it.getString("id") to it.getString("name") }, a.toString()) }, o.optString("whose"), o.optBoolean("deep"), o.optString("google"), o.optString("phone"), o.optBoolean("askTel"), o.optBoolean("settling"), o.optBoolean("done"), o.optJSONObject("news")?.let { it.getString("h") to it.getString("by") }, o.optBoolean("rep"), o.list("alarm").map { it.getString("t") to it.getString("s") })
    }
}

/** What one screen needs, as the page worked it out. Two are the same when their words are. */
@Immutable data class Pane(val id: String, val raw: String) { val d: JSONObject by lazy { JSONObject(raw) } }
@Immutable data class Ask(val kind: String, val title: String, val text: String, val skip: String, val all: List<Pair<String, String>>, val raw: String) { val d: JSONObject by lazy { JSONObject(raw) } }
fun JSONObject.list(k: String): List<JSONObject> = optJSONArray(k)?.let { a -> (0 until a.length()).map { a.getJSONObject(it) } } ?: emptyList()
fun JSONObject.words(k: String): List<String> = optJSONArray(k)?.let { a -> (0 until a.length()).map { a.getString(it) } } ?: emptyList()
fun JSONObject.leaf() = Leaf(getString("iso"), getString("till"), getString("text"), getBoolean("exam"), getInt("in"))

fun clock(m: Int): Pair<String, String> { val h = (m / 60) % 24; return "%d:%02d".format(if (h % 12 == 0) 12 else h % 12, m % 60) to if (h < 12) "AM" else "PM" }
fun time(m: Int) = clock(m).let { it.first + "\u00a0" + it.second }
fun long(m: Int): String { val h = m / 60; val r = m % 60; return listOfNotNull(if (h > 0) "$h\u00a0h" else null, if (r > 0 || h == 0) "$r\u00a0min" else null).joinToString(" ") }
