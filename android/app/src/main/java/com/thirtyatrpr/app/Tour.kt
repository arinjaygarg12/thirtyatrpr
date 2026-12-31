package com.thirtyatrpr.app

import android.content.Context
import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.roundToInt

private const val TOUR_PREFS = "thirtyatrpr_tour"

fun tourDone(ctx: Context, entry: String): Boolean =
    entry.isEmpty() || ctx.getSharedPreferences(TOUR_PREFS, Context.MODE_PRIVATE).getBoolean(entry, false)

fun markTourDone(ctx: Context, entry: String) {
    if (entry.isNotEmpty()) ctx.getSharedPreferences(TOUR_PREFS, Context.MODE_PRIVATE).edit().putBoolean(entry, true).apply()
}

private data class TourStep(val id: String, val spotKey: String, val icon: String, val accent: Color, val title: String, val text: String, val padDp: Float = 8f)

private fun buildTourSteps(act: MainActivity, day: Day): List<TourStep> {
    val all = buildList {
        add(TourStep("menu", "tray", "timetable", Color(0xFF2F86E0), "App menu", "Everything in the app opens from here.", 6f))
        add(TourStep("attendance", "attendance", "attendance", Color(0xFFFFC21A), "Attendance", "It can mark your classes for you, from where you are and the phones around you. Allow it when it asks.", 8f))
        add(TourStep("squads", "squads", "squads", Color(0xFFF0559B), "Squads", "Make a squad and see your friends' timetables next to yours. It finds when you're all free, so you can have a burger together.", 8f))
        add(TourStep("spectate", "spectate", "spectate", Color(0xFF38AEF0), "Spectate", "See when any group is free, for example to plan a club session for them.", 8f))
        add(TourStep("find", "find", "find", Color(0xFFFFF0CC), "Find", "Can't find something in the app? Search for it here :)", 8f))
        add(TourStep("resources", "resources", "resources", Color(0xFF46558F), "Resources", "Notes, slides and papers for each of your subjects.", 8f))
        add(TourStep("settings", "settings", "settings", Color(0xFFC9D0E4), "Settings", "Change how the app looks, and set your day the way you like it.", 8f))
        if (day.acts.any { it.contains("elective", ignoreCase = true) } && act.spots["elective"] != null) {
            add(TourStep("elective", "elective", "settings", Color(0xFFFFC21A), "My elective", "Pick your elective, so your timetable is complete.", 7f))
        }
    }
    return all.filter { (act.spots[it.spotKey]?.width ?: 0f) > 0f }
}

