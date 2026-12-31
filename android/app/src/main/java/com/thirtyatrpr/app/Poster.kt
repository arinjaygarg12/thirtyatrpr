package com.thirtyatrpr.app

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import java.io.File

/** One class in a day's list. */
class Slot(val time: String, val name: String, val room: String, val colour: Int)

/**
 * What a notification shows, drawn in the app's own look. tag: the strip over the sign. stamp: the yellow plate of the closed one. from, to: what it was and what it is now.
 * pose: how your character stands in it (build/home.js, CUTOUTS).
 */
class Sign(val tag: String, val title: String, val line: String, val pose: String, val scene: Bitmap?, val colour: Int = BLUE, val stamp: String = "", val from: String = "", val to: String = "", val more: String = "", val slots: List<Slot> = emptyList(), val icon: Bitmap? = null, /** Somebody else than you on the sign. */ val face: Bitmap? = null, /** More than a line, written out in full as far as it fits. */ val words: String? = null) {
    companion object { const val BLUE = 0xFF1F62B8.toInt(); const val RED = 0xFFD8392B.toInt(); const val GREEN = 0xFF2C8A3E.toInt() }
}

/** Draws the signs. Everything is measured in dp and scaled once, so it is sharp on any screen. */
object Poster {
    private const val DEEP = 0xFF1C1B3A.toInt(); private const val GOLD = 0xFFFFD21F.toInt(); private const val WHITE = -1; private const val SOFT = 0xFFC9C8E8.toInt()
    val POSES = listOf("wave", "think", "cheer", "cross", "thumb", "shrug", "sleep")
    fun file(c: Context, pose: String) = File(c.filesDir, "me_$pose.webp")
    private fun you(c: Context, pose: String): Bitmap? = file(c, pose).takeIf { it.exists() }?.let { BitmapFactory.decodeFile(it.path) }

