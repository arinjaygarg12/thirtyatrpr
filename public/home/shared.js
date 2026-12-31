var SHARED = function(HOOK){
'use strict';
var state = { student: null, loginEntry: null, DAYS: [], TODAY: null, activeIdx: 0 }, calState = { open: false }, els = {};
var settings = { arrive: '07:45', prep: 75, buffer: 10, sleepTarget: 7.5, winddown: 30 };
function renderTodayPanel(){ HOOK.paint(); } function render(){ HOOK.paint(); } function renderGroupsPanel(){ HOOK.paint(); }
function renderHeatmapPanel(){} function renderCalendar(){} function renderHeader(){} function quietScroll(){}
var DATA = THIRTY_DATA;
var CLASSES_START = (DATA.calendar && DATA.calendar.classesStart) || '2026-08-03'; // no classes are scheduled before this date
var NAME_ALIASES_KEY = 'thirtyatrpr_name_aliases';
var currentNameAliases = {};
var COLOR_THEME_KEY = 'thirtyatrpr_color_theme';
var currentColorTheme = localStorage.getItem(COLOR_THEME_KEY) || 'paper-dark';
var SUBJECT_COLORS = {
  AI101:'#6286da', MA101:'#dac262', PH101:'#62daaa', CY101:'#da6662', CS100:'#9662da',
  TL101:'#62b6da', WP101:'#da9a62', NCC:'#8b949e', LIFESKILL:'#8b949e', NO101:'#62dad6',
  HS110:'#da62a2', HS111:'#dac262', HS112:'#62b6da', HS113:'#9662da', IK101:'#34C48A'
};
var FALLBACK_COLORS = ['#da6662','#da9a62','#dac262','#62daaa','#62dad6','#62b6da','#6286da','#9662da','#da62a2'];
var SUBJECT_COLORS_PAPER = {
  AI101:'#3f66ad', MA101:'#9c7f1f', PH101:'#2a8a64', CY101:'#b8443f', CS100:'#7342b3',
  TL101:'#2c7fa3', WP101:'#b06a26', NCC:'#667079', LIFESKILL:'#667079', NO101:'#22817d',
  HS110:'#b53a7a', HS111:'#9c7f1f', HS112:'#2c7fa3', HS113:'#7342b3', IK101:'#1b8a5f'
};
var FALLBACK_COLORS_PAPER = ['#b8443f','#b06a26','#9c7f1f','#2a8a64','#22817d','#2c7fa3','#3f66ad','#7342b3','#b53a7a'];
var SUBJECT_COLORS_PAPER_DARK = {
  AI101:'#8fabe6', MA101:'#e0c97a', PH101:'#84dcb6', CY101:'#ec8f8b', CS100:'#b796ea',
  TL101:'#8ccbe8', WP101:'#e6b07c', NCC:'#a9b1ba', LIFESKILL:'#a9b1ba', NO101:'#84dcd8',
  HS110:'#ec8fc0', HS111:'#e0c97a', HS112:'#8ccbe8', HS113:'#b796ea', IK101:'#6fd8ac'
};
var FALLBACK_COLORS_PAPER_DARK = ['#ec8f8b','#e6b07c','#e0c97a','#84dcb6','#84dcd8','#8ccbe8','#8fabe6','#b796ea','#ec8fc0'];
var SUBJECT_PREFIXES = ['AI101','MA101','PH101','CY101','CS100','TL101','WP101','HS110','HS111','HS112','HS113','IK101','NO101'];
function subjectColor(code){
  var isPaper = currentColorTheme === 'paper';
  var isPaperDark = currentColorTheme === 'paper-dark';
  var palette = isPaperDark ? SUBJECT_COLORS_PAPER_DARK : isPaper ? SUBJECT_COLORS_PAPER : SUBJECT_COLORS;
  var fallbacks = isPaperDark ? FALLBACK_COLORS_PAPER_DARK : isPaper ? FALLBACK_COLORS_PAPER : FALLBACK_COLORS;
  var up = code.toUpperCase();
  for(var i=0;i<SUBJECT_PREFIXES.length;i++){
    if(up.indexOf(SUBJECT_PREFIXES[i]) === 0) return palette[SUBJECT_PREFIXES[i]];
  }
  if(up.indexOf('NCC') !== -1 || up.indexOf('LIFE SKILL') !== -1) return palette.NCC;
  var h = 0;
  for(var j=0;j<up.length;j++) h = (h*31 + up.charCodeAt(j)) >>> 0;
  return fallbacks[h % fallbacks.length];
}
var currentHsElective = '';
function toMin(hhmm){ var p=hhmm.split(':').map(Number); return p[0]*60+p[1]; }
function titleCaseFullName(fullName){
  // Capitals after a space, dot, apostrophe or hyphen too: MOHD.AMAAN -> Mohd.Amaan
  return String(fullName || '').trim().replace(/\s+/g, ' ').toLowerCase().replace(/(^|[\s.'-])(\S)/g, function(m, p, c){ return p + c.toUpperCase(); });
}
function titleCaseFirstName(fullName){
  return titleCaseFullName(String(fullName || '').trim().split(/\s+/)[0]);
}
function hasRole(entry, role){
  return !!(window.ROLES && window.ROLES[role] && window.ROLES[role].indexOf(entry) !== -1);
}
function toHHMM(mins){
  mins = ((mins%1440)+1440)%1440;
  var h=Math.floor(mins/60), m=mins%60;
  var ap = h>=12?'PM':'AM';
  var h12 = h%12; if(h12===0) h12=12;
  return h12+':'+String(m).padStart(2,'0')+' '+ap;
}
function dateLabel(dstr){
  var d = new Date(dstr+'T00:00:00');
  return d.toLocaleDateString('en-GB',{day:'numeric',month:'long'});
}
var WEEKDAY_FULL_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function isoToDate(iso){ return new Date(iso+'T00:00:00'); }
function addDaysISO(iso, n){
  var d = isoToDate(iso);
  d.setDate(d.getDate()+n);
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function weekdayNameOf(iso){ return WEEKDAY_FULL_NAMES[isoToDate(iso).getDay()]; }
function todayISO(){
  var d = new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function nowMinutes(){ var d = new Date(); return d.getHours()*60 + d.getMinutes(); }
function defaultMeridiem(h){ if(h===12) return 'pm'; if(h>=8) return 'am'; return 'pm'; }
function to24(h,mer){ h = h%12; if(mer==='pm') h += 12; return h; }
function parseTimeRange(raw){
  if(!raw) return null;
  var m = raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*-\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/i);
  if(!m) return null;
  var sh=+m[1], sm=+(m[2]||0), sMer=m[3]?m[3].toLowerCase():null;
  var eh=+m[4], em=+(m[5]||0), eMer=m[6]?m[6].toLowerCase():null;
  if(sMer && !eMer){
    eMer = sMer;
  } else if(!sMer && eMer){
    // don't just copy the end's meridiem onto the start — that breaks ranges that cross
    // noon with only the end AM/PM stated (e.g. "10:50 - 12:10 PM" is 10:50 AM-12:10 PM,
    // not 10:50 PM-12:10 AM). Prefer whichever start-meridiem keeps start <= end.
    var eMin = to24(eh,eMer)*60+em;
    var sameMerMin = to24(sh,eMer)*60+sm;
    if(sameMerMin <= eMin){
      sMer = eMer;
    } else {
      var other = eMer==='pm' ? 'am' : 'pm';
      var otherMin = to24(sh,other)*60+sm;
      sMer = otherMin <= eMin ? other : eMer;
    }
  } else if(!sMer && !eMer){
    sMer = defaultMeridiem(sh); eMer = defaultMeridiem(eh);
  }
  var s = to24(sh,sMer)*60+sm;
  var e = to24(eh,eMer)*60+em;
  if(e < s) e += 720; // guard against odd wraparounds
  return {s:s, e:e};
}
var TIME_ORDER = {
  '8.00 - 8.50': 480, '9.00 - 9.50': 540, '10.00 - 10. 50': 600, '10.00 - 10.50': 600,
  '11.00 - 11.50': 660, '12.00 - 12. 50': 720, '12.00 - 12.50': 720,
  '1.00 - 1.50': 780, // carved out of the lunch gap specifically for HS/IKS electives (4 Aug reschedule)
  '8.00 - 9.00': 480, // one-off reschedule anchor — see classDuration's MA101-TUT time-literal case
  '6.00 - 7.00': 1080, // one-off same-day makeup anchor — G3's MA101-TUT, 15 Sept 2026
  '2.00 - 2.50': 840, '3.00 - 3.50': 900, '4.00 - 4.50': 960,
  '5.00 - 5.50': 1020, '6.00- 6.50': 1080, '6.00 - 6.50': 1080, '7.00-7.50': 1140, '7.00 - 7.50': 1140,
  /* clock-time exam slots (Mid-Sem Examination Time Table) — distinct from the 50-min period grid above */
  '9.30 - 11.30': 570, '12.30 - 2.30': 750, '3.30 - 5.30': 930,
  /* End-Sem slots (3 h): morning 9:30-12:30, evening 2:30-5:30; MA101 Quiz 2 (28 Oct) 7:10-8:00 PM */
  '9.30 - 12.30': 570, '2.30 - 5.30': 870, '7.10 - 8.00': 1150,
  /* TL101 mid-sem viva start times (26 Sep batches) — point-in-time, not ranges like the above */
  '9.30 AM': 570, '11.00 AM': 660, '2.30 PM': 870, '4.00 PM': 960,
  /* PH101 (D1) one-off extra class, 24 Sept 2026 */
  '11.00 - 12.00': 660,
  /* PH101 Mid-Sem answer sheet viewing (G2), 9 Oct 2026 */
  '3.00 - 4.00': 900,
  /* PH101 Lab Exam rounds + Project Submission — the department's own fixed weekly windows */
  '2.00 - 5.00': 840, '9.00 - 12.00': 540,
  /* AI101's optional Saturday sessions */
  '10.00 - 11.30': 600, '11.30 - 13.00': 690,
  /* HS111's rescheduled evening presentation slots (7 & 14 Oct), 8 min each from 5:00-6:38 PM */
  '5.00 - 5.08': 1020, '5.10 - 5.18': 1030, '5.20 - 5.28': 1040, '5.30 - 5.38': 1050,
  '5.40 - 5.48': 1060, '5.50 - 5.58': 1070, '6.00 - 6.08': 1080, '6.10 - 6.18': 1090,
  '6.20 - 6.28': 1100, '6.30 - 6.38': 1110
};
function ttMatches(item, student){
  if(item.universal) return true;
  if(item.division && item.division.length) return item.division.indexOf(student.division) !== -1;
  if(item.group && item.group.length) return !!student.academicGroup && item.group.indexOf(student.academicGroup) !== -1;
  if(item.branch && item.branch.length) return item.branch.indexOf(student.branch) !== -1;
  if(item.roll && item.roll.length){
    var num = parseInt(student.entry.slice(-4), 10);
    return item.roll.some(function(r){
      if(r.branch !== student.branch) return false;
      if(r.type === 'range') return num >= r.lo && num <= r.hi;
      if(r.type === 'nums') return r.nums.indexOf(num) !== -1;
      if(r.type === 'branch') return true;
      return false;
    });
  }
  return false;
}
function entryLive(e, iso){
  if(!iso) return true;
  return (!e.validFrom || iso >= e.validFrom) && (!e.validUntil || iso <= e.validUntil);
}
function ismpMatches(item, student){
  if(item.type === 'common') return true;
  if(!student.ismpGroup) return false;
  return item.groups.indexOf(student.ismpGroup) !== -1;
}
function relocatedVenue(venue, iso, scheduled){
  var rules = DATA.venueRelocations || [];
  for(var i=0;i<rules.length;i++){
    var r = rules[i];
    if(r.from !== venue) continue;
    if(iso < r.validFrom) continue;
    if(r.validTo && iso > r.validTo) continue;
    if(scheduled && r.keepScheduledFrom && iso >= r.keepScheduledFrom) continue;   // scheduled there on purpose
    return {venue: r.to, movedFrom: r.validTo ? r.from : null};                    // a standing move carries no note
  }
  return {venue: venue, movedFrom: null};
}
function courseName(subject){
  var m = subject.match(/^([A-Z]{2,4}\d{3})/);
  if(!m) return null;
  var name = DATA.courseNames[m[1]];
  if(!name) return null;
  if(/-MIDSEM/.test(subject)) return name+' — Mid-Sem Exam';
  if(/-ENDSEM/.test(subject)) return name+' — End-Sem Exam';
  if(/-VIVA/.test(subject)) return name+' — Mid-Sem Viva';
  if(/-TUT/.test(subject)) return name+' — Tutorial';
  return /lab/i.test(subject) ? name+' — Lab' : name;
}

function resolvedHsElective(student){
  var isOwn = student.entry === state.loginEntry;
  // The official assignment always wins now (Settings no longer offers an override); only the few students
  // with none on record answer the schedule's one-time "which one is yours?" prompt, kept in currentHsElective.
  return student.hsElective || (isOwn ? currentHsElective : null);
}
function electiveEntriesForDay(wd, student, iso){
  var sessionsToday = [];
  DATA.electives.forEach(function(el){
    el.sessions.filter(function(s){ return s.day === wd; }).forEach(function(s){
      var venue = (s.venueByBranch && s.venueByBranch[student.branch]) || s.venue;
      sessionsToday.push({code: el.code, title: el.title, instructor: el.instructor, venue: venue, time: s.time, contributedBy: el.contributedBy || null});
    });
  });
  if(!sessionsToday.length) return [];

  var isOwn = student.entry === state.loginEntry;
  var code = resolvedHsElective(student);

  if(code){
    if(isCancelledOn(code, iso)) return [];
    // HS113 project progress sessions (DATA.hs113Progress, build/merge.py): from their start date each project
    // group attends only on its own day of the three slots; a student not in the group sheet keeps all three.
    var hp = DATA.hs113Progress, hpGroup = code === 'HS113' && hp && iso && iso >= hp.from && student.hs113Group;
    if(hpGroup){
      var range = hp.days[wd];
      if(!range || student.hs113Group < range[0] || student.hs113Group > range[1]) return [];
    }
    return sessionsToday.filter(function(s){ return s.code === code && !overlayHidesSubjectOn(code, iso, student, TIME_ORDER[s.time]); }).map(function(s){
      var sMin = TIME_ORDER[s.time];
      return {
        sMin: sMin !== undefined ? sMin : null,
        eMin: sMin !== undefined ? sMin+50 : null,
        t: sMin !== undefined ? (toHHMM(sMin)+' – '+toHHMM(sMin+50)) : s.time,
        title: s.code+' — '+s.title+(s.instructor?' ('+s.instructor+')':'')+
          (hpGroup ? ' · project progress session, Group '+student.hs113Group : ''),
        venue: s.venue,
        type: 'class',
        category: 'HS/IKS',
        color: subjectColor(s.code),
        contributedBy: hpGroup ? hp.contributedBy : (s.contributedBy || null)
      };
    });
  }

  if(!isOwn) return []; // no way to know a classmate's pick when they have no official assignment

  var earliest = sessionsToday.reduce(function(a,b){
    var am = TIME_ORDER[a.time]===undefined?9999:TIME_ORDER[a.time];
    var bm = TIME_ORDER[b.time]===undefined?9999:TIME_ORDER[b.time];
    return bm<am ? b : a;
  });
  var sMin = TIME_ORDER[earliest.time];
  var out = [{
    sMin: sMin !== undefined ? sMin : null,
    eMin: sMin !== undefined ? sMin+50 : null,
    t: sMin !== undefined ? (toHHMM(sMin)+' – '+toHHMM(sMin+50)) : earliest.time,
    type: 'electivePick',
    options: DATA.electives.map(function(el){ return {code: el.code, title: el.title, instructor: el.instructor}; })
  }];
  return out;
}
function nsoEntriesForDay(wd, student, isOwn){
  if(!student.nsoEnrolled) return [];
  var raw = (DATA.timetable[wd]||[]).filter(function(e){ return e.subject === 'NO101' && ttMatches(e, student); });
  return raw.length ? buildClassItemsFromList(raw, student) : [];
}
function examInfoFor(iso){
  var weeks = (DATA.calendar && DATA.calendar.examWeeks) || [];
  for(var i=0;i<weeks.length;i++){
    if(iso >= weeks[i].start && iso <= weeks[i].end) return weeks[i].label;
  }
  return null;
}
function classDuration(e){
  if(e.mins) return e.mins;   // the timetable itself says how long
  // PH101 Lab Exam rounds (3x20-student exams + Project Submission & Viva) run a genuine 3-hour
  // block (2:00-5:00pm or 9:00am-12:00pm) — checked before the generic PH101-LAB rule below since
  // '-LAB' would otherwise never match these ('LABEXAM'/'LABPROJECT' don't contain a bare '-LAB').
  if(/^PH101-LABEXAM/.test(e.subject) || e.subject === 'PH101-LABPROJECT') return 180;
  // PH101 (D1) one-off extra class, 24 Sept 2026, 11:00 AM-12:00 Noon — a genuine 60-min block.
  if(e.subject === 'PH101-EXTRA' || e.subject === 'PH101-REVIEW') return 60;
  // AI101's optional Saturday sessions (Concept/Doubt-Clearing, Hands-on Lab) each run 90 min.
  // AI101's compulsory online class (D1/D2), Sun 25 Oct 2026 (11:00 AM-1:00 PM, Google Meet) is a 2-hour block.
  if(e.subject === 'AI101-ONLINE') return 120;
  // HS111's rescheduled evening presentation slots — 8 minutes per team, per the shared sheet.
  if(e.subject === 'HS111-PRESENT') return 8;
  if(/^PH101-LAB/.test(e.subject)) return 230;
  if(/-MIDSEM/.test(e.subject)) return 120;
  if(/-ENDSEM/.test(e.subject)) return 180;
  if(/-VIVA/.test(e.subject)) return 90;
  // CE's WP101 lab is a genuine 4-hour block (9 AM-1 PM); MME's is a separate real 170-min block
  // (10:00 AM-12:50 PM) — both confirmed directly by a student in that branch. Keyed on branch,
  // not group: CE and MME each have their own distinct academic group both confusingly labeled
  // "G12" (see the merge.py comment on these two entries), so matching by that label alone would
  // wrongly give one branch's WP101-LAB duration to the other. Checked before the generic '-LAB'
  // rule below, which would otherwise match first and give both the standard 120-min default.
  if(e.subject === 'WP101-LAB' && e.branch && e.branch.indexOf('CE') !== -1) return 240;
  if(e.subject === 'WP101-LAB' && e.branch && e.branch.indexOf('MME') !== -1) return 170;
  // ICDT's CY101 lab runs a specific 170-min block (9:00-11:50 AM), confirmed directly by their
  // own Branch Representative — split out from the standard 120-min entry CSE/EP still share.
  if(e.subject === 'CY101-LAB' && e.branch && e.branch.indexOf('ICDT') !== -1) return 170;
  if(/-LAB/.test(e.subject)) return 120;
  if(e.subject === 'AI101' && e.venue === 'LAB') return 120;
  // CS100 (GE103, in 2026EPB1468's own terminology — same course, see the GE103->CS100 rename
  // note in build/merge.py) students confirm the LAB block runs 9 AM-12 PM (180 min, refined from
  // an earlier 120-min estimate once he directly cross-checked the live site and gave the exact
  // end time), and the Auditorium lecture runs 5:00-6:15 PM (75 min), not the default 50.
  if(e.subject === 'CS100' && e.venue === 'LAB') return 180;
  if(e.subject === 'CS100' && e.venue === 'Auditorium') return 75;
  // NSO (NO101) is a fixed 1-hour session regardless of group/day.
  if(e.subject === 'NO101') return 120;
  // CH's CY101 tutorial (SRC-106, 60 min) and EP's (SRC-005, ALSO 60 min but a different, later
  // slot than CSE's own SRC-005 entry) both run a genuine 6-7 PM hour — CSE's SRC-005 entry is a
  // separate, shorter 50-min slot and must keep the default below, so branch is what distinguishes
  // EP's from CSE's since they happen to share a venue.
  if(e.subject === 'CY101-TUT' && e.venue === 'SRC-106') return 60;
  if(e.subject === 'CY101-TUT' && e.branch && e.branch.indexOf('EP') !== -1) return 60;
  // ICDT's Life Skills session is a genuinely longer 90-min block (6:00-7:30 PM) — its own
  // Branch Rep's direct report, separate from the official Academic Section email below (which
  // doesn't clearly cover ICDT's own separate 5-year-program timetable).
  if(e.subject === 'LS101' && e.branch && e.branch.indexOf('ICDT') !== -1) return 90;
  // Everyone else's Life Skills: a real 60-min block (6:00-7:00 PM), confirmed directly by an
  // official Academic Section email — not the generic 50-min default below.
  if(e.subject === 'LS101') return 60;
  // One-off MA101 Tutorial reschedule for G2 (moved from its normal Tue 15 Sept slot to Wed 16
  // Sept, 8:00-9:00 AM — a genuine 60-min block, not the usual 50). Keyed on this exact time
  // literal, not subject+group, so it can't affect G2's regular recurring Tuesday tutorial.
  if(e.subject === 'MA101-TUT' && e.time === '8.00 - 9.00') return 60;
  if(e.subject === 'MA101-TUT' && e.time === '6.00 - 7.00') return 60;
  if(e.subject === 'MA101-QUIZ' && e.time === '7.10 - 8.00') return 50;
  if(/-QUIZ/.test(e.subject)) return 60;
  return 50;
}
function displaySubjectFor(subject, student){
  if(subject === 'CS100' && verifierForStudent(student) === '2026EPB1468') return 'GE103';
  return subject;
}
function isCancelledOn(subject, iso, group, division, branch){
  if(!iso) return false;
  return (DATA.cancellations || []).some(function(c){
    if(c.date !== iso || c.subject !== subject) return false;
    if(c.group && c.group.length){
      if(!group || !c.group.some(function(g){ return group.indexOf(g) !== -1; })) return false;
    }
    if(c.division && c.division.length){
      if(!division || !c.division.some(function(d){ return division.indexOf(d) !== -1; })) return false;
    }
    if(c.branch && c.branch.length){
      if(!branch || !c.branch.some(function(b){ return branch.indexOf(b) !== -1; })) return false;
    }
    return true;
  });
}

DATA.liveOverlay = DATA.liveOverlay || [];
function overlayScopeMatches(scope, student){
  if(!scope) return false;
  if(scope.type === 'all') return true;
  if(scope.type === 'branch') return student.branch === scope.branch;
  if(scope.type === 'group') return student.branch === scope.branch && student.academicGroup === scope.group;
  // A BR's entries-scope always carries their own `branch` (Firestore rules only check that field,
  // they can't walk the list), so a branch-bound list can never reach another branch's students.
  if(scope.type === 'entries') return !!scope.entries && (!scope.branch || student.branch === scope.branch) && scope.entries.indexOf(student.entry) !== -1;
  return false;
}
function overlayAppliesOnDate(temporal, iso){
  if(!temporal || !iso) return false;
  if(temporal.type === 'date') return iso === temporal.date;
  if(temporal.type === 'week') return iso >= temporal.start && iso <= temporal.end;
  if(temporal.type === 'recurring'){
    if(temporal.from && iso < temporal.from) return false;
    if(temporal.until && iso > temporal.until) return false;
    return weekdayNameOf(iso) === temporal.weekday;
  }
  return false;
}
function overlayHidesSubjectOn(subject, iso, student, sMin, exclude){
  return (DATA.liveOverlay || []).some(function(ov){
    if(ov === exclude || !ov.hide || ov.hide.subject !== subject) return false;
    if(ov.hide.startMin != null && sMin !== undefined && sMin !== null && ov.hide.startMin !== sMin) return false;
    return overlayScopeMatches(ov.hide.scope, student) && overlayAppliesOnDate(ov.hide.temporal, iso);
  });
}
function overlayShowsForDate(iso, student){
  var out = [];
  (DATA.liveOverlay || []).forEach(function(ov){
    if(!ov.show) return;
    if(!overlayScopeMatches(ov.show.scope, student)) return;
    if(!overlayAppliesOnDate(ov.show.temporal, iso)) return;
    // Another live change can remove a BR-added item too (e.g. one branch dropping something that
    // was added for the whole batch) — but a change doc's own hide never hides its own replacement.
    if(overlayHidesSubjectOn(ov.show.subject, iso, student, ov.show.startMin, ov)) return;
    var name = courseName(ov.show.subject);
    out.push({
      scheduled: true,
      sMin: ov.show.startMin, eMin: ov.show.endMin,
      t: toHHMM(ov.show.startMin)+' – '+toHHMM(ov.show.endMin),
      title: name || ov.show.title || ov.show.subject,
      code: name ? (ov.show.title || ov.show.subject) : null,
      venue: ov.show.venue, type: 'class', category: ov.show.category || 'Update',
      color: subjectColor(ov.show.subject), contributedBy: ov.createdBy || null,
    });
  });
  return out;
}
function labOccupiedByExam(e, iso){
  if(e.subject !== 'PH101-LAB' || !iso) return false;
  var sMin = TIME_ORDER[e.time];
  if(sMin === undefined) return false;
  var eMin = sMin + classDuration(e);
  return ((DATA.dateOverrides && DATA.dateOverrides[iso]) || []).some(function(x){
    if(!/^PH101-LAB(EXAM|PROJECT)/.test(x.subject)) return false;
    var xs = TIME_ORDER[x.time];
    return xs !== undefined && xs < eMin && sMin < xs + classDuration(x);
  });
}
function buildClassItemsFromList(rawList, student, iso){
  return (rawList||[]).filter(function(e){ return entryLive(e, iso) && ttMatches(e, student) && !labOccupiedByExam(e, iso) && !isCancelledOn(e.subject, iso, e.group, e.division, e.branch) && !overlayHidesSubjectOn(e.subject, iso, student, TIME_ORDER[e.time]); }).map(function(e){
    var sMin = TIME_ORDER[e.time];
    // e.title lets a DATE_OVERRIDES entry override courseName()'s auto-derived name — needed
    // whenever the same base subject code (courseName() only reads the "PH101"-shaped prefix, not
    // any '-SUFFIX') covers several distinct one-off events, e.g. PH101's 3 lab exams + project
    // submission all share the 'PH101' prefix but need different, specific titles.
    var name = e.title || courseName(e.subject);
    var dur = classDuration(e);
    var displaySubject = displaySubjectFor(e.subject, student);
    return {
      sMin: sMin !== undefined ? sMin : null,
      eMin: sMin !== undefined ? sMin+dur : null,
      t: sMin !== undefined ? (toHHMM(sMin)+' – '+toHHMM(sMin+dur)) : (e.time||''),
      title: name || displaySubject,
      code: name ? displaySubject : null,
      venue: e.venue,
      type: 'class',
      category: e.category,
      color: subjectColor(e.subject),
      contributedBy: e.contributedBy || null,
      ta: e.ta || null,
      materialLink: e.link || null, linkLabel: e.linkLabel || null     // e.g. the online class's Meet link
    };
  });
}
function buildClassItems(classWd, student, iso){
  return buildClassItemsFromList(DATA.timetable[classWd], student, iso);
}
function sortBySMin(list){
  return list.slice().sort(function(a,b){
    var av = a.sMin===null?9999:a.sMin, bv = b.sMin===null?9999:b.sMin;
    return av-bv;
  });
}
var COURSE_PROGRESS_KEY = 'thirtyatrpr_course_progress';
function loadCourseProgress(){
  try { return JSON.parse(localStorage.getItem(COURSE_PROGRESS_KEY) || '{}'); } catch(e){ return {}; }
}
var courseProgress = loadCourseProgress();
function itemStartTime(course, item){ return item.startTime || course.startTime; }
var SEQUENTIAL_COURSE_BY_DATE = {};
function sequentialCourseClassesForDate(iso, student){
  var out = [];
  (DATA.sequentialCourses||[]).forEach(function(course){
    if(course.students.indexOf(student.entry) === -1) return;
    var hit = SEQUENTIAL_COURSE_BY_DATE[course.code] && SEQUENTIAL_COURSE_BY_DATE[course.code][iso];
    if(!hit) return;
    var item = hit.item;
    var sMin = toMin(itemStartTime(course, item));
    var dur = item.durationMin || 90;
    var completedCount = courseProgress[course.code] || 0;
    var checkDisabled = hit.done && hit.itemIndex !== completedCount - 1;
    out.push({
      sMin: sMin, eMin: sMin+dur,
      t: toHHMM(sMin)+' – '+toHHMM(sMin+dur),
      title: course.title+' — '+item.title,
      code: course.code, venue: null,
      type: 'class', category: course.category, color: subjectColor(course.code),
      selfCourse: true, done: hit.done, itemIndex: hit.itemIndex, checkDisabled: checkDisabled,
      materialLink: item.link, materialLink2: item.instructionsLink
    });
  });
  return out;
}
function kzEsc(t){ return String(t).replace(/[&<>"]/g, function(ch){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]; }); }
var KZ_STORE_KEY = 'thirtyatrpr_kaizen_store', KZ_PREFS_KEY = 'thirtyatrpr_kaizen_prefs';
var KZ_WEB_KEY = 'ml-roadmap-ticks-v4', KZ_DSA_OFF_KEY = 'ml-roadmap-dsa-off';
function kzLoad(k, dflt){ try { return JSON.parse(localStorage.getItem(k) || 'null') || dflt; } catch(e){ return dflt; } }
var KZ_DSA_CACHE_KEY = 'thirtyatrpr_kaizen_dsa';
var KZ = { store: kzLoad(KZ_STORE_KEY, {}), prefs: kzLoad(KZ_PREFS_KEY, {}), dsa: kzLoad(KZ_DSA_CACHE_KEY, []), online: false, started: false,
  mobile: typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') };
function kzCourse(){ return (DATA.sequentialCourses||[]).filter(function(c){ return c.kaizen; })[0] || null; }
function kzDsaOn(){ try { return localStorage.getItem(KZ_DSA_OFF_KEY) !== '1'; } catch(e){ return true; } }
function kzDone(code){ return !!(KZ.store[code] && KZ.store[code].v); }
function kzLocalISO(ms){ var d = new Date(ms); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
var MEAL_MIN = 30 + 15;
function mealSlots(iso, fixed){
  var sun = isSunday(weekdayNameOf(iso).slice(0,3));
  var meals = [(sun ? MESS.breakfastSun : MESS.breakfast) || MESS.breakfast, (sun ? MESS.lunchSun : MESS.lunch) || MESS.lunch,
    (MESS.dinnerEarly && iso <= MESS.dinnerEarlyUntil) ? MESS.dinnerEarly : MESS.dinner];
  var out = [], names = ['Breakfast', 'Lunch', 'Dinner'];
  meals.forEach(function(m, k){
    if(!m || !m.s || !m.e) return;
    var ws = toMin(m.s), we = toMin(m.e), gaps = [], cur = ws;
    fixed.filter(function(b){ return b[1] > ws && b[0] < we; }).sort(function(a, b){ return a[0] - b[0]; }).forEach(function(b){
      if(b[0] > cur) gaps.push([cur, b[0]]); cur = Math.max(cur, b[1]);
    });
    if(cur < we) gaps.push([cur, we]);
    var fit = gaps.filter(function(g){ return g[1] - g[0] >= MEAL_MIN; })[0];
    var slot = fit ? [fit[0], fit[0] + MEAL_MIN] :
      gaps.length ? gaps.sort(function(a, b){ return (b[1]-b[0]) - (a[1]-a[0]); })[0].slice() : null;
    if(slot){ slot.meal = names[k]; out.push(slot); }
  });
  return out;
}
function kzFreeRanges(iso, busyItems, fromMin){
  var endMin = 24*60 - (settings.winddown || 30);          // asleep by midnight
  var busy = [], fixed = [];
  busyItems.forEach(function(it){
    if(it.sMin == null || it.eMin == null || it.code === 'MESS' || it.missed) return;
    var b = [it.sMin - 10, it.eMin + 10];
    busy.push(b);
    if(!it.kaizenCode && it.code !== 'SELF-STUDY') fixed.push(b);
  });
  busy = busy.concat(mealSlots(iso, fixed));
  busy.push([0, Math.max(fromMin, 8*60)]);
  busy.sort(function(a, b){ return a[0] - b[0]; });
  var out = [], cur = 0;
  busy.forEach(function(b){ if(b[0] > cur) out.push([cur, Math.min(b[0], endMin)]); cur = Math.max(cur, b[1]); });
  if(cur < endMin) out.push([cur, endMin]);
  return out.filter(function(r){ return r[1] - r[0] >= 25; });
}
function kzPlanner(student){
  var c = kzCourse();
  if(!c || c.students.indexOf(student.entry) === -1 || student.entry !== state.loginEntry) return null;
  var dailyMin = KZ.prefs.dailyMin != null ? KZ.prefs.dailyMin : c.dailyMin;
  var dsaMin = KZ.prefs.dsaDailyMin != null ? KZ.prefs.dsaDailyMin : c.dsaDailyMin;
  var queues = [{ track: 'ML', items: c.items, budget: dailyMin }];
  if(kzDsaOn() && KZ.dsa.length) queues.push({ track: 'DSA', items: KZ.dsa, budget: dsaMin });
  queues.forEach(function(q){ q.i = 0; q.left = null; });
  var doneByDate = {};
  queues.forEach(function(q){ q.items.forEach(function(it){
    if(!kzDone(it.code)) return;
    var d = KZ.store[it.code].t > 1 ? kzLocalISO(KZ.store[it.code].t) : null;
    if(d) (doneByDate[d] = doneByDate[d] || []).push({ q: q, it: it });
  }); });
  function itemFor(q, it, s, e, part, done){
    return {
      sMin: s, eMin: e, t: s == null ? 'done' : (toHHMM(s)+' – '+toHHMM(e)),
      title: kzEsc(it.title) + (part ? ' · part '+part : ''), code: it.code, venue: null,
      type: 'class', category: c.category, color: subjectColor(q.track === 'ML' ? c.code : 'DSA'),
      selfCourse: true, kaizenCode: it.code, done: done,
      materialLink: it.link, kaizenTrack: q.track
    };
  }
  return function(iso, busyItems){
    var out = [];
    (doneByDate[iso] || []).forEach(function(d){ out.push(itemFor(d.q, d.it, null, null, 0, true)); });
    var today = state.TODAY || todayISO();
    if(iso < today) return out;
    // Self-study comes first: no Kaizen work is placed before the day's last self-study block has ended.
    var ssEnd = 0;
    busyItems.forEach(function(it){ if(it.code === 'SELF-STUDY' && it.eMin != null && it.eMin > ssEnd) ssEnd = it.eMin; });
    var free = kzFreeRanges(iso, busyItems, Math.max(iso === today ? nowMinutes() + 5 : 0, ssEnd));
    function take(mins, cb){                                 // carve up to `mins` from the earliest free time
      while(mins > 0 && free.length){
        var r = free[0], use = Math.min(mins, r[1] - r[0]);
        cb(r[0], r[0] + use); mins -= use; r[0] += use;
        if(r[1] - r[0] < 25) free.shift();
      }
    }
    var paused = (c.pauseRanges||[]).some(function(p){ return iso >= p.start && iso <= p.end; });
    if(paused) return out;
    queues.forEach(function(q){
      var budget = q.budget;
      while(budget > 0 && free.length){
        while(q.i < q.items.length && kzDone(q.items[q.i].code)){ q.i++; q.left = null; }
        if(q.i >= q.items.length) break;
        var it = q.items[q.i], total = Math.round((it.hours || 1) * 60);
        if(q.left == null){ q.left = total; q.part = 0; }
        var chunk = Math.min(q.left, budget), used = 0;
        take(chunk, function(s, e){
          q.part++; used += e - s;
          out.push(itemFor(q, it, s, e, (q.part > 1 || total > e - s) ? q.part : 0, false));
        });
        if(!used) break;
        budget -= used; q.left -= used;
        if(q.left <= 0){ q.i++; q.left = null; }
      }
    });
    return out;
  };
}
var SELF_STUDY_UNTIL = ((DATA.calendar && DATA.calendar.examWeeks) || []).reduce(function(m, w){ return w.end > m ? w.end : m; }, '2026-11-26');   // last day of End-Sem
function ssPrefs(){ return { on: false, min: 0, from: 'morning' }; }
var MESS_ITEMS_KEY = 'thirtyatrpr_mess_items';
function messItemsOn(){ try { return localStorage.getItem(MESS_ITEMS_KEY) === 'on'; } catch(e){ return false; } }
function messItems(iso, items){
  if(!messItemsOn()) return [];
  var fixed = [];
  items.forEach(function(it){ if(it.sMin != null && it.eMin != null) fixed.push([it.sMin - 10, it.eMin + 10]); });
  return mealSlots(iso, fixed).map(function(r){
    var short = r[1] - r[0] < MEAL_MIN;
    return { sMin: r[0], eMin: r[1], t: toHHMM(r[0])+' – '+toHHMM(r[1]), code: 'MESS', venue: null, type: 'class',
      title: r.meal + (short ? ' — only '+(r[1]-r[0])+' min free in mess hours' : ' — eat, then 15 min to wind down'),
      category: 'Mess', color: '#8b949e' };
  });
}
var SS_MISSED_KEY = 'thirtyatrpr_selfstudy_missed';
function ssMissed(){ return kzLoad(SS_MISSED_KEY, {}); }
function selfStudyBlocks(iso, busyItems){
  var p = ssPrefs();
  if(!p.on || iso < CLASSES_START || iso > SELF_STUDY_UNTIL) return [];
  var free = kzFreeRanges(iso, busyItems, 0), left = p.min, blocks = [];
  if(p.from === 'evening'){
    // Evening first: free time from 5 PM onwards, in order; if that can't hold it all, the rest goes into the
    // latest free time before 5 PM (working backwards), so it stays as close to the evening as it can.
    var EVE = 17 * 60, eve = [], early = [];
    free.forEach(function(r){
      if(r[0] >= EVE) eve.push(r.slice());
      else if(r[1] <= EVE) early.push(r.slice());
      else { early.push([r[0], EVE]); eve.push([EVE, r[1]]); }
    });
    eve.forEach(function(r){ if(left <= 0 || r[1] - r[0] < 25) return; var use = Math.min(left, r[1] - r[0]); blocks.push({ s: r[0], e: r[0] + use }); left -= use; });
    early.reverse().forEach(function(r){ if(left <= 0 || r[1] - r[0] < 25) return; var use = Math.min(left, r[1] - r[0]); blocks.push({ s: r[1] - use, e: r[1] }); left -= use; });
  } else {
    while(left > 0 && free.length){
      var r = free.shift(), use = Math.min(left, r[1] - r[0]);
      blocks.push({ s: r[0], e: r[0] + use });
      left -= use;
    }
  }
  var recs = ssMissed()[iso] || [];
  recs.forEach(function(rec){ rec.to.forEach(function(t){ blocks.push({ s: t[0], e: t[1], resched: true, short: rec.short || 0 }); }); });
  // Cancelled/missed blocks leave the schedule entirely (the kaizen card's grief list keeps them, with undo);
  // only wherever their time ended up stays on it.
  var live = blocks.filter(function(b){ return !b.resched ? !recs.some(function(r){ return ssRecCovers(r, [b.s, b.e]); })
    : !recs.some(function(r){ return ssSame(r.from, [b.s, b.e]) || (r.parts || []).some(function(x){ return ssSame(x, [b.s, b.e]); }); }); });
  // Every piece must still fit today's real day: a move saved earlier can't sit on a meal or class added since.
  // Trim each piece to the current free time (classes, meals, bedtime kept clear); slivers under 10 min go.
  var freeNow = kzFreeRanges(iso, busyItems, 0), clipped = [];
  live.forEach(function(b){
    freeNow.forEach(function(r){
      var s0 = Math.max(b.s, r[0]), e0 = Math.min(b.e, r[1]);
      if(e0 - s0 >= 10) clipped.push({ s: s0, e: e0, resched: b.resched, short: b.short });
    });
  });
  live = clipped;
  // Blocks 10 min or less apart (the planner's buffer, slivers left by reschedules) are one sitting: merge
  // them, closed up — starting at the first, lasting their combined minutes (which still fits, since the whole
  // original span was free). `parts` remembers the pieces, so cancel / missed / undo act on all of them.
  live.sort(function(a, b){ return a.s - b.s; });
  var merged = [];
  live.forEach(function(b){
    var last = merged[merged.length - 1];
    if(last && b.s - last.end <= 10){
      last.dur += b.e - b.s; last.end = b.e; last.parts.push([b.s, b.e]);
      last.resched = last.resched || b.resched; last.short = Math.max(last.short, b.short || 0);
    } else merged.push({ s: b.s, end: b.e, dur: b.e - b.s, parts: [[b.s, b.e]], resched: !!b.resched, short: b.short || 0 });
  });
  // Never more self-study than the day's goal (a stale move can't double it up): trim from the latest block back.
  var total = merged.reduce(function(a, b){ return a + b.dur; }, 0), over = total - p.min;
  for(var k = merged.length - 1; k >= 0 && over > 0; k--){
    var cut = Math.min(over, merged[k].dur);
    merged[k].dur -= cut; over -= cut;
  }
  merged = merged.filter(function(b){ return b.dur >= 10; });
  return merged.map(function(b){
    var e = b.s + b.dur;
    return { sMin: b.s, eMin: e, t: toHHMM(b.s)+' – '+toHHMM(e), iso: iso, missed: false, rescheduled: b.resched, parts: b.parts,
      title: 'revise, assignments, tutorials' + (b.resched ? ' — rescheduled' + (b.short ? ' (' + b.short + ' min didn\'t fit today)' : '') : ''),
      code: 'SELF-STUDY', venue: null, type: 'class', category: 'Personal', color: '#8b949e' };
  });
}
function ssSame(a, b){ return a[0] === b[0] && a[1] === b[1]; }
function ssOverlap(a, b){ return a[0] < b[1] && b[0] < a[1]; }
function ssRecCovers(rec, blk){
  return ssOverlap(rec.from, blk) || (rec.parts || []).some(function(p){ return ssOverlap(p, blk); });
}
function buildDays(student){
  var cal = DATA.calendar;
  var ismpByDate = {};
  DATA.ismpSchedule.forEach(function(day){ ismpByDate[day.date] = day; });

  var out = [];
  var kaizenFor = kzPlanner(student);
  var iso = cal.rangeStart;
  while(iso <= cal.rangeEnd){
    var ismpDay = ismpByDate[iso];
    var items = [];
    if(ismpDay){
      var lastMin = null;
      ismpDay.items.forEach(function(it){
        if(!ismpMatches(it, student)) return;
        var range = parseTimeRange(it.time);
        if(!range && lastMin !== null) range = lastMin;
        if(range) lastMin = range;
        items.push({
          sMin: range ? range.s : null,
          eMin: range ? range.e : null,
          t: range ? (toHHMM(range.s)+' – '+toHHMM(range.e)) : (it.time||''),
          title: it.title,
          venue: it.venue,
          type: it.type // group | common | sport
        });
      });
    }

    var wdFull = ismpDay ? ismpDay.day : weekdayNameOf(iso);
    var holiday = (cal.holidays && cal.holidays[iso]) || null;
    var noClass = (cal.noClassDays && cal.noClassDays[iso]) || null;
    var examLabel = examInfoFor(iso);
    var examDisputeNote = (cal.examStartDisputed && cal.examStartDisputed[iso]) || null;
    var ambig = cal.ambiguousWeekday && cal.ambiguousWeekday[iso];
    var classWd = (cal.followsWeekday && cal.followsWeekday[iso]) || (ambig && ambig.primary) || wdFull;
    // No regular classes run during the Mid-Sem Examinations week — EXCEPT 17 and 18 Sept, which
    // are explicitly excepted (instruction, 2026-09-15: "17 and 18 sept regular schedule followed
    // by those whose no exam"): on those two dates only, suppression is per-student (does THIS
    // student have a Mid-Sem exam TODAY), not blanket. 17 Sept has no exam for anyone anyway
    // (CY101 doesn't start until the 18th) so this only actually changes behavior for 18th's D1/D2
    // students — CY101 is D3/D4-only, so D1/D2 get their normal Friday schedule while D3/D4 get
    // just the exam. The rest of the exam week (19-22 Sept) keeps the original blanket
    // no-regular-classes behavior — that wasn't part of this instruction, and 19 Sept (a Saturday,
    // PH101 D1/D2-only) would mix weekend-pattern scheduling with exam logic in a way that hasn't
    // been confirmed, so it's deliberately left alone rather than generalized without being asked.
    var midsemWeek = midsemExamWeek();
    var inMidsemWindow = !!(midsemWeek && iso >= midsemWeek.start && iso <= midsemWeek.end);
    var midsemSuppressToday;
    if(inMidsemWindow && PARTIAL_EXAM_WEEK_DATES[iso]){
      midsemSuppressToday = ((DATA.dateOverrides && DATA.dateOverrides[iso]) || []).some(function(e){
        return /-MIDSEM$/.test(e.subject) && ttMatches(e, student);
      });
    } else {
      midsemSuppressToday = inMidsemWindow;
    }
    var classesStarted = iso >= CLASSES_START && (!cal.classesEnd || iso <= cal.classesEnd) && !holiday && !noClass && !midsemSuppressToday;

    // A date override for a given subject suppresses that subject's regular weekday-grid entry
    // on that exact date and substitutes the override instead — e.g. TL101's one-off Senate Hall
    // lecture on 14 Aug 2026 replaces (not duplicates) the regular Friday/Auditorium slot that day.
    var overrideRaw = (DATA.dateOverrides && DATA.dateOverrides[iso]) || [];
    // An HS/IKS elective mid-sem exam entry only applies to whichever option is actually the
    // student's own (or a classmate's official assignment) — IK101 is not a separate compulsory
    // exam everyone also sits, it's the 5th mutually exclusive option in the same pool (students
    // not placed in any HSS section are the ones placed in IKS instead). The other 4 options' exam
    // entries, present in the raw data since all 5 share one exam slot, are filtered out here
    // rather than shown as unrelated clutter. Unlike the regular weekly session, an unresolved pick
    // just means no exam item shows (no "which one is yours" prompt — not worth it for one entry).
    var hsCode = resolvedHsElective(student);
    overrideRaw = overrideRaw.filter(function(e){
      if(!/^(HS11[0-3]|IK101)-(MID|END)SEM/.test(e.subject)) return true;
      return hsCode && e.subject.indexOf(hsCode) === 0;
    });
    // A BR's live change can replace a date override too (e.g. G2's one-off Thu 15 Oct MA101-TUT
    // moved from EE-SH to S107 in /br) — buildClassItemsFromList below is called without `iso`, so
    // its own overlay-hide check can't match a date and the old item used to stay as a duplicate.
    overrideRaw = overrideRaw.filter(function(e){ return !overlayHidesSubjectOn(e.subject, iso, student, TIME_ORDER[e.time]); });
    // Only suppress the regular-grid item for students the override ACTUALLY applies to (ttMatches)
    // — not for every student sharing the subject code. Found as a real bug while adding G3's
    // same-day MA101-TUT makeup on 15 Sept 2026: since 15 Sept is also G1/G4/G5/G6's normal
    // Tuesday MA101-TUT slot, a subject-code-only suppression wrongly hid THEIR tutorials too, even
    // though the override entry is group-scoped to G3 alone. This never surfaced before because
    // every prior date override either applied to everyone (exams, universal quizzes) or landed on
    // a weekday with no other group's regular session in that same subject that day.
    var overriddenSubjects = {};
    overrideRaw.forEach(function(e){ if(ttMatches(e, student)) overriddenSubjects[e.subject] = true; });
    var isOwn = student.entry === state.loginEntry;
    // NO101 (NSO) is pulled out of the regular class list and handled separately via
    // nsoEntriesForDay below — display is gated on a personal opt-in choice, not just on whether
    // the timetable entry matches this student.
    var classes = classesStarted ? buildClassItems(classWd, student, iso).filter(function(c){ return !overriddenSubjects[c.code] && c.code !== 'NO101'; }) : [];
    // Not gated on classesStarted: a date override is a deliberate, manually-curated one-off (an
    // exam, a quiz) that can legitimately fall on a day otherwise marked holiday/no-class (e.g. the
    // AI101/CS100 mid-sem exam lands on a date also flagged as a no-class day for an unrelated
    // project-evaluation reason — the exam still happens).
    var dateOverrideClasses = buildClassItemsFromList(overrideRaw, student);
    // Mid-Sem seating (DATA.examSeating, from the Academic Section's official seating-plan
    // workbook) is per-student, not per-entry like a regular venue — so it's attached here rather
    // than baked into the DATE_OVERRIDES entry itself. Not every exam date has seating data (the
    // source workbook only had 4 of the 5 Mid-Sem exam dates finalized at merge time), so this is a
    // no-op — not a placeholder — wherever a lookup misses.
    dateOverrideClasses.forEach(function(it){ it.scheduled = true; });
    dateOverrideClasses.forEach(function(it){
      if(it.category !== 'Exam' && it.category !== 'Quiz') return;
      var seat = DATA.examSeating && DATA.examSeating[iso] && DATA.examSeating[iso][student.entry];
      if(seat){
        it.venue = seat.room + (seat.seat ? ' · Seat ' + seat.seat : '');
        // Most exam seating comes from the Academic Section's own workbook (no named student
        // contributor); a few dates' seating was only filled in because a specific student shared
        // the sheet (e.g. 2026MEB1641 for 18 Sept CY101) — that's on the individual seat record,
        // not the DATE_OVERRIDES entry itself, since it's precise to which date's data they gave us.
        if(seat.contributedBy) it.contributedBy = seat.contributedBy;
      }
    });
    var electiveEntries = classesStarted ? electiveEntriesForDay(classWd, student, iso) : [];
    var nsoEntries = classesStarted ? nsoEntriesForDay(classWd, student, isOwn) : [];
    var sequentialClasses = sequentialCourseClassesForDate(iso, student);
    // BR-added items are regular-schedule-shaped additions, not creator-curated one-off exam
    // overrides (those live in DATA.dateOverrides and are deliberately exempt from classesStarted,
    // see dateOverrideClasses above) — so the Mid-Sem "no regular classes" rule takes priority over
    // them too, gated by this same classesStarted flag (which already encodes the 17/18 Sept
    // per-student exam exemption — see PARTIAL_EXAM_WEEK_DATES).
    var overlayShows = classesStarted ? overlayShowsForDate(iso, student) : [];
    var all = sortBySMin(items.concat(classes).concat(dateOverrideClasses).concat(electiveEntries).concat(nsoEntries).concat(sequentialClasses).concat(overlayShows));
    // Self-study (if switched on) then Kaizen: both only take whatever free time the day still has.
    if(student.entry === state.loginEntry){
      all = sortBySMin(all.concat(messItems(iso, all)));
      all = sortBySMin(all.concat(selfStudyBlocks(iso, all)));
    }
    if(kaizenFor) all = sortBySMin(all.concat(kaizenFor(iso, all)));
    // A date-scoped venue relocation (see DATA.venueRelocations) can apply to any item above
    // regardless of source — rewrite venues in place before this day is handed off to the UI.
    all.forEach(function(it){
      if(!it.venue) return;
      var reloc = relocatedVenue(it.venue, iso, it.scheduled);
      it.venue = reloc.venue;
      if(reloc.movedFrom) it.venueMovedFrom = reloc.movedFrom;
    });

    // Days where a weekday-substitution is confirmed only by one of two conflicting official
    // sources: keep the primary interpretation as the default `all` list above, but also compute
    // what the day would look like under the alternate (undisputed) weekday, so the UI can offer
    // both instead of silently trusting one source.
    var altSchedule = null;
    if(ambig && classesStarted){
      var altClasses = buildClassItems(ambig.alternate, student, iso);
      var altElectives = electiveEntriesForDay(ambig.alternate, student);
      altSchedule = {
        label: ambig.alternate+' timetable',
        note: ambig.note,
        items: sortBySMin(items.concat(altClasses).concat(altElectives))
      };
    }

    out.push({
      d: iso,
      dow: wdFull.slice(0,3),
      full: wdFull,
      items: all,
      specialNote: holiday || noClass,
      examInfo: examLabel,
      examDisputeNote: examDisputeNote,
      altSchedule: altSchedule,
      altLabel: ambig ? (ambig.primary+' timetable') : null
    });
    iso = addDaysISO(iso, 1);
  }
  return out;
}
var MESS = DATA.mess;
function isSunday(dow){ return dow==='Sun'; }
function expandRoomWindows(room, centerISO, daysAhead){
  daysAhead = daysAhead || 1;
  var out = [];
  for(var offset=-1; offset<=daysAhead; offset++){
    var d = addDaysISO(centerISO, offset);
    var wd = weekdayNameOf(d);
    (room.schedule[wd]||[]).forEach(function(r){
      var startTs = new Date(d+'T'+r.start+':00').getTime();
      var endDay = r.endsNextDay ? addDaysISO(d,1) : d;
      var endTs = new Date(endDay+'T'+r.end+':00').getTime();
      // The very first day of validity only takes effect from validFromTime onward (the source
      // email says "starting 7 PM tonight") — clip or drop any earlier portion of that day only.
      var ss = DATA.selfStudy;
      if(ss.validFromTime && d === ss.validFrom){
        var clipTs = new Date(d+'T'+ss.validFromTime+':00').getTime();
        if(endTs <= clipTs) return;
        if(startTs < clipTs) startTs = clipTs;
      }
      out.push({start: startTs, end: endTs});
    });
  }
  out.sort(function(a,b){ return a.start-b.start; });
  // An overnight session is stored as two separate weekday entries (e.g. "17:00-00:00" today
  // immediately followed by "00:00-08:50" tomorrow) since the schedule is keyed per weekday —
  // without merging, the status right before midnight reports "closes 12:00 AM" even though the
  // room stays open straight through, only "discovering" the real closing time once the date
  // rolls over into the next entry. Merge any windows that touch or overlap into one continuous
  // window so the reported close time is correct the whole time, not just after midnight.
  var merged = [];
  out.forEach(function(w){
    var last = merged[merged.length-1];
    if(last && w.start <= last.end) last.end = Math.max(last.end, w.end);
    else merged.push({start: w.start, end: w.end});
  });
  return merged;
}
function fmtRoomTime(ts, nowDate){
  var d = new Date(ts);
  var sameDay = d.toDateString() === nowDate.toDateString();
  var tomorrow = new Date(nowDate.getTime()+86400000);
  var isTomorrow = d.toDateString() === tomorrow.toDateString();
  var timeStr = d.toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'});
  if(sameDay) return timeStr;
  if(isTomorrow) return 'tomorrow '+timeStr;
  return dateLabel(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))+', '+timeStr;
}
function roomStatusNow(room){
  var now = new Date();
  var nowIso = todayISO();
  var windows = expandRoomWindows(room, nowIso);
  var nowTs = now.getTime();
  for(var i=0;i<windows.length;i++){
    if(nowTs >= windows[i].start && nowTs < windows[i].end){
      return {open: true, changeAt: fmtRoomTime(windows[i].end, now)};
    }
  }
  for(var j=0;j<windows.length;j++){
    if(windows[j].start > nowTs){
      return {open: false, changeAt: fmtRoomTime(windows[j].start, now)};
    }
  }
  return {open: false, changeAt: null};
}
function dayWindowSegments(room, iso){
  var dayStart = new Date(iso+'T00:00:00').getTime();
  var dayEnd = new Date(addDaysISO(iso,1)+'T00:00:00').getTime();
  var windows = expandRoomWindows(room, iso, 1);
  var segs = [];
  windows.forEach(function(w){
    var s = Math.max(w.start, dayStart);
    var e = Math.min(w.end, dayEnd);
    if(e > s) segs.push({startMin: Math.round((s-dayStart)/60000), endMin: Math.round((e-dayStart)/60000)});
  });
  return segs;
}
function formatDaySegments(segments){
  if(!segments.length) return 'Closed all day';
  return segments.map(function(s){ return toHHMM(s.startMin)+'–'+toHHMM(s.endMin); }).join(', ');
}
function timelineBarHtml(segments, opts){
  opts = opts || {};
  var blocks = segments.map(function(s){
    var leftPct = (s.startMin/1440)*100;
    var widthPct = Math.max(((s.endMin-s.startMin)/1440)*100, 0.6);
    return '<div class="room-open-block" style="left:'+leftPct.toFixed(2)+'%; width:'+widthPct.toFixed(2)+'%;"></div>';
  }).join('');
  var nowMarker = '';
  if(opts.showNow){
    var pct = (nowMinutes()/1440)*100;
    nowMarker = '<div class="room-now-marker" style="left:'+pct.toFixed(2)+'%"></div>';
  }
  return '<div class="room-timeline'+(opts.mini?' mini':'')+'">'+blocks+nowMarker+'</div>';
}
function selfStudyIsActive(){
  var ss = DATA.selfStudy;
  if(!ss) return false;
  var today = todayISO();
  return today >= ss.validFrom && today <= ss.validTo;
}
function isExtraItem(it){ return it.code === 'MESS' || it.code === 'SELF-STUDY' || !!it.selfCourse; }
var EXTRAS_KEY = 'thirtyatrpr_show_extras';
function extrasShown(){ try { return localStorage.getItem(EXTRAS_KEY) !== '0'; } catch(e){ return true; } }
var OVERLAY_CACHE_KEY = 'thirtyatrpr_overlay_cache';
function mergeIntervalMinutes(ranges){
  if(!ranges.length) return 0;
  ranges.sort(function(a,b){ return a[0]-b[0]; });
  var total=0, curS=ranges[0][0], curE=ranges[0][1];
  for(var i=1;i<ranges.length;i++){
    var r=ranges[i];
    if(r[0] <= curE){ if(r[1]>curE) curE=r[1]; }
    else { total += curE-curS; curS=r[0]; curE=r[1]; }
  }
  total += curE-curS;
  return total;
}
function dayBusyMinutes(day, scope){
  var ranges = [];
  day.items.forEach(function(it){
    if(it.sMin===null || it.eMin===null) return;
    if(scope==='academic' && it.type!=='class' && it.type!=='electivePick') return;
    ranges.push([it.sMin, it.eMin]);
  });
  return mergeIntervalMinutes(ranges);
}
function heatLevel(mins){
  if(mins<=0) return 0;
  if(mins<=90) return 1;
  if(mins<=210) return 2;
  if(mins<=360) return 3;
  return 4;
}
function verifierForStudent(student){
  var recs = DATA.scheduleVerifications || [];
  for(var i=0;i<recs.length;i++){
    var r = recs[i];
    if(r.branch !== student.branch) continue;
    if(r.group && r.group !== student.academicGroup) continue;
    return r.verifiedBy;
  }
  return null;
}
function brsForStudent(student){
  var recs = DATA.batchReps || [];
  for(var i=0;i<recs.length;i++){
    var r = recs[i];
    if(r.branch === student.branch && r.group === student.academicGroup){
      return r.reps.map(function(entry){
        var s = DATA.roster[entry];
        return {entry: entry, name: s ? titleCaseFirstName(s.name) : entry};
      });
    }
  }
  return [];
}
function personRolesFor(entry){
  var isCreator = hasRole(entry, 'creator');
  var isContributor = hasRole(entry, 'contributor');
  var verifiedRecs = (DATA.scheduleVerifications || []).filter(function(r){ return r.verifiedBy === entry; });
  var brRecs = (DATA.batchReps || []).filter(function(r){ return (r.reps || []).indexOf(entry) !== -1; });
  return {isCreator: isCreator, isContributor: isContributor, verifiedRecs: verifiedRecs, brRecs: brRecs};
}
function personCardHeading(roles){
  if(roles.isCreator) return '👑 Creator';
  if(roles.isContributor || roles.verifiedRecs.length) return '⭐ Contributor';
  if(roles.brRecs.length) return 'Branch Rep';
  return 'Student';
}
var ENTRY_BRANCH_CODE_MAP = {
  AI:'AIDE', AIB:'AIDE', AIDE:'AIDE', CS:'CSE', CSB:'CSE', CSE:'CSE',
  EE:'EE', EEB:'EE', EP:'EP', EPB:'EP', ES:'ES', ESB:'ES',
  DA:'DA', DAB:'DA', CH:'CH', CHB:'CH', CE:'CE', CEB:'CE',
  ME:'ME', MEB:'ME', MM:'MME', MMB:'MME', MME:'MME',
  MC:'MCB', MCB:'MCB', MNC:'MCB', ICDT:'ICDT', ICB:'ICDT',
};
function branchNameFromEntry(entry){
  var m = /^\d{4}([A-Z]+)\d+$/.exec(entry);
  if(!m) return null;
  var code = ENTRY_BRANCH_CODE_MAP[m[1]];
  if(!code) return null;
  return DATA.branchNames[code] || code;
}
function midsemExamWeek(){
  var weeks = (DATA.calendar && DATA.calendar.examWeeks) || [];
  for(var i=0;i<weeks.length;i++){
    if(/mid-sem/i.test(weeks[i].label)) return weeks[i];
  }
  return null;
}
var PARTIAL_EXAM_WEEK_DATES = { '2026-09-17': 1, '2026-09-18': 1 };
var CONTRIBUTOR_NAME_OVERRIDE = {'2026MCB1570': 'Shreya Umavane'};
var CONTRIBUTOR_SUMMARY = {
  '2026EEB1369': 'Shared G5/G6 tutorial venues & Life Skills timing',
  '2026CEB1162': 'Corrected the MME/CE/CH CY101 lab day',
  '2026CHB1125': 'Corrected the G11 WP101 lab day & Life Skills timing',
  '2026CSB1269': "Shared the CSE batch's CY101 tutorial slot",
  '2026ESB1499': 'Shared the G4 PH101 tutorial venue & corrected the ES WP101 lab day',
  '2026EPB1468': 'Corrected the EP TL101 lab day & shared the EP CY101 tutorial + Life Skills timing',
  '2026MEB1647': 'Corrected the ME CY101 lab day, shared the ME CY101 tutorial & refined the G11 WP101 lab time',
  '2026MMB1686': 'Fixed a CE/MME group mixup on the WP101 lab & shared the MME CY101 tutorial',
  '2026ICB1429': "Shared ICDT's distinct timetable — CY101 lab length, Life Skills session, corrected WP101 lab",
  '2026MCB1521': "Corrected the IK101 (IKS) elective's days to Wed/Thu/Fri",
  '2026MCB1570': 'Confirmed HS113 is off for every session before Mid-Sem week',
  '2026MEB1641': 'Shared the seating sheet that filled in the 18 Sept CY101 exam seat/venue',
};
function contributionSummaryFor(entry){
  if(CONTRIBUTOR_SUMMARY[entry]) return CONTRIBUTOR_SUMMARY[entry];
  var recs = (DATA.scheduleVerifications || []).filter(function(r){ return r.verifiedBy === entry; });
  if(!recs.length) return null;
  var parts = recs.map(function(r){
    var branchName = DATA.branchNames[r.branch] || r.branch;
    return 'Verified the ' + branchName + (r.group ? ' ' + r.group : '') + ' schedule';
  });
  return parts.join('; ');
}
var KZ_HONORIFICS = ['senpai', 'senpai', 'senpai', 'kun', 'sama'];
var kzHonorPick = {};
function kzHonorific(entry){
  return kzHonorPick[entry] || (kzHonorPick[entry] = KZ_HONORIFICS[Math.floor(Math.random() * KZ_HONORIFICS.length)]);
}
function setNameAlias(value){
  var trimmed = value.trim();
  if(trimmed) currentNameAliases[state.loginEntry] = trimmed;
  else delete currentNameAliases[state.loginEntry];
  localStorage.setItem(NAME_ALIASES_KEY, JSON.stringify(currentNameAliases));
  if(state.student) renderHeader(state.student);
}
function searchRoster(q){
  q = q.trim().toLowerCase();
  if(!q) return [];
  var results = [];
  Object.keys(DATA.roster).forEach(function(entry){
    var s = DATA.roster[entry];
    var nameLc = s.name.toLowerCase();
    var idx = nameLc.indexOf(q);
    if(idx === -1 && entry.toLowerCase().indexOf(q) === -1) return;
    results.push({s:s, rank: idx===-1?100:idx});
  });
  results.sort(function(a,b){ return (a.rank-b.rank) || a.s.name.localeCompare(b.s.name); });
  return results.slice(0,30).map(function(r){ return r.s; });
}
var GROUPS_KEY = 'thirtyatrpr_groups';
var groupDaysCache = {};
function loadGroups(){
  try { var g = JSON.parse(localStorage.getItem(GROUPS_KEY) || '[]'); return Array.isArray(g) ? g : []; }
  catch(e){ return []; }
}
function saveGroups(groups){
  try { localStorage.setItem(GROUPS_KEY, JSON.stringify(groups)); } catch(e){}
}
function groupMemberDay(entry, iso){
  var s = DATA.roster[entry];
  if(!s) return null;
  if(!groupDaysCache[entry]) groupDaysCache[entry] = buildDays(s);
  var days = groupDaysCache[entry];
  for(var i=0;i<days.length;i++) if(days[i].d === iso) return days[i];
  return null;
}
function groupShortNames(members){
  var names = {}, counts = {};
  members.forEach(function(e){
    var s = DATA.roster[e];
    names[e] = s ? titleCaseFirstName(s.name) : e;
    counts[names[e]] = (counts[names[e]]||0) + 1;
  });
  members.forEach(function(e){
    // A one-letter roster name (some records really are just "A") says nothing on its own.
    if(names[e].length < 2){ names[e] += ' (' + e.slice(-4) + ')'; return; }
    if(counts[names[e]] < 2 || !DATA.roster[e]) return;
    var parts = DATA.roster[e].name.trim().split(/\s+/);
    names[e] += ' ' + (parts.length > 1 ? parts[parts.length-1].charAt(0).toUpperCase() + '.' : e.slice(-4));
  });
  return names;
}
function groupTimeline(members, iso){
  var slots = {}, untimed = {}, busy = {}, notes = {};
  members.forEach(function(entry){
    busy[entry] = [];
    var day = groupMemberDay(entry, iso);
    if(!day) return;
    if(day.specialNote) notes[day.specialNote] = true;
    day.items.forEach(function(it){
      if(it.type === 'electivePick' || it.type === 'nsoPick') return;
      if(isExtraItem(it)) return;                          // squads compare real timetables only
      var key = it.title + '|' + (it.venue||'') + '|' + (it.eMin==null ? '' : it.eMin);
      if(it.sMin == null){
        var u = untimed[key] || (untimed[key] = {title: it.title, venue: it.venue, t: it.t, who: []});
        u.who.push(entry);
        return;
      }
      var end = it.eMin == null ? it.sMin + 50 : it.eMin;
      busy[entry].push([it.sMin, end]);
      var slot = slots[it.sMin] || (slots[it.sMin] = {});
      var row = slot[key] || (slot[key] = {title: it.title, code: (/^[A-Z]{1,4}\d{2,3}[A-Z]?/.exec(it.code || '') || [''])[0], venue: it.venue, eMin: end, color: it.color, who: []});
      if(row.who.indexOf(entry) === -1) row.who.push(entry);
    });
  });
  var starts = Object.keys(slots).map(Number).sort(function(a,b){ return a-b; });
  var timeline = starts.map(function(sMin){
    var rows = Object.keys(slots[sMin]).map(function(k){ return slots[sMin][k]; });
    rows.sort(function(a,b){ return b.who.length - a.who.length || a.eMin - b.eMin; });
    var free = members.filter(function(e){
      return !busy[e].some(function(iv){ return iv[0] <= sMin && sMin < iv[1]; });
    });
    return {sMin: sMin, rows: rows, free: free};
  });
  return {timeline: timeline, untimed: Object.keys(untimed).map(function(k){ return untimed[k]; }),
    together: groupFreeWindows(members, busy, 8*60, 21*60, 30), notes: Object.keys(notes)};
}
function groupFreeWindows(members, busy, dayStart, dayEnd, minLen){
  var all = [];
  members.forEach(function(e){ all = all.concat(busy[e] || []); });
  all.sort(function(a,b){ return a[0]-b[0]; });
  var out = [], cursor = dayStart;
  all.forEach(function(iv){
    if(iv[1] <= cursor) return;
    if(iv[0] > cursor && Math.min(iv[0], dayEnd) - cursor >= minLen) out.push([cursor, Math.min(iv[0], dayEnd)]);
    cursor = Math.max(cursor, iv[1]);
  });
  if(dayEnd - cursor >= minLen) out.push([cursor, dayEnd]);
  return out;
}
function overlaySig(docs){
  function canon(v){
    if(Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if(v && typeof v === 'object') return '{' + Object.keys(v).filter(function(k){ return k !== 'createdAt' && k !== 'updatedAt'; })
      .sort().map(function(k){ return k + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v);
  }
  return canon((docs || []).slice().sort(function(a, b){ return a.id < b.id ? -1 : 1; }));
}
return { state: state, settings: settings, fresh: function(){ groupDaysCache = {}; }, buildDays: buildDays, groupTimeline: groupTimeline, groupShortNames: groupShortNames, loadGroups: loadGroups, saveGroups: saveGroups, searchRoster: searchRoster, verifierForStudent: verifierForStudent, brsForStudent: brsForStudent, personRolesFor: personRolesFor, personCardHeading: personCardHeading, contributionSummaryFor: contributionSummaryFor, branchNameFromEntry: branchNameFromEntry, titleCaseFirstName: titleCaseFirstName, CONTRIBUTOR_NAME_OVERRIDE: CONTRIBUTOR_NAME_OVERRIDE, currentNameAliases: currentNameAliases, setNameAlias: setNameAlias, kzHonorific: kzHonorific, roomStatusNow: roomStatusNow, dayWindowSegments: dayWindowSegments, formatDaySegments: formatDaySegments, timelineBarHtml: timelineBarHtml, selfStudyIsActive: selfStudyIsActive, isExtraItem: isExtraItem, extrasShown: extrasShown, EXTRAS_KEY: EXTRAS_KEY, MESS_ITEMS_KEY: MESS_ITEMS_KEY, messItemsOn: messItemsOn, dayBusyMinutes: dayBusyMinutes, heatLevel: heatLevel, toMin: toMin, overlaySig: overlaySig, OVERLAY_CACHE_KEY: OVERLAY_CACHE_KEY };
};