/** Pixelated new-user feature tour spotlighting the home screen elements. */
@Composable fun Tour(act: MainActivity, day: Day, onDone: () -> Unit) {
    val steps = remember(day.acts, day.tiles, act.spots.size) { buildTourSteps(act, day) }
    if (steps.isEmpty()) { LaunchedEffect(Unit) { onDone() }; return }
    var index by remember { mutableIntStateOf(0) }
    val safeIndex = index.coerceIn(0, steps.lastIndex)
    val step = steps[safeIndex]
    val last = safeIndex == steps.lastIndex
    val raw = act.spots[step.spotKey] ?: Rect.Zero
    val look = LocalLook.current
    val d = LocalDensity.current
    val pop = remember(safeIndex) { Animatable(0f) }
    LaunchedEffect(safeIndex) { pop.animateTo(1f, spring(.72f, 460f)) }
    fun finish() { markTourDone(act, day.me); onDone() }
    BackHandler { finish() }

    var cardH by remember { mutableIntStateOf(with(d) { 210.dp.roundToPx() }) }
    val scrim = Color(0xB812112E)
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val w = constraints.maxWidth.toFloat()
        val h = constraints.maxHeight.toFloat()
        val pad = with(d) { step.padDp.dp.toPx() }
        val tile = step.id !in listOf("menu", "settings", "elective"); val side = if (tile) with(d) { 19.dp.toPx() } else pad; val under = if (tile) with(d) { 27.dp.toPx() } else pad   // a tile's name is under its picture
        val sx = (raw.left - side).coerceAtLeast(with(d) { 4.dp.toPx() })
        val sy = (raw.top - pad).coerceAtLeast(with(d) { 4.dp.toPx() })
        val sr = (raw.right + side).coerceAtMost(w - with(d) { 4.dp.toPx() })
        val sb = (raw.bottom + under).coerceAtMost(h - with(d) { 4.dp.toPx() })
        val sw = (sr - sx).coerceAtLeast(with(d) { 24.dp.toPx() })
        val sh = (sb - sy).coerceAtLeast(with(d) { 24.dp.toPx() })

        // Swallow taps behind the card; on the elective step allow tapping the button directly.
        Box(Modifier.fillMaxSize().clickable(remember { MutableInteractionSource() }, null) { })
        Canvas(Modifier.fillMaxSize()) {
            drawRect(scrim, Offset.Zero, Size(w, sy))
            drawRect(scrim, Offset(0f, sy + sh), Size(w, (h - sy - sh).coerceAtLeast(0f)))
            drawRect(scrim, Offset(0f, sy), Size(sx, sh))
            drawRect(scrim, Offset(sx + sw, sy), Size((w - sx - sw).coerceAtLeast(0f), sh))
            val b = 4.dp.toPx()
            drawRect(Deep, Offset(sx - b, sy - b), Size(sw + b * 2, sh + b * 2), style = Stroke(b))
            drawRect(Gold, Offset(sx, sy), Size(sw, sh), style = Stroke(b))
        }
        if (step.id == "elective") {
            Box(Modifier.offset { IntOffset(sx.roundToInt(), sy.roundToInt()) }
                .size(with(d) { sw.toDp() }, with(d) { sh.toDp() })
                .clickable(remember { MutableInteractionSource() }, null) {
                    val i = day.acts.indexOfFirst { it.contains("elective", ignoreCase = true) }
                    finish()
                    if (i >= 0) act.js("act($i)") else act.js("open('settings/elective')")
                })
        }

        val edge = with(d) { 12.dp.roundToPx() }
        val cardW = (constraints.maxWidth - edge * 2).coerceAtMost(with(d) { 360.dp.roundToPx() })
        val topInset = WindowInsets.statusBars.getTop(d) + edge
        val botInset = WindowInsets.navigationBars.getBottom(d) + edge
        val gap = with(d) { 18.dp.roundToPx() }
        val spaceAbove = sy - topInset
        val spaceBelow = h - botInset - (sy + sh)
        val above = spaceAbove >= cardH || spaceAbove >= spaceBelow
        val cardX = (sx + sw / 2f - cardW / 2f).roundToInt().coerceIn(edge, (constraints.maxWidth - cardW - edge).coerceAtLeast(edge))
        val cardY = if (above) (sy - cardH - gap).roundToInt().coerceAtLeast(topInset) else (sy + sh + gap).roundToInt().coerceAtMost((constraints.maxHeight - cardH - botInset).coerceAtLeast(topInset))

        Panel(
            Modifier.offset { IntOffset(cardX, cardY) }
                .width(with(d) { cardW.toDp() })
                .onSizeChanged { cardH = it.height }
                .graphicsLayer {
                    val s = .95f + .05f * pop.value
                    scaleX = s; scaleY = s; alpha = pop.value.coerceIn(0f, 1f)
                    translationY = (1f - pop.value) * (if (above) 10.dp.toPx() else -10.dp.toPx())
                }
                .semantics { contentDescription = "Tour step ${safeIndex + 1} of ${steps.size}: ${step.title}" },
            frame = look.frame, fill = look.card
        ) {
            Column {
                Row(
                    Modifier.fillMaxWidth().background(look.head).padding(14.dp, 11.dp),
                    horizontalArrangement = Arrangement.spacedBy(11.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(Modifier.size(36.dp).clip(rememberNotch(4.dp)).background(step.accent).lit(Color(0x55FFFFFF), Color(0x33000000), 2.dp, 3.dp).padding(5.dp)) {
                        PixelIcon(step.icon, Modifier.fillMaxSize())
                    }
                    Pixel(step.title, 26.sp, look.headInk, Modifier.weight(1f), maxLines = 1)
                    Box(Modifier.clip(rememberNotch(3.dp)).background(Deep).padding(7.dp, 3.dp, 7.dp, 5.dp)) {
                        Pixel("${safeIndex + 1} / ${steps.size}", 17.sp, Gold, maxLines = 1)
                    }
                }
                Column(Modifier.padding(14.dp, 12.dp, 14.dp, 14.dp)) {
                    Row(Modifier.fillMaxWidth().padding(bottom = 10.dp), horizontalArrangement = Arrangement.spacedBy(5.dp)) {
                        steps.indices.forEach { i ->
                            Box(Modifier.weight(1f).height(7.dp).background(if (i <= safeIndex) Gold else look.well))
                        }
                    }
                    Plain(step.text, 14.sp, look.ink, 600)
                    Spacer(Modifier.height(14.dp))
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
                        BlockButton(if (last) "Done" else "Next", Modifier.weight(1f), Color(0xFF23803A), Color.White, 20.sp) {
                            if (last) finish() else index = safeIndex + 1
                        }
                        if (!last) BlockButton("Skip tour", fill = look.trayFrame, ink = Color.White, size = 19.sp) {
                            finish()
                        }
                    }
                }
            }
        }
    }
}
