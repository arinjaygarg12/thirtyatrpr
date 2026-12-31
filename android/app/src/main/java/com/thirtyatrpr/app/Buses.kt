package com.thirtyatrpr.app

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONObject

private val BUS = Color(0xFF8A54D6)
/* ================= the institute bus: build/buses.js has the timings and works out every word ================= */
@Composable fun Buses(act: MainActivity, day: Day, link: NestedScrollConnection, box: ColumnScope, calendar: () -> Unit) = with(box) {
    val d = act.panes["buses"]?.d; val look = LocalLook.current
    SheetList(act, link) {
        if (d == null) return@SheetList
        item(key = "days") { DayBar(act, day, 1, calendar); Spacer(Modifier.height(10.dp)) }
        item(key = "stops") { Row(Modifier.fillMaxWidth().padding(bottom = 12.dp).horizontalScroll(rememberScrollState()), Arrangement.spacedBy(7.dp)) { d.list("stops").forEach { x -> val on = x.getString("id") == d.getString("to")
            Box(Modifier.semantics { selected = on }.press { act.js("tap({busto:'${x.getString("id")}'})") }.clip(rememberNotch(4.dp)).background(if (on) BUS else look.well).lit(Color(0x44FFFFFF), Color(0x33000000), 3.dp, 4.dp).padding(13.dp, 8.dp, 13.dp, 12.dp)) { Pixel(x.getString("name"), 19.sp, if (on) Color.White else look.ink, maxLines = 1) } } } }
        item(key = "next") { Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min), Arrangement.spacedBy(9.dp)) { d.list("cards").forEach { c ->
            Column(Modifier.weight(1f).fillMaxHeight().clip(rememberNotch(5.dp)).background(BUS).lit(Color(0x55FFFFFF), Color(0x44000000), 4.dp, 5.dp).padding(13.dp, 12.dp, 11.dp, 17.dp)) {
                Plain(c.getString("head"), 13.sp, Color.White, 700); Pixel(c.getString("at"), 31.sp, Color.White); if (c.getString("say").isNotEmpty()) Tag(c.getString("say")); Plain(c.getString("text"), 13.sp, Color.White, 600, Modifier.padding(top = 7.dp)) } } } }
        item(key = "which") { Heading(d.getString("day")) }
        val trips = d.list("trips"); if (trips.isEmpty()) item { Plain("No bus goes there on this day.", color = look.soft) }
        itemsIndexed(trips, key = { _, r -> d.getString("iso") + r.getInt("s") }) { i, r -> Drop(i) { Trip(act, r) } }
        item(key = "foot") { Spacer(Modifier.height(8.dp)); d.words("foot").forEach { Plain(it, 13.sp, look.soft, modifier = Modifier.padding(bottom = 6.dp)) } }
    }
}
@Composable private fun Trip(act: MainActivity, r: JSONObject) { val look = LocalLook.current; val st = r.getString("st")
    Column(Modifier.fillMaxWidth().padding(bottom = 8.dp).clip(rememberNotch(5.dp)).background(look.well2)) {
        Row(Modifier.fillMaxWidth().press(sink = 1.dp, label = "${r.getString("from")}, ${r.getString("to")}") { act.js("tap({bus:'${r.getInt("s")}'})") }.graphicsLayer { alpha = if (st == "past") .55f else 1f }.padding(13.dp, 10.dp, 13.dp, 12.dp), Arrangement.spacedBy(9.dp), Alignment.CenterVertically) {
            Pixel(r.getString("from"), 23.sp, modifier = Modifier.width(84.dp), maxLines = 1); Column(Modifier.weight(1f)) { Plain(r.getString("to"), 14.sp, weight = 700); Plain("Back at " + r.getString("till"), 12.5.sp, look.soft) }
            if (st == "on") Tag("On its way") else if (st == "next") Tag("Next") }
        AnimatedVisibility(r.getBoolean("open")) { val l = r.list("stops"); Column(Modifier.padding(13.dp, 2.dp, 13.dp, 12.dp)) {
            l.forEachIndexed { i, x -> val gone = x.getBoolean("gone"); val me = x.getBoolean("me"); val rail = look.soft.copy(alpha = .35f)
                Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min)) {
                    Plain(x.getString("at"), 14.sp, if (gone) look.soft else look.ink, 700, Modifier.width(80.dp))
                    Box(Modifier.width(22.dp).fillMaxHeight().drawBehind { val u = 10.dp.toPx(); val y = 5.dp.toPx(); if (i < l.size - 1) drawRect(rail, Offset(3.dp.toPx(), y + u), Size(4.dp.toPx(), size.height - u)); if (me) drawRect(BUS, Offset(-3.dp.toPx(), y - 3.dp.toPx()), Size(u + 6.dp.toPx(), u + 6.dp.toPx())); drawRect(if (me) Gold else if (gone) rail else BUS, Offset(0f, y), Size(u, u)) })
                    Column(Modifier.weight(1f).padding(bottom = 11.dp)) { Plain(x.getString("name"), 14.sp, if (gone) look.soft else look.ink, if (me) 700 else 500); if (x.getString("how").isNotEmpty()) Plain(x.getString("how"), 12.5.sp, look.soft) } } }
            if (r.getString("note").isNotEmpty()) Plain(r.getString("note"), 13.sp, look.soft) } }
    }
}
