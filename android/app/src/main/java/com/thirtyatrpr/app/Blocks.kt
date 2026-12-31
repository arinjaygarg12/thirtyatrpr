@file:OptIn(ExperimentalTextApi::class)

package com.thirtyatrpr.app

import android.content.Context
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.foundation.shape.GenericShape
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.ExperimentalTextApi
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONObject

/* ---- colours: the page's own, light and after sunset ---- */
data class Look(
    val card: Color, val frame: Color, val gleam: Color, val ink: Color, val soft: Color, val well: Color, val well2: Color, val rail: Color, val head: Color, val headInk: Color, val headBtn: Color,
    val clock: Color, val track: Color, val tray: Color, val trayFrame: Color, val btn: Color, val rose: Color, val note: Color, val noteInk: Color, val bar: Color, val dark: Boolean)

val Day_ = Look(Color(0xFFFFF8E8), Color(0xFFD9B877), Color.Transparent, Color(0xFF1C1B3A), Color(0xFF4B4A6E), Color(0xFFF3E4C3), Color(0xFFF9EED4), Color(0xFFDCC99C), Color(0xFFFFD21F), Color(0xFF1C1B3A), Color(0xFFFFF2A8),
    Color(0xFF1C1B3A), Color(0xFFCFE3A4), Color(0xFF26264F), Color(0xFF12122B), Color(0xFF1F62B8), Color(0xFFC02414), Color(0xFFFFE88A), Color(0xFF1C1B3A), Color(0xFFB9D3E6), false)
val Night = Look(Color(0xFF1F1D47), Color(0xFF7A5CF0), Color(0xFF4A4596), Color(0xFFF3F0FF), Color(0xFFBDB8E4), Color(0xFF322F69), Color(0xFF29275A), Color(0xFF423E80), Color(0xFF2F2A72), Color(0xFFE4DFFF), Color(0xFF48429B),
    Color(0xFFFFD21F), Color(0xFF3F3B80), Color(0xFF1F1D47), Color(0xFF12112E), Color(0xFF2F6FD6), Color(0xFFFF9385), Color(0xFF4B3F12), Color(0xFFFFEEB0), Color(0xFF243A72), true)
val Deep = Color(0xFF1C1B3A)
val Gold = Color(0xFFFFD21F)
val Grass = Color(0xFF6FBF45)   // go ahead: the main button of a window
val LocalLook = compositionLocalOf { Day_ }

/** The look changes at sunset as slowly as the light does. */
@Composable fun lookFor(dark: Boolean): Look {
    val k by animateFloatAsState(if (dark) 1f else 0f, tween(900), label = "look")
    if (k == 0f) return Day_; if (k == 1f) return Night
    val a = Day_; val b = Night
    fun m(x: Color, y: Color) = lerp(x, y, k)
    return Look(m(a.card, b.card), m(a.frame, b.frame), m(a.gleam, b.gleam), m(a.ink, b.ink), m(a.soft, b.soft), m(a.well, b.well), m(a.well2, b.well2), m(a.rail, b.rail), m(a.head, b.head), m(a.headInk, b.headInk), m(a.headBtn, b.headBtn),
        m(a.clock, b.clock), m(a.track, b.track), m(a.tray, b.tray), m(a.trayFrame, b.trayFrame), m(a.btn, b.btn), m(a.rose, b.rose), m(a.note, b.note), m(a.noteInk, b.noteInk), m(a.bar, b.bar), dark)
}

/* ---- type ---- */
val Pix = FontFamily(Font(R.font.jersey15))
private fun fig(w: Int) = Font(R.font.figtree, FontWeight(w), variationSettings = FontVariation.Settings(FontVariation.weight(w)))
val Fig = FontFamily(fig(500), fig(600), fig(700))

@Composable fun Pixel(text: String, size: TextUnit, color: Color = LocalLook.current.ink, modifier: Modifier = Modifier, maxLines: Int = 9, align: TextAlign = TextAlign.Start) =
    BasicText(text, modifier, TextStyle(color, size, fontFamily = Pix, lineHeight = size * 1.04f, textAlign = align), maxLines = maxLines, overflow = TextOverflow.Ellipsis)
@Composable fun Plain(text: String, size: TextUnit = 14.sp, color: Color = LocalLook.current.ink, weight: Int = 500, modifier: Modifier = Modifier, maxLines: Int = 20, align: TextAlign = TextAlign.Start) =
    BasicText(text, modifier, TextStyle(color, size, FontWeight(weight), fontFamily = Fig, lineHeight = size * 1.4f, textAlign = align), maxLines = maxLines, overflow = TextOverflow.Ellipsis)

/* ---- blocks ---- */
/** A rectangle with one step cut out of each corner. */
fun notch(n: Dp, density: Float): Shape = GenericShape { s, _ ->
    val q = n.value * density
    moveTo(0f, q); lineTo(q, q); lineTo(q, 0f); lineTo(s.width - q, 0f); lineTo(s.width - q, q); lineTo(s.width, q); lineTo(s.width, s.height - q); lineTo(s.width - q, s.height - q)
    lineTo(s.width - q, s.height); lineTo(q, s.height); lineTo(q, s.height - q); lineTo(0f, s.height - q); close()
}
@Composable fun rememberNotch(n: Dp): Shape { val d = LocalDensity.current.density; return remember(n, d) { notch(n, d) } }