    private class Pen(c: Context) {
        val d = c.resources.displayMetrics.density.coerceIn(2f, 3f); val f = c.resources.configuration.fontScale.coerceIn(.9f, 1.25f)
        val pix: Typeface = c.resources.getFont(R.font.jersey15); val plain: Typeface = c.resources.getFont(R.font.figtree); val p = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        lateinit var k: Canvas
        fun page(w: Float, h: Float): Bitmap { val b = Bitmap.createBitmap((w * d).toInt(), (h * d).toInt(), Bitmap.Config.ARGB_8888); b.density = (160 * d).toInt(); k = Canvas(b); k.scale(d, d); return b }
        /** A box with the stepped corners of our blocks. */
        fun shape(x: Float, y: Float, w: Float, h: Float, u: Float) = Path().apply { addRect(x + 2 * u, y, x + w - 2 * u, y + h, Path.Direction.CW); addRect(x + u, y + u, x + w - u, y + h - u, Path.Direction.CW); addRect(x, y + 2 * u, x + w, y + h - 2 * u, Path.Direction.CW) }
        fun box(x: Float, y: Float, w: Float, h: Float, col: Int, u: Float = 2f, edge: Float = 3f) { k.save(); k.clipPath(shape(x, y, w, h, u)); p.shader = null; p.color = col; k.drawRect(x, y, x + w, y + h, p); if (edge > 0) { p.color = 0x33000000; k.drawRect(x, y + h - edge, x + w, y + h, p) }; k.restore() }
        private fun set(size: Float, block: Boolean, bold: Int) { p.shader = null; p.textSize = size * f; p.fontVariationSettings = null; p.typeface = if (block) pix else plain; p.fontVariationSettings = if (block) null else "'wght' $bold" }
        fun wide(s: String, size: Float, block: Boolean = true, bold: Int = 600): Float { set(size, block, bold); return p.measureText(s) }
        /** Writes s with its baseline at y, smaller if it has to be, and returns where it ends. */
        fun text(s: String, x: Float, y: Float, size: Float, col: Int, room: Float, block: Boolean = true, bold: Int = 600, right: Boolean = false): Float {
            var z = size; while (z > size * .74f && wide(s, z, block, bold) > room) z -= .5f; var t = s; if (wide(t, z, block, bold) > room) { while (t.length > 2 && p.measureText("$t\u2026") > room) t = t.dropLast(1).trimEnd(); t += "\u2026" }
            p.color = col; val w = p.measureText(t); k.drawText(t, if (right) x - w else x, y, p); return x + w
        }
        /** s in lines no wider than room, the last one cut short if there is more. */
        fun lines(s: String, size: Float, room: Float, block: Boolean, bold: Int, most: Int): List<String> {
            val out = ArrayList<String>(); var now = ""
            for (w in s.split(Regex("\\s+")).filter { it.isNotEmpty() }) { val t = if (now.isEmpty()) w else "$now $w"; if (now.isEmpty() || wide(t, size, block, bold) <= room) now = t else { out += now; now = w } }
            if (now.isNotEmpty()) out += now; return if (out.size <= most) out else out.take(most - 1) + out.drop(most - 1).joinToString(" ")
        }
        /** A picture filling a box, cut to it. at: which part of its width stays in the middle. */
        fun fill(b: Bitmap, x: Float, y: Float, w: Float, h: Float) { val s = maxOf(w / b.width, h / b.height); val sw = (w / s).toInt(); val sh = (h / s).toInt(); val l = (b.width - sw) / 2; val t = ((b.height - sh) * .6f).toInt(); p.color = WHITE; p.shader = null; k.drawBitmap(b, Rect(l, t, l + sw, t + sh), RectF(x, y, x + w, y + h), p) }
        fun put(b: Bitmap, x: Float, y: Float, h: Float) { p.color = WHITE; p.shader = null; k.drawBitmap(b, null, RectF(x, y, x + h * b.width / b.height, y + h), p) }
        /** The sky, for what has no building. */
        fun sky(x: Float, y: Float, w: Float, h: Float, night: Boolean) { p.shader = LinearGradient(0f, y, 0f, y + h, if (night) 0xFF17163A.toInt() else 0xFF58B4F0.toInt(), if (night) 0xFF4A3F86.toInt() else 0xFFCDEBFF.toInt(), Shader.TileMode.CLAMP); k.drawRect(x, y, x + w, y + h, p); p.shader = null
            if (night) { p.color = 0xFFFFF3C4.toInt(); listOf(.42f to .16f, .55f to .4f, .68f to .12f, .8f to .3f, .93f to .14f, .97f to .48f, .6f to .66f, .5f to .24f).forEachIndexed { i, (a, b) -> val s = if (i % 3 == 0) 3f else 2f; k.drawRect(x + w * a, y + h * b, x + w * a + s, y + h * b + s, p) } } }
        /** The @, yellow on dark. */
        fun mark(c: Context, x: Float, y: Float, z: Float) { box(x, y, z, z, DEEP, 1f, 0f); c.getDrawable(R.drawable.mark)?.mutate()?.let { it.setTint(GOLD); val i = z * .06f; k.save(); k.translate(x + i, y + i); k.scale((z - 2 * i) / 180, (z - 2 * i) / 180); it.setBounds(0, 0, 180, 180); it.draw(k); k.restore() } }
        fun arrow(x: Float, y: Float, col: Int) { p.color = col; k.drawRect(x, y - 1.5f, x + 9, y + 1.5f, p); for (i in 0..2) k.drawRect(x + 6 + i * 2, y - 6 + i * 2 + .5f, x + 8 + i * 2, y + 6 - i * 2 - .5f, p) }
    }
    /** Dark enough for white words. */
    /** The course's colour as it is when it is a light one, with dark words on it; any other is made dark enough for white words. */
    private fun light(c: Int) = android.graphics.Color.luminance(c) > .4f
    fun ground(c: Int) = if (light(c)) c else firm(c)
    fun ink(c: Int) = if (light(c)) DEEP else WHITE
    private fun firm(c: Int): Int { val v = FloatArray(3); android.graphics.Color.colorToHSV(c, v); var x = c; while (android.graphics.Color.luminance(x) > .18f && v[2] > .3f) { v[2] -= .03f; v[1] = (v[1] + .02f).coerceAtMost(1f); x = android.graphics.Color.HSVToColor(v) }; return x }

    /** Closed: a bar in the colour of the course with the border of all our blocks, the building, you, and what matters. clock: the room to leave for the countdown Android draws on it. */
    fun small(c: Context, s: Sign, title: String, line: String, w: Float, clock: Float = 0f): Bitmap = Pen(c).run {
        val h = 50f; val b = page(w, h); val col = ground(s.colour); val ink = ink(s.colour); val side = 62f; box(0f, 0f, w, h, col, 3f, 4.5f)
        k.save(); k.clipPath(shape(0f, 0f, w, h, 3f)); k.clipRect(0f, 0f, side, h)
        if (s.scene != null) fill(s.scene, 0f, 0f, side, h) else sky(0f, 0f, side, h, s.pose == "sleep"); val me = s.face ?: you(c, s.pose); if (me != null) { val z = 86f; put(me, side / 2 - z * me.width / me.height / 2 - 1, if (s.pose == "cheer") -1f else 1f, z) } else s.icon?.let { put(it, side / 2 - 15, 9f, 30f) }
        p.color = 0x33000000; k.drawRect(0f, h - 4.5f, side, h, p); k.restore()
        var end = w - 11f; if (clock > 0) end -= clock + 6 else if (s.stamp.isNotEmpty()) { val z = wide(s.stamp, 17f) + 14; end -= z; box(end, 11.5f, z, 25f, if (ink == DEEP) DEEP else GOLD, 1.5f, 2.5f); text(s.stamp, end + 7, 29f, 17f, if (ink == DEEP) GOLD else DEEP, z); end -= 7 }
        val x = side + 11; text(title, x, 22f, 21f, ink, end - x); text(line, x, 37.5f, 12.5f, ink, end - x, false, 650); b
    }