/** Lit along the top, dark along the foot, like every block on the campus. */
fun Modifier.lit(top: Color = Color(0x55FFFFFF), foot: Color = Color(0x44000000), t: Dp = 3.dp, f: Dp = 5.dp, side: Color = Color.Transparent) = drawBehind {
    drawRect(top, size = Size(size.width, t.toPx())); if (side != Color.Transparent) drawRect(side, size = Size(t.toPx(), size.height))
    drawRect(foot, Offset(0f, size.height - f.toPx()), Size(size.width, f.toPx()))
}

@Composable fun Panel(modifier: Modifier = Modifier, frame: Color = LocalLook.current.frame, fill: Color = LocalLook.current.card, foot: Dp = 7.dp, content: @Composable BoxScope.() -> Unit) {
    val shape = rememberNotch(5.dp); val look = LocalLook.current
    Box(modifier.clip(shape).background(frame).padding(bottom = foot)) {
        Box(Modifier.clip(shape).background(fill).drawBehind { drawRect(look.gleam, size = Size(size.width, 3.dp.toPx())) }, content = content)
    }
}

/** Anything pressable sinks a little, with a tick under the thumb. */
@Composable fun Modifier.press(role: Role = Role.Button, sink: Dp = 3.dp, label: String? = null, onClick: () -> Unit): Modifier {
    val touch = remember { MutableInteractionSource() }; val down by touch.collectIsPressedAsState(); val hap = LocalHapticFeedback.current
    val k by animateFloatAsState(if (down) 1f else 0f, spring(Spring.DampingRatioMediumBouncy, Spring.StiffnessHigh), label = "press")
    return this.graphicsLayer { translationY = k * sink.toPx() }.clickable(touch, null, role = role, onClickLabel = label) { hap.performHapticFeedback(HapticFeedbackType.TextHandleMove); onClick() }
}

@Composable fun BlockButton(text: String, modifier: Modifier = Modifier, fill: Color = LocalLook.current.btn, ink: Color = Color.White, size: TextUnit = 20.sp, pad: PaddingValues = PaddingValues(14.dp, 9.dp, 14.dp, 13.dp), icon: Int = 0, onClick: () -> Unit) {
    val c by animateColorAsState(fill, label = "btn")
    Box(modifier.press(onClick = onClick).clip(rememberNotch(4.dp)).background(c).lit(top = Color.Transparent).padding(pad), Alignment.Center) { if (icon == 0) Pixel(text, size, ink, maxLines = 2) else androidx.compose.foundation.layout.Row(verticalAlignment = Alignment.CenterVertically) { androidx.compose.foundation.Image(androidx.compose.ui.res.painterResource(icon), null, Modifier.padding(end = 12.dp).size(22.dp)); Pixel(text, size, ink, maxLines = 1) } }
}

/* ---- the site's pixel icons, 12 by 12 ---- */
class PixelIcons(c: Context) {
    private val all: Map<String, List<Triple<Int, Int, Color>>>
    init {
        val o = JSONObject(c.resources.openRawResource(R.raw.icons).bufferedReader().readText()); val cs = o.getJSONObject("colors"); val ic = o.getJSONObject("icons")
        all = ic.keys().asSequence().associateWith { k ->
            val rows = ic.getJSONArray(k)
            (0 until rows.length()).flatMap { y -> rows.getString(y).mapIndexedNotNull { x, ch -> if (ch == '.') null else Triple(x, y, hex(cs.getString(ch.toString()))) } }
        }
    }
    operator fun get(id: String) = all[id].orEmpty()
}
private var icons: PixelIcons? = null
@Composable fun PixelIcon(id: String, modifier: Modifier) {
    val c = LocalContext.current; val dots = remember(id) { (icons ?: PixelIcons(c.applicationContext).also { icons = it })[id] }
    Canvas(modifier) { val s = size.width / 12f; dots.forEach { (x, y, col) -> drawRect(col, Offset(x * s, y * s), Size(s + .5f, s + .5f)) } }
}

fun hex(s: String): Color = runCatching { Color(android.graphics.Color.parseColor(s)) }.getOrDefault(Color(0xFF8A90A8))
/** The course's colour, deep enough for white words. */
fun deepen(c: Color, k: Float) = lerp(Deep, c, k)

/** Something that is over: a trace of its colour, so what is on or still to come stands out. */
fun faded(c: Color) = deepen(lerp(Color(0xFF7D7A96), c, .45f), .72f)

/** The colour itself, only as much less bright as white words on it need: never mixed with grey or navy, which turns it dull. */
fun vivid(c: Color): Color { val o = c.convert(androidx.compose.ui.graphics.colorspace.ColorSpaces.Oklab); return if (o.red <= .56f) c else Color(.56f, o.green, o.blue, c.alpha, androidx.compose.ui.graphics.colorspace.ColorSpaces.Oklab).convert(androidx.compose.ui.graphics.colorspace.ColorSpaces.Srgb) }