    /** Open: the building itself, you standing in front of it, and a sign with everything on it. */
    fun big(c: Context, s: Sign, w: Float): Bitmap = if (s.words != null) said(c, s, w) else Pen(c).run {
        val list = s.slots.take(6); val plates = s.to.isNotEmpty(); val up = 1 + (f - 1) * .8f; val sign = if (list.isNotEmpty()) 58 * up + list.size * 25 * up + (if (s.slots.size > 6) 16 else 0) else (76 + (if (plates) 36 else 0) + (if (s.more.isNotEmpty()) 17 else 0)) * up + 4; val h = maxOf(sign + 20, 136f)
        val b = page(w, h); val me = you(c, s.pose); val pw = if (me == null) w - 20 else if (list.isNotEmpty()) w * .71f else w * .6f
        k.save(); k.clipPath(shape(0f, 0f, w, h, 3.5f)); if (s.scene != null) fill(s.scene, 0f, 0f, w, h) else sky(0f, 0f, w, h, s.pose == "sleep")
        if (me != null) { val z = minOf(h * 1.04f, 158f); val mw = z * me.width / me.height; put(me, minOf(w - mw * .93f, maxOf(w - mw * 1.05f, pw + (w - pw) / 2 - mw / 2 + 4)), h - z, z) }
        k.restore()
        val x = 10f; val y = (h - sign) / 2; box(x, y, pw, sign, DEEP, 3f, 4f); k.save(); k.clipPath(shape(x, y, pw, sign, 3f)); p.color = ground(s.colour); k.drawRect(x, y, x + pw, y + 24 * up, p); k.restore(); mark(c, x + 7, y + 4 * up, 16 * up); text(s.tag, x + 29 * up, y + 17.5f * up, 16f, ink(s.colour), pw - 40 * up)
        val r = pw - 24; if (list.isNotEmpty()) {
            text(s.title, x + 12, y + 45 * up, 21f, WHITE, r); var q = y + 53 * up; val first = minOf(list.maxOf { wide(it.time, 15.5f) }, r * .42f); list.forEach { o -> val i = ink(o.colour); box(x + 8, q, pw - 16, 22 * up, ground(o.colour), 1.5f, 2.5f); val a = text(o.time, x + 15, q + 15.3f * up, 15.5f, i, first + 1); val z = if (o.room.isEmpty()) 0f else minOf(wide(o.room, 11.5f, false, 600), r * .34f); if (z > 0) text(o.room, x + pw - 15, q + 14.8f * up, 11.5f, i, z + 1, false, 600, true); val n = maxOf(a, x + 15 + first) + 9; text(o.name, n, q + 15.3f * up, 15.5f, i, x + pw - 21 - z - n); q += 25 * up }
            if (s.slots.size > 6) text("and ${s.slots.size - 6} more", x + 12, q + 10, 11.5f, SOFT, r, false)
        } else {
            var q = y + 48 * up; text(s.title, x + 12, q, 27f, WHITE, r); q += 18 * up; if (s.line.isNotEmpty()) text(s.line, x + 12, q, 13f, SOFT, r, false, 600); q += 9
            if (plates && s.from.isEmpty()) { val z = minOf(wide(s.to, 19f) + 14, r); box(x + 12, q, z, 26 * up, GOLD, 1.5f, 2.5f); text(s.to, x + 19, q + 18.5f * up, 19f, DEEP, z - 13); q += 33 * up } else if (plates) { val room = r - 23; val z = wide(s.to, 19f) + 14; val o = minOf(wide(s.from, 17f) + 12, room - minOf(z, room * .6f)); box(x + 12, q, o, 26 * up, 0xFF3A3970.toInt(), 1.5f, 2.5f); val e = text(s.from, x + 18, q + 18 * up, 17f, SOFT, o - 12); p.color = 0xFFFF6B5E.toInt(); k.drawRect(x + 15, q + 12 * up, e + 3, q + 14 * up, p); arrow(x + 12 + o + 6, q + 13 * up, WHITE); val n = x + 12 + o + 23; val t = minOf(z, x + pw - 12 - n); box(n, q, t, 26 * up, GOLD, 1.5f, 2.5f); text(s.to, n + 7, q + 18.5f * up, 19f, DEEP, t - 13); q += 33 * up }
            if (s.more.isNotEmpty()) text(s.more, x + 12, q + 9, 12f, SOFT, r, false, 500)
        }
        b
    }
    /** Open, with something written out: the headline, the words and who says them. */
    private fun said(c: Context, s: Sign, w: Float): Bitmap = Pen(c).run {
        val up = 1 + (f - 1) * .8f; val pw = if (s.face == null) w - 20 else w * .66f; val r = pw - 24; val head = lines(s.title, 23f, r, true, 0, 2); val body = lines(s.words.orEmpty(), 13f, r, false, 600, 4)
        val sign = (24 + 9 + head.size * 23 + body.size * 16.5f + (if (body.isEmpty()) 0 else 3) + 24) * up; val h = maxOf(sign + 20, 136f); val b = page(w, h)
        k.save(); k.clipPath(shape(0f, 0f, w, h, 3.5f)); if (s.scene != null) fill(s.scene, 0f, 0f, w, h) else sky(0f, 0f, w, h, false)
        s.face?.let { val z = 152f; val mw = z * it.width / it.height; put(it, w - mw * .9f, h - z, z) }; k.restore()
        val x = 10f; var q = (h - sign) / 2; box(x, q, pw, sign, DEEP, 3f, 4f); k.save(); k.clipPath(shape(x, q, pw, sign, 3f)); p.color = ground(s.colour); k.drawRect(x, q, x + pw, q + 24 * up, p); k.restore(); mark(c, x + 7, q + 4 * up, 16 * up); text(s.tag, x + 29 * up, q + 17.5f * up, 16f, ink(s.colour), pw - 40 * up)
        q += 29 * up; head.forEach { q += 23 * up; text(it, x + 12, q - 3 * up, 23f, WHITE, r) }; if (body.isNotEmpty()) q += 3 * up; body.forEach { q += 16.5f * up; text(it, x + 12, q - 2 * up, 13f, 0xFFE9E8FA.toInt(), r, false, 600) }
        text(s.more, x + 12, q + 16 * up, 12f, GOLD, r, false, 700); b
    }
    /** One of our buttons. */
    fun button(c: Context, words: String, col: Int, ink: Int, least: Float = 0f): Bitmap = Pen(c).run { val w = maxOf(wide(words, 19f) + 30, least); val b = page(w, 38f); box(0f, 0f, w, 38f, col, 2.5f, 4.5f); val z = wide(words, 19f); text(words, (w - z) / 2, 23.5f, 19f, ink, z + 2); b }
}
