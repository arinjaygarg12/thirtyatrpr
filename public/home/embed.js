var EMBED = {"css": {"spectate": "*{box-sizing:border-box; -webkit-tap-highlight-color:transparent;}\n[hidden]{display:none !important;}\nbutton,input,select,textarea{font-family:inherit;}\n.topbar{position:sticky; top:0; z-index:30; background:var(--bg2);\n    border-bottom:1px solid var(--line); padding:12px 16px 10px;}\n.topbar-inner{max-width:1100px; margin:0 auto; display:flex; align-items:center; gap:12px; flex-wrap:wrap;}\n.home-btn{display:inline-flex; align-items:center; gap:5px; height:30px; padding:0 11px; border-radius:99px;\n    border:1px solid transparent; background:var(--card2); color:var(--ink-soft); text-decoration:none;\n    font-size:14.2px; font-weight:700; white-space:nowrap;}\n.home-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.prompt{font-weight:700; font-size:16.5px; color:var(--ink); white-space:nowrap;}\n.prompt::before{content:'$ '; color:var(--gold);}\n.prompt .ok{color:var(--ok);}\n.topbar-spacer{flex:1;}\n.theme-switch{display:flex; align-items:center; gap:5px;}\n.theme-ab{margin-left:3px; height:20px; min-width:22px; border-radius:6px; border:1px solid transparent;\n    background:var(--card2); color:var(--ink-soft); font-size:12.4px; font-weight:700; cursor:pointer;}\n.tabs{display:flex; gap:4px; background:var(--card2); border:1px solid transparent; border-radius:99px; padding:3px;}\n.tab{border:none; background:none; color:var(--ink-soft); font-size:14.2px; font-weight:600;\n    padding:6px 13px; border-radius:99px; cursor:pointer; white-space:nowrap;}\n.tab.active{background:var(--gold); color:var(--bg);}\n.wrap{max-width:1100px; margin:0 auto; padding:16px 16px 60px;}\n.panel{background:var(--card); border:1px solid transparent; border-radius:14px;\n    padding:16px; margin-bottom:14px;\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7);}\n.panel-head{font-weight:700; font-size:14.8px; color:var(--ink); margin-bottom:4px;}\n.panel-head::before{content:'$ '; color:var(--gold);}\n.panel-sub{color:var(--ink-faint); font-size:13.6px; margin-bottom:12px;}\n.eyebrow{font-size:12.4px; letter-spacing:.08em; text-transform:uppercase; color:var(--gold); margin-bottom:4px;}\n.empty-hint{color:var(--ink-faint); font-size:13.6px; padding:6px 0;}\n.muted{color:var(--ink-faint);}\n.chips{display:flex; flex-wrap:wrap; gap:6px;}\n.chip{display:inline-flex; align-items:center; gap:6px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); font-size:13.6px; font-weight:600; padding:5px 10px; border-radius:99px; cursor:pointer;\n    transition:border-color .15s, background .15s;}\n.chip:hover{border-color:var(--ink-faint);}\n.chip .n{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip .sub{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip.on{border-color:transparent; background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.chip.on .n,.chip.on .sub{color:color-mix(in srgb, #fff 72%, var(--ok));}\n.chip.part{border-color:color-mix(in srgb, var(--ok) 45%, var(--line)); border-style:dashed; color:var(--ink);}\n.chip.ghost{background:none;}\n.seg{display:inline-flex; border:1px solid transparent; border-radius:9px; overflow:hidden;}\n.seg button{border:none; background:var(--card2); color:var(--ink-soft); font-size:13px; font-weight:700; padding:6px 10px; cursor:pointer;}\n.seg button + button{border-left:1px solid var(--line);}\n.seg button.on{background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.btn{border-radius:9px; padding:8px 13px; font-size:14.2px; font-weight:700; cursor:pointer;\n    border:1px solid transparent; background:var(--card2); color:var(--ink);}\n.btn:hover{border-color:var(--ink-faint);}\n.btn:disabled{opacity:.4; cursor:not-allowed;}\n.btn-primary{background:color-mix(in srgb, var(--ok) 62%, #000); color:#fff; border-color:transparent;}\n.btn-primary:hover{filter:brightness(1.08); border-color:transparent;}\n.btn-danger{background:var(--rose-soft); color:var(--rose); border-color:transparent;}\n.btn-sm{padding:5px 9px; font-size:13px; border-radius:7px;}\n.icon-btn{width:26px; height:26px; border-radius:7px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); cursor:pointer; font-size:14.2px; line-height:1; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;}\n.icon-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.icon-btn.danger:hover{color:var(--rose); border-color:var(--rose);}\n.input{background:var(--card2); border:1px solid transparent; color:var(--ink); border-radius:9px;\n    padding:8px 10px; font-size:14.8px; width:100%;}\n.input:focus{outline:none; border-color:var(--ok);}\n.daynav{display:flex; align-items:center; gap:8px; margin-bottom:12px;}\n.daynav-date{font-weight:700; font-size:15.9px; flex:1; text-align:center;}\n.daynav-date .muted{font-weight:500; font-size:13px;}\n.day-in-next{animation:day-in-next .16s cubic-bezier(.2,.7,.3,1);}\n.day-in-prev{animation:day-in-prev .16s cubic-bezier(.2,.7,.3,1);}\n@keyframes day-in-next{ from{ opacity:0; transform:translateX(14px); } to{ opacity:1; transform:none; } }\n@keyframes day-in-prev{ from{ opacity:0; transform:translateX(-14px); } to{ opacity:1; transform:none; } }\n@media (prefers-reduced-motion: reduce){.day-in-next,.day-in-prev,.mp-pop{animation:none;}}\n.together{background:color-mix(in srgb, var(--ok) 9%, var(--card2)); border:1px solid color-mix(in srgb, var(--ok) 25%, var(--line));\n    border-radius:10px; padding:9px 12px; font-size:13.6px; margin-bottom:12px; line-height:1.6;}\n.together b{color:var(--ok);}\n.day-note{background:var(--amber-soft); color:var(--amber); border-radius:8px; padding:7px 11px; font-size:13.6px; margin-bottom:10px;}\n.slot{display:grid; grid-template-columns:72px 1fr; gap:10px; padding:9px 0; border-top:1px dashed var(--line);}\n.slot:first-of-type{border-top:none;}\n.slot-time{font-weight:700; font-size:13.6px; color:var(--gold); padding-top:2px;}\n.slot-rows{display:flex; flex-direction:column; gap:6px; min-width:0;}\n.row{display:flex; align-items:flex-start; gap:8px;}\n.row-main{flex:1; min-width:0; line-height:1.55;}\n.row-who{font-weight:700; color:var(--ink); margin-right:6px;}\n.row-who.all{color:var(--ink-faint); font-weight:600;}\n.row-what{font-weight:600;}\n.row-code{font-size:12px; color:var(--ink-faint); margin-left:4px;}\n.row-where{color:var(--ink-soft); margin-left:6px; white-space:normal; overflow-wrap:break-word;}\n.row-where .nw{white-space:nowrap;}\n.row-where.link{cursor:pointer; text-decoration:underline dotted; text-underline-offset:3px;}\n.row-till{color:var(--ink-faint); font-size:13px; margin-left:6px; white-space:nowrap;}\n.row-moved{display:block; font-size:12px; color:var(--amber);}\n.seat-list{margin-top:6px; font-size:13.6px;}\n.seat-list > summary{cursor:pointer; color:var(--ink-soft); font-weight:700; list-style:none;}\n.seat-list > summary::-webkit-details-marker{display:none;}\n.seat-list > summary::before{content:'\\25B8  ';}\n.seat-list[open] > summary::before{content:'\\25BE  ';}\n.seat-search{display:block; width:100%; box-sizing:border-box; margin:6px 0; padding:7px 10px; font:inherit; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.06)); border:none; border-radius:8px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.seat-rooms{display:flex; flex-wrap:wrap; gap:5px; margin:6px 0 2px;}\n.seat-chip{font:inherit; font-size:12.4px; font-weight:700; color:var(--ink); background:var(--card2, rgba(255,255,255,.08)); border:none; border-radius:999px; padding:3px 9px; cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,.3);}\n.seat-chip i{font-style:normal; color:var(--ink-faint); margin-left:3px;}\n.seat-rows{max-height:240px; overflow-y:auto; overflow-x:hidden; border-radius:8px;}\n.seat-row{display:flex; gap:10px; align-items:baseline; padding:3px 6px;}\n.seat-row:nth-child(odd){background:rgba(255,255,255,.04);}\n.seat-who{flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}\n.seat-entry{color:var(--ink-faint); font-size:12.4px;}\n.seat-room{color:var(--ink-soft); font-size:12.4px; white-space:nowrap;}\n.seat-no{min-width:44px; text-align:right;}\n.seat-none{padding:6px; color:var(--ink-faint);}\n.row-badge{display:inline-block; font-size:12px; font-weight:700; padding:1px 6px; border-radius:99px; margin-left:6px; vertical-align:1px;}\n.row-badge.live{background:var(--violet-soft); color:var(--violet);}\n.row-badge.override{background:var(--teal-soft); color:var(--teal);}\n.row-badge.removed{background:var(--rose-soft); color:var(--rose);}\n.row.removed .row-what,.row.removed .row-who{text-decoration:line-through; opacity:.6;}\n.free-line{font-size:13px; color:var(--ok);}\n.free-line span{color:var(--ink-faint);}\n.tl{position:relative; height:9px; border-radius:5px; background:color-mix(in srgb, var(--ok) 22%, var(--bg2)); border:1px solid transparent; overflow:hidden;}\n.tl.mini{height:6px; border-radius:4px;}\n.tl-block{position:absolute; top:0; bottom:0; background:var(--rose); opacity:.85;}\n.tl-block.other{background:color-mix(in srgb, var(--rose) 60%, var(--bg2));}\n.tl-now{position:absolute; top:-2px; bottom:-2px; width:2px; background:var(--ink); z-index:2;}\n.tl-ticks{display:flex; justify-content:space-between; font-size:12px; color:var(--ink-faint); margin:3px 0 0;}\n.toast{position:fixed; bottom:18px; left:50%; transform:translateX(-50%); z-index:60;\n    background:var(--card2); color:var(--ink); border:1px solid transparent; box-shadow:0 10px 30px rgba(0,0,0,.4);\n    font-size:14.2px; font-weight:600; padding:9px 10px 9px 16px; border-radius:99px; display:none; align-items:center; gap:10px;\n    max-width:calc(100vw - 32px);}\n.toast.show{display:flex; animation:toastIn .2s ease;}\n@keyframes toastIn{ from{opacity:0; transform:translate(-50%,8px);} to{opacity:1; transform:translate(-50%,0);} }\n@container (max-width:600px){.slot{grid-template-columns:58px 1fr; gap:8px;}\n.topbar{padding:10px 12px 8px;}\n.wrap{padding:12px 12px 60px;}}\n.tab,.chip,.btn,.icon-btn{box-shadow:0 1px 3px rgba(0,0,0,.32), 0 2px 6px -2px rgba(0,0,0,.28);}\n.tab:hover,.chip:hover,.btn:hover,.icon-btn:hover{box-shadow:0 2px 5px rgba(0,0,0,.36), 0 4px 10px -3px rgba(0,0,0,.32);}\n.tab:active,.chip:active,.btn:active,.icon-btn:active{box-shadow:0 1px 1px rgba(0,0,0,.3); transform:translateY(1px);}\n.pq-expr{display:flex; flex-wrap:wrap; align-items:center; gap:5px; min-height:38px; padding:8px 10px; margin:2px 0 8px; border-radius:10px;\n    background:var(--card2, rgba(255,255,255,.05)); box-shadow:inset 0 1px 3px rgba(0,0,0,.3); font-size:14.2px;}\n.pq-tok{padding:3px 9px; border-radius:99px; background:color-mix(in srgb, var(--ok) 18%, transparent); color:var(--ink); font-weight:700;}\n.pq-sym{font-weight:800; color:var(--ok); font-size:16.5px; padding:0 2px;}\n.pq-expr,.pq-expr button{cursor:text;}\n.pq-expr button{font:inherit; border:none;}\n.pq-expr .pq-sym{background:none;}\n.pq-start{background:none; width:10px; height:22px; padding:0;}\n.pq-caret{display:inline-block; width:2px; height:18px; border-radius:1px; background:var(--ok); vertical-align:middle; animation:pq-blink 1s steps(1) infinite;}\n@keyframes pq-blink{ 50%{ opacity:0; } }\n.pq-ops{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;}\n.pq-b[disabled]{opacity:.35;}\n.pq-result{font-size:14.2px; color:var(--ink-soft); margin:2px 0 10px; line-height:1.5;}\n.pq-result b{color:var(--ok); font-size:16.5px;}\n.pq-err{color:var(--rose, #f97583);}\n.pq-search{display:block; width:100%; box-sizing:border-box; margin:0 0 8px; padding:8px 11px; font:inherit; font-size:14.2px; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.05)); border:none; border-radius:9px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.pq-sugg{max-height:150px; overflow-y:auto; margin-bottom:10px;}\n.pq-hint{font-size:13.6px; color:var(--ink-faint); line-height:1.5; margin:2px 0 8px;}\n.pq-read{font-size:14.2px; color:var(--ink-soft); line-height:1.6; margin:-2px 0 8px;}\n.pq-read b{color:var(--ink);}\n.pq-title{font-size:14.2px; font-weight:800; color:var(--ink);}\n.pk-adv.on{background:color-mix(in srgb, var(--ok) 22%, transparent); color:var(--ink);}\n.pq-expr .pq-inline{display:inline-block; flex:0 0 auto; width:auto; min-width:2px; max-width:100%; margin:0; padding:2px 1px; background:transparent; border:none; outline:none; box-shadow:none; font:inherit; font-size:14.2px; color:var(--ink); caret-color:var(--ok); field-sizing:content; -webkit-appearance:none; appearance:none; border-radius:0;}\n.pq-expr .pq-inline:focus,.pq-expr .pq-inline:focus-visible{outline:none !important; box-shadow:none !important; border:none !important;}\n.person-note .contributor-name-link{color:var(--violet); font-weight:600;}\n.contributor-name-link{background:none; border:none; padding:0; margin:0; cursor:pointer;\n    color:var(--teal); font-weight:600; font:inherit;\n    text-decoration:underline; text-decoration-style:dotted; text-underline-offset:3px;}\n.contributor-name-link:hover{color:var(--gold);}\n@keyframes dw-sway{ 0%,100%{ transform:rotate(-2.5deg); } 50%{ transform:rotate(2.5deg); } }\n@keyframes dw-flicker{ 0%,100%{ transform:scale(1,1); } 30%{ transform:scale(.93,1.08); } 60%{ transform:scale(1.04,.95); } 80%{ transform:scale(.97,1.05); } }\n@keyframes dw-twinkle{ 0%,100%{ opacity:1; } 50%{ opacity:.35; } }\n@keyframes dwDiyaBurst{\n  0%{ transform:scale(1); }\n  25%{ transform:scale(1.36) translateY(-6px); filter:drop-shadow(0 0 16px var(--dw-warmc)) drop-shadow(0 0 32px #f43f5e); }\n  60%{ transform:scale(1.08) translateY(-2px); filter:drop-shadow(0 0 14px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:none; }\n}\n@keyframes dwFlameFlare{\n  0%{ transform:scale(1); }\n  35%{ transform:scale(2.1) translateY(-6px); filter:brightness(2) drop-shadow(0 0 8px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:brightness(1); }\n}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.boot-log{position:relative !important;}\n@container (min-width:960px){#searchBtn,.search-toggle{position:relative !important;\n    right:auto !important;\n    left:auto !important;\n    top:auto !important;}}\n@container (max-width:959px){#searchBtn{position:absolute !important;\n    top:24px !important;\n    right:66px !important;\n    left:auto !important;\n    display:flex !important;}}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.check-box.mess-dot{font-size:0;}\n.check-box.mess-dot::before{content:\"\\273F\"; font-size:14.8px; color:var(--dw-m2); display:inline-block; vertical-align:middle; filter:drop-shadow(0 0 3px rgba(var(--dw-warm), 0.45));}\n#calPanel.open{box-shadow:0 24px 60px rgba(var(--dw-warm), 0.22), 0 10px 30px rgba(0,0,0,0.45) !important;\n  border-color:rgba(var(--dw-warm), 0.28) !important;}\n#calMonthLabel{color:var(--dw-text) !important;\n  text-shadow:0 0 10px rgba(var(--dw-warm), 0.35);}\n.cal-nav{transition:all .18s ease;}\n.cal-nav:hover{background:color-mix(in srgb, var(--dw-m1) 22%, var(--card)) !important;\n  color:var(--dw-m1) !important;\n  transform:translateY(-1px);}\n#groupsPanel .settings-inner{position:relative;}\n#groupsPanel .settings-inner{padding-top:26px;}\n.festive-greet{display:inline-flex;\n  align-items:center;\n  gap:8px;\n  vertical-align:middle;}\n.festive-greet .festive-icon{flex-shrink:0;\n  display:inline-block;\n  vertical-align:middle;\n  filter:drop-shadow(0 2px 6px rgba(var(--dw-warm), .4));}\n.festive-text{display:inline-block;}\n@keyframes dwGreetFlow{ from{ background-position:0% 0; } to{ background-position:150% 0; } }\n.festive-text{white-space:nowrap;}\n@container (min-width:960px){.festive-text .greet-name{display:block;}}\n#dwFxCanvas{position:fixed;\n  top:0;\n  left:0;\n  width:100vw;\n  height:100vh;\n  pointer-events:none;\n  z-index:999999;\n  display:none;}\n@keyframes dw-ladi-breathe{\n  0%, 100%{ opacity:1; }\n  50%{ opacity:.42; }\n}\n@media (prefers-reduced-motion: reduce){.greet-text{animation:none !important;}}\n.mp-anchor{cursor:pointer; border-radius:10px; padding:4px 6px; transition:background .15s;}\n.mp-anchor:hover,.mp-anchor.open{background:color-mix(in srgb, var(--gold) 10%, transparent);}\n.mp-caret{font-size:12px; color:var(--ink-faint); margin-left:2px;}\n.mp-pop{margin:-4px 0 14px; padding:14px; border-radius:14px; background:var(--card2);\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7); animation:mp-in .14s ease-out;}\n@keyframes mp-in{ from{ opacity:0; transform:translateY(-4px); } to{ opacity:1; transform:none; } }\n.mp-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; font-size:14.8px;}\n.mp-nav,.mp-today-btn{font:inherit; color:var(--ink); background:var(--card); border:none; cursor:pointer;\n    border-radius:9px; padding:5px 11px; box-shadow:0 2px 6px rgba(0,0,0,.45);}\n.mp-grid{display:grid; grid-template-columns:repeat(7, 1fr); gap:6px;}\n.mp-dow{text-align:center; font-size:12px; font-weight:700; color:var(--ink-faint); padding-bottom:2px;}\n.mp-cell{font:inherit; font-size:14.2px; font-weight:600; aspect-ratio:1; display:flex; align-items:center; justify-content:center;\n    border:none; border-radius:10px; color:var(--ink); background:var(--card); cursor:pointer;\n    box-shadow:0 1px 2px rgba(0,0,0,.5), 0 5px 12px -3px rgba(0,0,0,.6); transition:transform .1s, box-shadow .15s, background .15s;}\n.mp-cell:hover{transform:translateY(-1px); box-shadow:0 2px 3px rgba(0,0,0,.5), 0 8px 16px -4px rgba(0,0,0,.7);}\n.mp-cell:active{transform:translateY(0);}\n.mp-blank{background:none; box-shadow:none; cursor:default;}\n.mp-sun{color:var(--ink-soft);}\n.mp-off{color:var(--rose); background:color-mix(in srgb, var(--rose) 10%, var(--card));}\n.mp-out{opacity:.3; cursor:default; box-shadow:none;}\n.mp-today{color:var(--gold); box-shadow:inset 0 0 0 2px color-mix(in srgb, var(--gold) 55%, transparent), 0 5px 12px -3px rgba(0,0,0,.6);}\n.mp-sel{color:var(--bg); background:var(--gold); box-shadow:0 4px 14px -2px color-mix(in srgb, var(--gold) 60%, transparent);}\n.mp-foot{display:flex; align-items:center; justify-content:space-between; margin-top:12px; font-size:12.4px; color:var(--ink-faint);}\n.mp-key{display:inline-block; width:9px; height:9px; border-radius:3px; vertical-align:-1px; margin-right:4px;}\n.mp-key-off{background:color-mix(in srgb, var(--rose) 35%, var(--card));}\n.view[hidden]{display:none;}\n.view.enter,#view-day.enter{animation:viewIn .6s var(--spring-soft, ease) both;}\n@keyframes viewIn{ from{ opacity:0; transform:translateY(8px); } to{ opacity:1; transform:none; } }\n.controls-row{display:flex; flex-wrap:wrap; gap:14px; margin-bottom:12px; align-items:flex-end;}\n.control-field{display:flex; flex-direction:column; gap:4px;}\n.control-field label{font-size:12.4px; color:var(--ink-faint);}\n.control-field .input{width:auto; min-width:90px;}\n.control-check{display:flex; align-items:center; gap:6px; font-size:13.6px; color:var(--ink-soft);}\n.heat-scroll-wrap{overflow-x:auto; -webkit-overflow-scrolling:touch; margin:0 -16px; padding:0 16px;}\n.heat-row{display:flex; align-items:center; gap:1px; margin-bottom:3px; width:max-content;}\n.heat-row-label{width:86px; flex-shrink:0; font-size:12.4px; color:var(--ink-soft);}\n.heat-row-cells{display:flex; gap:2px;}\n.heat-axis-cell{width:20px; text-align:center; font-size:12px; color:var(--ink-faint); flex-shrink:0;}\n.heat-cell{width:20px; height:20px; border-radius:4px; background:color-mix(in srgb, var(--ink) 7%, var(--card)); display:inline-block;\n    cursor:pointer; border:1.5px solid transparent; flex-shrink:0; position:relative;}\n.heat-cell:hover{border-color:var(--ink-faint);}\n.heat-cell.sel{border-color:var(--ink);}\n.heat-cell.h1{background:color-mix(in srgb, var(--ok) 22%, var(--bg2));}\n.heat-cell.h2{background:color-mix(in srgb, var(--ok) 42%, var(--bg2));}\n.heat-cell.h3{background:color-mix(in srgb, var(--ok) 68%, var(--bg2));}\n.heat-cell.h4{background:var(--ok);}\n.heat-cell.meal::after{content:''; position:absolute; left:3px; right:3px; bottom:2px; height:2px; border-radius:2px; background:var(--amber);}\n.heat-legend{display:flex; align-items:center; gap:12px; flex-wrap:wrap; margin-top:10px; font-size:12px; color:var(--ink-faint);}\n.heat-legend .heat-cell{width:11px; height:11px; border-radius:2px; cursor:default;}\n.heat-legend-scale{display:flex; align-items:center; gap:3px;}\n.slot-row{display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:7px 0; border-bottom:1px dashed var(--line); font-size:14.2px;}\n.slot-row:last-child{border-bottom:none;}\n.slot-date{font-weight:700; min-width:96px;}\n.pct{margin-left:auto; font-weight:700; padding:2px 8px; border-radius:999px; font-size:13px;}\n.pct-hi{background:color-mix(in srgb, var(--ok) 16%, transparent); color:var(--ok);}\n.pct-mid{background:var(--amber-soft); color:var(--amber);}\n.pct-lo{background:var(--rose-soft); color:var(--rose);}\n#heatDetail{margin-top:12px; font-size:14.2px; line-height:1.7;}\n#copyHint{display:none; margin-top:10px; padding:10px; background:var(--card2); border-radius:8px; font-size:13.6px; color:var(--ink-soft); white-space:pre-wrap;}\n.rooms-controls{display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:10px;}\n.rooms-controls .input{width:auto;}\n.rooms-controls .search{flex:1; min-width:180px;}\n.rooms-summary{font-size:14.2px; color:var(--ink-soft); margin-bottom:12px;}\n.rooms-summary b{color:var(--ok);}\n.room-grid{display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:10px;}\n.room-card{padding:12px 14px 10px; border-radius:12px; border:1px solid transparent; background:var(--card2);\n    cursor:pointer; animation:cardIn .3s ease both;}\n.room-card.expanded{border-color:var(--ok); grid-column:1 / -1;}\n@keyframes cardIn{ from{ opacity:0; transform:translateY(5px); } to{ opacity:1; transform:none; } }\n.room-top{display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:4px;}\n.room-name{font-size:16.5px; font-weight:700;}\n.room-desc{font-size:12px; color:var(--ink-faint); margin-bottom:6px;}\n.pill{font-size:12px; font-weight:800; letter-spacing:.04em; text-transform:uppercase; padding:3px 9px; border-radius:99px; flex-shrink:0;}\n.pill.free{background:color-mix(in srgb, var(--ok) 16%, transparent); color:var(--ok);}\n.pill.busy{background:var(--rose-soft); color:var(--rose);}\n.room-line{font-size:13.6px; color:var(--ink-soft); margin-bottom:8px; line-height:1.55;}\n.room-line b{color:var(--ink); font-weight:600;}\n.room-detail{display:none; margin-top:10px; border-top:1px dashed var(--line); padding-top:10px;}\n.room-card.expanded .room-detail{display:block;}\n.room-book{display:grid; grid-template-columns:150px 1fr; gap:8px; font-size:13.6px; padding:3px 0;}\n.room-book .t{color:var(--ink-faint); white-space:nowrap;}\n.room-book.past{opacity:.45;}\n.room-week{display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:10px; margin-top:12px;}\n.room-week-day{font-size:12.4px; color:var(--ink-soft); margin-bottom:3px;}\n.legend-dot{display:inline-block; width:9px; height:9px; border-radius:2px; vertical-align:-1px; margin:0 3px 0 8px;}\n.course-list{display:grid; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)); gap:10px;}\n.course-card{padding:12px 14px; border-radius:12px; border:1px solid transparent; background:var(--card2); cursor:pointer; animation:cardIn .3s ease both; min-width:0;}\n.course-card.expanded{border-color:var(--ok); grid-column:1 / -1; cursor:default;}\n.course-top{display:flex; align-items:baseline; gap:8px; justify-content:space-between;}\n.course-code{font-weight:800; font-size:16.5px;}\n.course-title{font-size:14.2px; color:var(--ink-soft); margin:2px 0 4px;}\n.course-meta{font-size:12.4px; color:var(--ink-faint); margin-bottom:6px;}\n.course-next{font-size:13.6px; color:var(--ink-soft);}\n.course-next b{color:var(--ok); font-weight:700;}\n.course-next.now b{color:var(--rose);}\n.tag-batch{font-size:12px; font-weight:700; padding:2px 7px; border-radius:99px; white-space:nowrap; background:var(--teal-soft); color:var(--teal);}\n.tag-batch.fresher{background:color-mix(in srgb, var(--ok) 14%, transparent); color:var(--ok);}\n.course-pattern{display:flex; flex-wrap:wrap; gap:4px; margin-top:8px;}\n.course-pattern span{font-size:12px; color:var(--ink-faint); border:1px solid transparent; border-radius:6px; padding:1px 6px;}\n.course-detail{margin-top:10px; border-top:1px dashed var(--line); padding-top:10px;}\n.course-day{margin-bottom:8px;}\n.course-day-head{font-size:12.4px; color:var(--gold); font-weight:700; text-transform:uppercase; letter-spacing:.04em; margin-bottom:3px;}\n.course-sess{display:grid; grid-template-columns:150px 1fr; gap:8px; font-size:13.6px; padding:2px 0;}\n.course-sess .t{color:var(--ink-faint); white-space:nowrap;}\n.course-actions{display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;}\ndetails.lb summary{cursor:pointer; font-size:13.6px; color:var(--ink-soft);}\n.lb-row{display:flex; align-items:center; gap:8px; padding:4px 0;}\n.lb-name{width:110px; flex-shrink:0; font-size:13px; color:var(--ink-soft);}\n.lb-track{flex:1; height:7px; background:var(--bg2); border-radius:4px; overflow:hidden;}\n.lb-bar{display:block; height:100%; background:var(--rose);}\n.lb-hrs{width:42px; text-align:right; font-size:13px; color:var(--ink-faint);}\n.nobody .view{display:none;}\n\n/* The day as blocks, and choosing whose day (build/dayblocks.js, build/picker.js): the same on /spectate, on /br and inside the home page. */\n.bk-week{ display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:6px; margin:0 0 18px; }\n.bk-week button{ font:inherit; position:relative; border:0; border-radius:0; box-shadow:none; cursor:pointer; min-height:60px; padding:5px 4px 8px; display:flex; flex-direction:column; align-items:center; gap:1px; color:var(--ink); --n:4px; clip-path:var(--notch, none); background:linear-gradient(#fff3 3px, #0000 0), linear-gradient(#0000 calc(100% - 4px), #0002 0), var(--well, var(--card2)); transition:transform .1s; }\n.bk-week button:active, button.bk:active, .wb-block:active, .bk-do:active{ transform:translateY(3px); }\n.bk-week small{ font-weight:600; font-size:12px; line-height:1.2; color:var(--ink-soft); } .bk-week b{ font:400 23px/.95 var(--pix, inherit); }\n.bk-week span{ display:flex; flex-wrap:wrap; justify-content:center; align-content:flex-start; gap:2px; width:34px; max-width:100%; margin-top:4px; } .bk-week i{ width:7px; height:6px; background:var(--c); }\n.bk-week .today[aria-pressed=\"false\"] b{ color:var(--rose); } .bk-week [aria-pressed=\"true\"]{ background:linear-gradient(#fff6 3px, #0000 0), linear-gradient(#0000 calc(100% - 4px), #0003 0), #ffd21f; } .bk-week [aria-pressed=\"true\"] *{ color:#1c1b3a; }\n.bk-week button:not([aria-pressed=\"true\"]):hover{ background:var(--tip, var(--line)); } .bk-week button:not([aria-pressed=\"true\"]):hover *{ color:var(--tip-ink, var(--ink)); }\n.bk-week .changed::after{ content:''; position:absolute; right:7px; top:7px; width:7px; height:7px; background:var(--bad, var(--rose)); }\n\n.bk-slot{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:0 10px; margin-bottom:9px; } .bk-slot > :not(time):not(.bk-lane):not(.bk-gap){ grid-column:2; }\n.bk-slot time{ padding-top:8px; font-size:12px; line-height:1.3; color:var(--ink-soft); } .bk-slot time b{ display:block; font:400 24px/1 var(--pix, inherit); color:var(--ink); } .bk-slot time small{ font-size:12px; }\n.bk-lane{ display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap:8px; }\n.bk{ --face:color-mix(in srgb, var(--c) 68%, #1c1b3a); font:500 13.5px/1.35 inherit; font-family:inherit; font-size:13.5px; text-align:left; border:0; border-radius:0; box-shadow:none; color:#fff; padding:10px 14px 15px; --n:5px; clip-path:var(--notch, none); display:flex; flex-wrap:wrap; align-items:center; align-content:center; gap:5px 18px; min-width:0; min-height:66px; background:linear-gradient(#fff5 4px, #0000 0), linear-gradient(90deg, #fff2 4px, #0000 0), linear-gradient(#0000 calc(100% - 6px), #0005 0), var(--face); transition:transform .1s, filter .15s, opacity .2s; }\n@supports (color:oklch(from red l c h)){ .bk{ --face:oklch(from var(--c) min(l, .56) c h); } }\nbutton.bk{ cursor:pointer; } button.bk:hover{ filter:brightness(1.1); }\n.bk-main{ flex:1 1 230px; min-width:0; display:flex; flex-direction:column; align-items:flex-start; gap:1px; } .bk-extra{ flex:1 1 100%; display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; } .bk-extra .seat-list{ flex:1 1 100%; }\n.bk-what{ font:400 24px/1.05 var(--pix, inherit); overflow-wrap:anywhere; } .bk small{ font-size:13px; } .bk-code{ opacity:.9; }\n.bk-who{ background:#0005; font-weight:700; font-size:12.5px; padding:2px 8px 3px; margin:0 0 3px -2px; }\n.bk-at{ display:flex; flex-wrap:wrap; align-items:center; gap:4px 9px; } .bk-room{ background:#fff; color:#1c1b3a; font-weight:700; padding:2px 8px 3px; --n:3px; clip-path:var(--notch, none); } .bk-room[data-room]{ cursor:pointer; } .bk-room[data-room]:hover{ background:#ffd21f; } .nw{ white-space:nowrap; }\n.bk em{ font:400 17px/1 var(--pix, inherit); font-style:normal; background:#ffd21f; color:#1c1b3a; padding:3px 7px 5px; }\n.bk.past{ --face:color-mix(in srgb, color-mix(in srgb, var(--c) 45%, #7d7a96) 72%, #1c1b3a); } .bk.on{ box-shadow:inset 0 0 0 4px #ffd21f; }\n.bk.gone{ flex-direction:column; flex-wrap:nowrap; align-items:flex-start;  --face:var(--bg2); background:repeating-linear-gradient(135deg, #0000 0 9px, #8884 9px 12px), var(--bg2); color:var(--ink); padding-bottom:12px; } .bk.gone .bk-what{ text-decoration:line-through; text-decoration-thickness:2px; opacity:.8; }\n.bk-tag{ background:#ffd21f; color:#1c1b3a; font-weight:700; font-size:12.5px; padding:2px 8px 3px; } .bk-note{ font-size:13px; }\n.bk-gap{ grid-column:1 / -1; margin-left:72px; display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; min-height:34px; color:var(--ok); font-size:13.5px; font-weight:600; } .bk-gap::after{ content:''; flex:1; min-width:20px; height:4px; background:repeating-linear-gradient(90deg, currentColor 0 8px, #0000 0 14px); opacity:.45; }\n.bk-do{ font:400 17px/1 var(--pix, inherit); border:0; border-radius:0; box-shadow:none; cursor:pointer; background:var(--go, #23803a); color:#fff; padding:7px 11px 10px; --n:4px; clip-path:var(--notch, none); } .bk-do:hover{ filter:brightness(1.12); }\n.bk-rest{ font-size:12.5px; color:var(--ink-soft); margin-top:5px; }\n.bk-none{ padding:26px 18px; text-align:center; background:var(--card2); --n:6px; clip-path:var(--notch, none); } .bk-none b{ display:block; font:400 27px/1.1 var(--pix, inherit); } .bk-none p{ margin:6px 0 0; color:var(--ink-soft); font-size:14px; } .bk-none .btn{ margin-top:14px; }\n.bk-says{ margin:0 0 12px; font-size:14px; color:var(--ink-soft); }\n.bk-icon{ width:24px; height:24px; flex:none; }\n\n.bk-fresh .bk-slot, .bk-fresh .bk-none, .best.bk-fresh > button{ animation:bk-land .36s cubic-bezier(.3,1.5,.5,1) backwards; animation-delay:calc(var(--i, 0) * 34ms); } @keyframes bk-land{ from{ opacity:0; transform:translateY(-20px); } }\n.bk-pop{ animation:bk-pop .5s cubic-bezier(.3,1.7,.5,1); } @keyframes bk-pop{ 0%{ transform:scale(.92); filter:brightness(1.7); } 60%{ filter:brightness(1.25); } }\n@container (max-width:600px){ .bk-slot{ grid-template-columns:50px minmax(0,1fr); gap:0 8px; } .bk-slot time b{ font-size:21px; } .bk-gap{ margin-left:58px; } .bk-week{ gap:4px; } .bk-what{ font-size:22px; } }\n\n/* whose day */\n.wb{ margin-bottom:18px; } .wb-bar{ display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; }\n.wb-ask{ font:400 29px/1.1 var(--pix, inherit); margin:0; flex:1 1 200px; }\n.pk-summary{ flex:0 1 auto; min-width:0; display:flex; flex-wrap:wrap; align-items:baseline; gap:2px 10px; margin-right:auto; font-size:14px; color:var(--ink-soft); } .wb-name{ font:400 29px/1.08 var(--pix, inherit); color:var(--ink); overflow-wrap:anywhere; }\n.wb-pills{ display:flex; flex-wrap:wrap; gap:6px; margin-right:auto; } .wb-pill{ font:400 20px/1 var(--pix, inherit); border:0; border-radius:0; box-shadow:none; cursor:pointer; background:#ffd21f; color:#1c1b3a; padding:7px 10px 10px 12px; --n:4px; clip-path:var(--notch, none); animation:bk-pop .35s; } .wb-pill span{ margin-left:8px; opacity:.65; } .wb-pill:hover span{ opacity:1; }\n.wb-open{ padding-top:14px; } .wb-how{ display:flex; flex-wrap:wrap; gap:5px; margin-bottom:12px; } .wb-find{ width:100%; margin-bottom:14px; }\n.wb-grid{ display:grid; grid-template-columns:repeat(auto-fill, minmax(112px, 1fr)); gap:9px; }\n.wb-block{ font:inherit; text-align:left; border:0; border-radius:0; box-shadow:none; cursor:pointer; color:var(--tk, #1c1b3a); padding:10px 13px 15px; min-height:78px; --n:5px; clip-path:var(--notch, none); background:linear-gradient(#fff6 4px, #0000 0), linear-gradient(#0000 calc(100% - 6px), #0003 0), var(--c); transition:transform .1s, filter .15s; animation:bk-land .34s cubic-bezier(.3,1.5,.5,1) backwards; animation-delay:calc(var(--i) * 22ms); }\n.wb-still .wb-block, .wb-still .wb-pill{ animation:none; } .wb-block:hover{ filter:brightness(1.08); } .wb-block b{ display:block; font:400 29px/1 var(--pix, inherit); } .wb-block small{ display:block; font-size:12.5px; line-height:1.25; font-weight:600; margin-top:3px; } .wb-block.wide{ grid-column:span 2; }\n.wb-block.on{ box-shadow:inset 0 0 0 5px var(--ink); } .wb-block.part{ box-shadow:inset 0 -9px 0 -2px var(--ink); }\n.wb-more{ margin-top:16px; } .wb-more > summary{ cursor:pointer; font:400 21px/1.2 var(--pix, inherit); list-style:none; width:max-content; max-width:100%; padding:5px 0; } .wb-more > summary::-webkit-details-marker{ display:none; } .wb-more > summary::before{ content:'+'; display:inline-block; width:18px; } .wb-more[open] > summary::before{ content:'\\2212'; }\n.wb-set{ margin:10px 0 14px; } .wb-set > b{ display:block; font-size:13.5px; margin-bottom:6px; } .wb-set > b span{ font-weight:500; color:var(--ink-soft); }\n@container (max-width:600px){ .wb-grid{ grid-template-columns:repeat(3, minmax(0,1fr)); gap:7px; } .wb-block{ padding:9px 10px 13px; min-height:74px; } .wb-block b{ font-size:26px; } .wb-block small{ font-size:12px; } }\n.deck-head{ display:flex; align-items:center; justify-content:space-between; gap:12px; margin:26px 0 10px; } .deck-head:first-child{ margin-top:0; } .deck-head h2{ margin:0 !important; flex:1; } .deck-turn{ display:flex; gap:7px; flex:none; }\n.deck-turn button{ width:34px; height:34px; border:0; padding:0; background:var(--well, var(--bg2)); color:var(--ink); font-size:19px; cursor:pointer; --n:3px; clip-path:var(--notch); } .deck-turn button[hidden]{ display:none; } .deck-turn button:disabled{ opacity:.35; cursor:default; } .deck-turn button:not(:disabled):hover{ background:#ffd21f; color:var(--deep); }\n.deck-head.still:not(:has(h2)){ display:none; } .deck{ position:relative; transition:height .22s cubic-bezier(.3,.9,.4,1); display:grid; grid-auto-flow:column; grid-auto-columns:min(100% - 30px, 318px); gap:12px; align-items:start; overflow-x:auto; overflow-y:hidden; scroll-snap-type:x mandatory; scrollbar-width:none; overscroll-behavior-x:contain; } .deck::-webkit-scrollbar{ display:none; } .deck:focus-visible{ outline:3px solid var(--focus); outline-offset:-3px; }\n.deck > *{ scroll-snap-align:start; min-width:0; } .deck.small{ grid-auto-columns:min(46%, 176px); }\n.deck-tabs{ display:flex; gap:7px; margin-bottom:16px; overflow-x:auto; scrollbar-width:none; } .deck-tabs::-webkit-scrollbar{ display:none; } .deck-tabs > *{ flex:none; }\n.deck-card{ background:var(--card2); --n:5px; clip-path:var(--notch); padding:14px 16px 16px; } .deck-card > h3{ margin:0 0 8px; font:400 25px/1.1 var(--pix); display:flex; align-items:baseline; justify-content:space-between; gap:10px; } .deck-card > h3 small{ font:600 13px/1.2 Figtree, system-ui, sans-serif; color:var(--ink-soft); flex:none; }\n@media (prefers-reduced-motion:reduce){ .deck{ transition:none; } }\n@container (max-width:760px){ .deck-head:not(:has(h2)){ display:none; } }\n@container (min-width:761px){ .deck:not(.small){ grid-auto-columns:calc(50% - 6px); } }\n/* rooms: rows inside their building's card */\n.deck-card > .room-card{ background:none !important; padding:10px 0 11px; margin:0; animation:none; } .deck-card > .room-card + .room-card{ border-top:2px solid var(--line, var(--rail)) !important; } .deck-card > .room-card:last-child{ padding-bottom:0; }\n.deck-card .room-name{ font-size:15px; } .deck-card .room-name small{ font-size:12.5px; font-weight:500; color:var(--ink-soft); margin-left:4px; } .deck-card .room-line{ font-size:13px; margin:0 0 6px; }\n#roomGrid{ display:block; } #roomGrid .deck-head{ margin:0 0 8px; }\n.deck + p{ margin-top:12px !important; } .deck + .set, .deck + .acts{ margin-top:14px; }\n@container (min-width:900px){ #roomGrid .deck.deck.deck{ grid-auto-columns:calc((100% - 24px) / 3); } }\n/* a building's card: its colour and its picture on top */\n.deck-card.block{ padding:0 0 14px; } .deck-card.block > header{ position:relative; background:var(--b); color:#fff; padding:13px 16px 15px; min-height:96px; overflow:hidden; display:flex; flex-direction:column; justify-content:flex-end; align-items:flex-start; gap:7px; } .block > header::after{ content:''; position:absolute; inset:0; box-shadow:inset 0 4px #ffffff55, inset 0 -5px #00000044; pointer-events:none; }\n.block > header i{ position:absolute; inset:4px 0 5px 34%; background-size:cover; background-position:center; -webkit-mask-image:linear-gradient(90deg, #0000, #000 62%); mask-image:linear-gradient(90deg, #0000, #000 62%); } .block > header h3{ position:relative; margin:0; font:400 27px/1 var(--pix); max-width:62%; text-shadow:0 2px #0004; } .block > header b{ position:relative; background:#ffd21f; color:#1c1b3a; font:400 18px/1 var(--pix); padding:3px 8px 5px; }\n.deck-card.block > .room-card{ margin:0 16px; } #roomGrid .deck-tabs .chip{ background:var(--b); color:#fff; } #roomGrid .deck-tabs .chip:hover{ filter:brightness(1.12); }\n#roomGrid .pill{ font:400 17px/1 var(--pix); padding:3px 8px 5px; text-transform:capitalize; color:#fff; } #roomGrid .pill.free{ background:#2f9a44; } #roomGrid .pill.busy{ background:#c02414; } #roomGrid .room-name{ font:400 21px/1.1 var(--pix); }\n#roomGrid .tl{ background:#58b25c; } #roomGrid .tl-block{ background:#d1604c; opacity:1; } #roomGrid .tl-block.other{ background:#dc8a78; } #roomGrid .tl-now{ background:#1c1b3a; }\n#roomGrid .room-name small{ font:500 12.5px/1 Figtree, system-ui, sans-serif; }\n\n.time-ask{ display:flex; flex-wrap:wrap; gap:12px 28px; margin:4px 0 0; } .time-ask > div > span{ display:block; font-size:13.5px; font-weight:700; margin-bottom:6px; } .time-ask .seg{ display:flex; flex-wrap:wrap; }\n.time-h{ font:400 25px/1.15 var(--pix, inherit); margin:26px 0 10px; }\n.best{ display:grid; grid-template-columns:repeat(auto-fill, minmax(196px, 1fr)); gap:9px; margin-bottom:12px; } .best > button{ --c:#23803a; font:inherit; text-align:left; border:0; border-radius:0; box-shadow:none; cursor:pointer; color:#fff; padding:11px 14px 16px; --n:5px; clip-path:var(--notch, none); background:linear-gradient(#fff4 4px, #0000 0), linear-gradient(#0000 calc(100% - 6px), #0004 0), var(--c); transition:transform .1s, filter .15s; } .best > .mid{ --c:#8a5a08; } .best > .lo{ --c:#b03427; } .best > button:hover{ filter:brightness(1.12); } .best > button:active{ transform:translateY(3px); } .best b{ display:block; font:400 22px/1.15 var(--pix, inherit); } .best small{ display:block; font-size:13px; line-height:1.35; }\n.heat-row{ width:100%; min-width:470px; gap:6px; margin-bottom:4px; } .heat-row-label{ width:84px; font-size:13px; } .heat-row-cells{ flex:1; display:grid; grid-template-columns:repeat(auto-fit, minmax(20px, 1fr)); gap:4px; } .heat-row .heat-cell, .heat-axis-cell{ width:auto; } .heat-row .heat-cell{ height:24px; } .heat-cell.sel{ box-shadow:inset 0 0 0 3px #ffd21f; } .heat-axis-cell, .heat-legend{ font-size:12.5px; } #heatDetail{ font-size:14px; margin:0 0 12px; } #heatDetail:empty{ display:none; }\n.contacts{ font-size:13px; color:var(--ink-soft); margin:16px 0 0; } .day-more{ display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; }\n/* Spectate and BR Tools inside the block home page: their own markup and rules, in its colours and shapes. */\n:host{ display:block; container-type:inline-size; color-scheme:var(--scheme); color:var(--ink); font:500 14px/1.45 Figtree, system-ui, sans-serif;\n  --s-MA:var(--t-MA); --s-CY:var(--t-CY); --s-PH:var(--t-PH); --s-CS:var(--t-CS); --s-AI:var(--t-AI); --s-AI111:var(--t-AI111); --s-HS110:var(--t-HS110); --s-HS111:var(--t-HS111); --s-HS112:var(--t-HS112); --s-HS113:var(--t-HS113); --s-IK:var(--t-IK); --s-NO:var(--t-NO); --s-TL:var(--t-TL); --s-WP:var(--t-WP); --s-NCC:var(--t-NCC); --s-f0:var(--t-f0); --s-f1:var(--t-f1); --s-f2:var(--t-f2); --s-f3:var(--t-f3); --s-f4:var(--t-f4); --s-f5:var(--t-f5); --s-f6:var(--t-f6); --s-f7:var(--t-f7); --s-f8:var(--t-f8); }\n:host(.loading)::before{ content:'Opening BR Tools\\2026'; } :host(.loading) > *{ display:none; }\nbutton, input, select, textarea{ font-family:inherit; } :focus{ outline:none; } :focus-visible{ outline:3px solid var(--focus); outline-offset:-3px; }\n.topbar-inner{ max-width:none; margin:0 0 14px; justify-content:flex-start; gap:8px; } a.btn{ text-decoration:none; display:inline-block; } .wrap{ max-width:none; padding:0; }\n.tabs{ background:none; border-radius:0; padding:0; gap:6px; flex-wrap:wrap; }\n.tab, .seg button, .chip, .btn, .icon-btn{ border:0; border-radius:0; box-shadow:none !important; clip-path:var(--notch); }\n.tab{ font:400 20px/1 var(--pix); padding:9px 14px 11px; background:var(--bg2); color:var(--ink); } .tab:hover{ background:var(--tip); color:var(--tip-ink); } .tab.active{ background:var(--on); color:var(--on-ink); }\n.btn{ font:400 18px/1 var(--pix); padding:9px 13px 12px; background:var(--btn); color:#fff; } .btn-sm{ font-size:17px; padding:7px 11px 10px; } .btn-primary{ background:var(--go); } .btn-danger{ background:var(--bad); color:#fff; } .btn:hover{ filter:brightness(1.12); }\n.icon-btn{ width:34px; height:34px; background:var(--bg2); color:var(--ink); font-size:17px; } .icon-btn:hover{ background:#ffd21f; color:var(--deep); } .icon-btn.danger:hover{ background:var(--bad); color:#fff; }\n.panel{ background:none; border:0; border-radius:0; box-shadow:none; padding:0; margin-bottom:26px; } .gate{ margin:10px 0; }\n.panel-head, .view-title b{ font:400 25px/1.15 var(--pix); } .panel-head::before{ content:none; } .panel-head::first-letter{ text-transform:uppercase; } .view-title{ border:0; padding:0; } .view-title.standalone{ background:none; padding:0; } .view-icon{ display:none; } .view-title span{ font-size:13px; }\n.seg{ border-radius:0; gap:4px; overflow:visible; } .seg button{ font-size:13px; padding:9px 12px; } .seg button + button{ border:0; }\n.chip{ background:var(--bg2); color:var(--ink); padding:7px 11px; } .chip:hover{ background:var(--tip); color:var(--tip-ink); } .chip.part{ background:var(--b1); } .chip.ghost{ background:none; }\n.seg button.on, .chip.on{ background:var(--go); color:#fff; } .chip.on .n, .chip.on .sub{ color:#e4f4e2; }\n.input, .seat-search, .pq-search, .pq-expr{ background:var(--bg2); border:0; border-radius:0; box-shadow:none; font-size:16px; min-height:42px; } .input:focus{ box-shadow:inset 0 0 0 3px var(--focus); }\n.pq-expr .pq-inline{ font-size:16px; min-height:0; } .pq-tok{ border-radius:0; } \n.room-card, .course-card, .day-note, #copyHint, .mp-pop, .seat-rows{ border:0 !important; border-radius:0; } .room-card, .course-card{ background:var(--card2); } .room-card:hover, .course-card:not(.expanded):hover{ background:var(--card2h); } .mp-pop{ box-shadow:none; }\n.course-pattern span{ background:var(--bg2); border-radius:0; } .pill, .tag-batch, .row-badge, .same-badge, .pct, .me-badge{ border-radius:0; letter-spacing:0; text-transform:none; }\n.tl, .tl.mini, .lb-track, .heat-cell{ border-radius:0; } .tl{ height:11px; border:0; } .tl-now{ width:3px; } .heat-cell{ border-color:#0000; } .mp-cell, .mp-nav, .mp-today-btn{ box-shadow:none; border-radius:0; } .mp-cell{ background:var(--bg2); } .mp-nav, .mp-today-btn{ background:var(--bg2); } .mp-sel{ background:var(--btn); color:#fff; } .mp-pop{ max-width:360px; }\n.heat-scroll-wrap{ margin:0; padding:0; } .course-day-head{ text-transform:none; letter-spacing:0; font-size:13px; }\n.google-btn{ background:#1c1b3a; color:#fff; border-radius:0; clip-path:var(--notch); font-size:15px; padding:14px; } .google-btn svg{ background:#fff; padding:2px; width:22px; height:22px; }\n.toast{ position:sticky; bottom:0; left:auto; transform:none; border-radius:0; background:#1c1b3a; color:#fff; width:max-content; margin:0 auto; } @keyframes toastIn{ from{ opacity:0; } to{ opacity:1; } }\n.panel-sub{ font-size:13px; max-width:68ch; }\n@container (max-width:600px){ .room-grid, .course-list{ grid-template-columns:minmax(0, 1fr); } .room-book, .course-sess{ grid-template-columns:118px 1fr; } }\n@media (prefers-reduced-motion:reduce){ *, *::before, *::after{ animation:none !important; transition:none !important; } }\n/* Free rooms has a tile of its own on the home page, so its tab stays out of sight there. */\n.tab[data-tab=\"rooms\"], .tabs[data-at=\"rooms\"]{ display:none; }\n.daynav{ flex-wrap:wrap; } .daynav-date{ font:400 25px/1.1 var(--pix); }\n.daynav-date .mp-caret{ font:20px/1 system-ui, sans-serif; color:var(--ink); }\n.topbar-inner:has(> .tabs[data-at=\"rooms\"]), .topbar-inner:has(> .tabs[data-at=\"time\"]){ display:none; }\n", "br": "*{box-sizing:border-box; -webkit-tap-highlight-color:transparent;}\n[hidden]{display:none !important;}\nbutton,input,select,textarea{font-family:inherit;}\n.topbar{position:sticky; top:0; z-index:30; background:var(--bg2);\n    border-bottom:1px solid var(--line); padding:12px 16px 10px;}\n.topbar-inner{max-width:1100px; margin:0 auto; display:flex; align-items:center; gap:12px; flex-wrap:wrap;}\n.home-btn{display:inline-flex; align-items:center; gap:5px; height:30px; padding:0 11px; border-radius:99px;\n    border:1px solid transparent; background:var(--card2); color:var(--ink-soft); text-decoration:none;\n    font-size:14.2px; font-weight:700; white-space:nowrap;}\n.home-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.prompt{font-weight:700; font-size:16.5px; color:var(--ink); white-space:nowrap;}\n.prompt::before{content:'$ '; color:var(--gold);}\n.prompt .ok{color:var(--ok);}\n.topbar-spacer{flex:1;}\n.theme-switch{display:flex; align-items:center; gap:5px;}\n.theme-ab{margin-left:3px; height:20px; min-width:22px; border-radius:6px; border:1px solid transparent;\n    background:var(--card2); color:var(--ink-soft); font-size:12.4px; font-weight:700; cursor:pointer;}\n.tabs{display:flex; gap:4px; background:var(--card2); border:1px solid transparent; border-radius:99px; padding:3px;}\n.tab{border:none; background:none; color:var(--ink-soft); font-size:14.2px; font-weight:600;\n    padding:6px 13px; border-radius:99px; cursor:pointer; white-space:nowrap;}\n.tab.active{background:var(--gold); color:var(--bg);}\n.wrap{max-width:1100px; margin:0 auto; padding:16px 16px 60px;}\n.panel{background:var(--card); border:1px solid transparent; border-radius:14px;\n    padding:16px; margin-bottom:14px;\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7);}\n.panel-head{font-weight:700; font-size:14.8px; color:var(--ink); margin-bottom:4px;}\n.panel-head::before{content:'$ '; color:var(--gold);}\n.panel-sub{color:var(--ink-faint); font-size:13.6px; margin-bottom:12px;}\n.eyebrow{font-size:12.4px; letter-spacing:.08em; text-transform:uppercase; color:var(--gold); margin-bottom:4px;}\n.empty-hint{color:var(--ink-faint); font-size:13.6px; padding:6px 0;}\n.muted{color:var(--ink-faint);}\n.chips{display:flex; flex-wrap:wrap; gap:6px;}\n.chip{display:inline-flex; align-items:center; gap:6px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); font-size:13.6px; font-weight:600; padding:5px 10px; border-radius:99px; cursor:pointer;\n    transition:border-color .15s, background .15s;}\n.chip:hover{border-color:var(--ink-faint);}\n.chip .n{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip .sub{color:var(--ink-faint); font-weight:500; font-size:12px;}\n.chip.on{border-color:transparent; background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.chip.on .n,.chip.on .sub{color:color-mix(in srgb, #fff 72%, var(--ok));}\n.chip.part{border-color:color-mix(in srgb, var(--ok) 45%, var(--line)); border-style:dashed; color:var(--ink);}\n.chip.ghost{background:none;}\n.seg{display:inline-flex; border:1px solid transparent; border-radius:9px; overflow:hidden;}\n.seg button{border:none; background:var(--card2); color:var(--ink-soft); font-size:13px; font-weight:700; padding:6px 10px; cursor:pointer;}\n.seg button + button{border-left:1px solid var(--line);}\n.seg button.on{background:color-mix(in srgb, var(--ok) 30%, var(--bg2)); color:#fff;}\n.btn{border-radius:9px; padding:8px 13px; font-size:14.2px; font-weight:700; cursor:pointer;\n    border:1px solid transparent; background:var(--card2); color:var(--ink);}\n.btn:hover{border-color:var(--ink-faint);}\n.btn:disabled{opacity:.4; cursor:not-allowed;}\n.btn-primary{background:color-mix(in srgb, var(--ok) 62%, #000); color:#fff; border-color:transparent;}\n.btn-primary:hover{filter:brightness(1.08); border-color:transparent;}\n.btn-danger{background:var(--rose-soft); color:var(--rose); border-color:transparent;}\n.btn-sm{padding:5px 9px; font-size:13px; border-radius:7px;}\n.icon-btn{width:26px; height:26px; border-radius:7px; border:1px solid transparent; background:var(--card2);\n    color:var(--ink-soft); cursor:pointer; font-size:14.2px; line-height:1; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;}\n.icon-btn:hover{color:var(--ink); border-color:var(--ink-faint);}\n.icon-btn.danger:hover{color:var(--rose); border-color:var(--rose);}\n.input{background:var(--card2); border:1px solid transparent; color:var(--ink); border-radius:9px;\n    padding:8px 10px; font-size:14.8px; width:100%;}\n.input:focus{outline:none; border-color:var(--ok);}\n.daynav{display:flex; align-items:center; gap:8px; margin-bottom:12px;}\n.daynav-date{font-weight:700; font-size:15.9px; flex:1; text-align:center;}\n.daynav-date .muted{font-weight:500; font-size:13px;}\n.day-in-next{animation:day-in-next .16s cubic-bezier(.2,.7,.3,1);}\n.day-in-prev{animation:day-in-prev .16s cubic-bezier(.2,.7,.3,1);}\n@keyframes day-in-next{ from{ opacity:0; transform:translateX(14px); } to{ opacity:1; transform:none; } }\n@keyframes day-in-prev{ from{ opacity:0; transform:translateX(-14px); } to{ opacity:1; transform:none; } }\n@media (prefers-reduced-motion: reduce){.day-in-next,.day-in-prev,.mp-pop{animation:none;}}\n.together{background:color-mix(in srgb, var(--ok) 9%, var(--card2)); border:1px solid color-mix(in srgb, var(--ok) 25%, var(--line));\n    border-radius:10px; padding:9px 12px; font-size:13.6px; margin-bottom:12px; line-height:1.6;}\n.together b{color:var(--ok);}\n.day-note{background:var(--amber-soft); color:var(--amber); border-radius:8px; padding:7px 11px; font-size:13.6px; margin-bottom:10px;}\n.slot{display:grid; grid-template-columns:72px 1fr; gap:10px; padding:9px 0; border-top:1px dashed var(--line);}\n.slot:first-of-type{border-top:none;}\n.slot-time{font-weight:700; font-size:13.6px; color:var(--gold); padding-top:2px;}\n.slot-rows{display:flex; flex-direction:column; gap:6px; min-width:0;}\n.row{display:flex; align-items:flex-start; gap:8px;}\n.row-main{flex:1; min-width:0; line-height:1.55;}\n.row-who{font-weight:700; color:var(--ink); margin-right:6px;}\n.row-who.all{color:var(--ink-faint); font-weight:600;}\n.row-what{font-weight:600;}\n.row-code{font-size:12px; color:var(--ink-faint); margin-left:4px;}\n.row-where{color:var(--ink-soft); margin-left:6px; white-space:normal; overflow-wrap:break-word;}\n.row-where .nw{white-space:nowrap;}\n.row-where.link{cursor:pointer; text-decoration:underline dotted; text-underline-offset:3px;}\n.row-till{color:var(--ink-faint); font-size:13px; margin-left:6px; white-space:nowrap;}\n.row-moved{display:block; font-size:12px; color:var(--amber);}\n.seat-list{margin-top:6px; font-size:13.6px;}\n.seat-list > summary{cursor:pointer; color:var(--ink-soft); font-weight:700; list-style:none;}\n.seat-list > summary::-webkit-details-marker{display:none;}\n.seat-list > summary::before{content:'\\25B8  ';}\n.seat-list[open] > summary::before{content:'\\25BE  ';}\n.seat-search{display:block; width:100%; box-sizing:border-box; margin:6px 0; padding:7px 10px; font:inherit; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.06)); border:none; border-radius:8px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.seat-rooms{display:flex; flex-wrap:wrap; gap:5px; margin:6px 0 2px;}\n.seat-chip{font:inherit; font-size:12.4px; font-weight:700; color:var(--ink); background:var(--card2, rgba(255,255,255,.08)); border:none; border-radius:999px; padding:3px 9px; cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,.3);}\n.seat-chip i{font-style:normal; color:var(--ink-faint); margin-left:3px;}\n.seat-rows{max-height:240px; overflow-y:auto; overflow-x:hidden; border-radius:8px;}\n.seat-row{display:flex; gap:10px; align-items:baseline; padding:3px 6px;}\n.seat-row:nth-child(odd){background:rgba(255,255,255,.04);}\n.seat-who{flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;}\n.seat-entry{color:var(--ink-faint); font-size:12.4px;}\n.seat-room{color:var(--ink-soft); font-size:12.4px; white-space:nowrap;}\n.seat-no{min-width:44px; text-align:right;}\n.seat-none{padding:6px; color:var(--ink-faint);}\n.row-badge{display:inline-block; font-size:12px; font-weight:700; padding:1px 6px; border-radius:99px; margin-left:6px; vertical-align:1px;}\n.row-badge.live{background:var(--violet-soft); color:var(--violet);}\n.row-badge.override{background:var(--teal-soft); color:var(--teal);}\n.row-badge.removed{background:var(--rose-soft); color:var(--rose);}\n.row.removed .row-what,.row.removed .row-who{text-decoration:line-through; opacity:.6;}\n.free-line{font-size:13px; color:var(--ok);}\n.free-line span{color:var(--ink-faint);}\n.tl{position:relative; height:9px; border-radius:5px; background:color-mix(in srgb, var(--ok) 22%, var(--bg2)); border:1px solid transparent; overflow:hidden;}\n.tl.mini{height:6px; border-radius:4px;}\n.tl-block{position:absolute; top:0; bottom:0; background:var(--rose); opacity:.85;}\n.tl-block.other{background:color-mix(in srgb, var(--rose) 60%, var(--bg2));}\n.tl-now{position:absolute; top:-2px; bottom:-2px; width:2px; background:var(--ink); z-index:2;}\n.tl-ticks{display:flex; justify-content:space-between; font-size:12px; color:var(--ink-faint); margin:3px 0 0;}\n.toast{position:fixed; bottom:18px; left:50%; transform:translateX(-50%); z-index:60;\n    background:var(--card2); color:var(--ink); border:1px solid transparent; box-shadow:0 10px 30px rgba(0,0,0,.4);\n    font-size:14.2px; font-weight:600; padding:9px 10px 9px 16px; border-radius:99px; display:none; align-items:center; gap:10px;\n    max-width:calc(100vw - 32px);}\n.toast.show{display:flex; animation:toastIn .2s ease;}\n@keyframes toastIn{ from{opacity:0; transform:translate(-50%,8px);} to{opacity:1; transform:translate(-50%,0);} }\n@container (max-width:600px){.slot{grid-template-columns:58px 1fr; gap:8px;}\n.topbar{padding:10px 12px 8px;}\n.wrap{padding:12px 12px 60px;}}\n.tab,.chip,.btn,.icon-btn{box-shadow:0 1px 3px rgba(0,0,0,.32), 0 2px 6px -2px rgba(0,0,0,.28);}\n.tab:hover,.chip:hover,.btn:hover,.icon-btn:hover{box-shadow:0 2px 5px rgba(0,0,0,.36), 0 4px 10px -3px rgba(0,0,0,.32);}\n.tab:active,.chip:active,.btn:active,.icon-btn:active{box-shadow:0 1px 1px rgba(0,0,0,.3); transform:translateY(1px);}\n.pq-expr{display:flex; flex-wrap:wrap; align-items:center; gap:5px; min-height:38px; padding:8px 10px; margin:2px 0 8px; border-radius:10px;\n    background:var(--card2, rgba(255,255,255,.05)); box-shadow:inset 0 1px 3px rgba(0,0,0,.3); font-size:14.2px;}\n.pq-tok{padding:3px 9px; border-radius:99px; background:color-mix(in srgb, var(--ok) 18%, transparent); color:var(--ink); font-weight:700;}\n.pq-sym{font-weight:800; color:var(--ok); font-size:16.5px; padding:0 2px;}\n.pq-expr,.pq-expr button{cursor:text;}\n.pq-expr button{font:inherit; border:none;}\n.pq-expr .pq-sym{background:none;}\n.pq-start{background:none; width:10px; height:22px; padding:0;}\n.pq-caret{display:inline-block; width:2px; height:18px; border-radius:1px; background:var(--ok); vertical-align:middle; animation:pq-blink 1s steps(1) infinite;}\n@keyframes pq-blink{ 50%{ opacity:0; } }\n.pq-ops{display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;}\n.pq-b[disabled]{opacity:.35;}\n.pq-result{font-size:14.2px; color:var(--ink-soft); margin:2px 0 10px; line-height:1.5;}\n.pq-result b{color:var(--ok); font-size:16.5px;}\n.pq-err{color:var(--rose, #f97583);}\n.pq-search{display:block; width:100%; box-sizing:border-box; margin:0 0 8px; padding:8px 11px; font:inherit; font-size:14.2px; color:var(--ink);\n    background:var(--card2, rgba(255,255,255,.05)); border:none; border-radius:9px; box-shadow:inset 0 1px 3px rgba(0,0,0,.3);}\n.pq-sugg{max-height:150px; overflow-y:auto; margin-bottom:10px;}\n.pq-hint{font-size:13.6px; color:var(--ink-faint); line-height:1.5; margin:2px 0 8px;}\n.pq-read{font-size:14.2px; color:var(--ink-soft); line-height:1.6; margin:-2px 0 8px;}\n.pq-read b{color:var(--ink);}\n.pq-title{font-size:14.2px; font-weight:800; color:var(--ink);}\n.pk-adv.on{background:color-mix(in srgb, var(--ok) 22%, transparent); color:var(--ink);}\n.pq-expr .pq-inline{display:inline-block; flex:0 0 auto; width:auto; min-width:2px; max-width:100%; margin:0; padding:2px 1px; background:transparent; border:none; outline:none; box-shadow:none; font:inherit; font-size:14.2px; color:var(--ink); caret-color:var(--ok); field-sizing:content; -webkit-appearance:none; appearance:none; border-radius:0;}\n.pq-expr .pq-inline:focus,.pq-expr .pq-inline:focus-visible{outline:none !important; box-shadow:none !important; border:none !important;}\n.person-note .contributor-name-link{color:var(--violet); font-weight:600;}\n.contributor-name-link{background:none; border:none; padding:0; margin:0; cursor:pointer;\n    color:var(--teal); font-weight:600; font:inherit;\n    text-decoration:underline; text-decoration-style:dotted; text-underline-offset:3px;}\n.contributor-name-link:hover{color:var(--gold);}\n@keyframes dw-sway{ 0%,100%{ transform:rotate(-2.5deg); } 50%{ transform:rotate(2.5deg); } }\n@keyframes dw-flicker{ 0%,100%{ transform:scale(1,1); } 30%{ transform:scale(.93,1.08); } 60%{ transform:scale(1.04,.95); } 80%{ transform:scale(.97,1.05); } }\n@keyframes dw-twinkle{ 0%,100%{ opacity:1; } 50%{ opacity:.35; } }\n@keyframes dwDiyaBurst{\n  0%{ transform:scale(1); }\n  25%{ transform:scale(1.36) translateY(-6px); filter:drop-shadow(0 0 16px var(--dw-warmc)) drop-shadow(0 0 32px #f43f5e); }\n  60%{ transform:scale(1.08) translateY(-2px); filter:drop-shadow(0 0 14px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:none; }\n}\n@keyframes dwFlameFlare{\n  0%{ transform:scale(1); }\n  35%{ transform:scale(2.1) translateY(-6px); filter:brightness(2) drop-shadow(0 0 8px var(--dw-warmc)); }\n  100%{ transform:scale(1) translateY(0); filter:brightness(1); }\n}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.boot-log{position:relative !important;}\n@container (min-width:960px){#searchBtn,.search-toggle{position:relative !important;\n    right:auto !important;\n    left:auto !important;\n    top:auto !important;}}\n@container (max-width:959px){#searchBtn{position:absolute !important;\n    top:24px !important;\n    right:66px !important;\n    left:auto !important;\n    display:flex !important;}}\n.settings,.calpanel{position:fixed !important;}\n@container (min-width:960px){#searchPanel,#groupsPanel{top:12px !important; bottom:auto !important;}}\n.check-box.mess-dot{font-size:0;}\n.check-box.mess-dot::before{content:\"\\273F\"; font-size:14.8px; color:var(--dw-m2); display:inline-block; vertical-align:middle; filter:drop-shadow(0 0 3px rgba(var(--dw-warm), 0.45));}\n#calPanel.open{box-shadow:0 24px 60px rgba(var(--dw-warm), 0.22), 0 10px 30px rgba(0,0,0,0.45) !important;\n  border-color:rgba(var(--dw-warm), 0.28) !important;}\n#calMonthLabel{color:var(--dw-text) !important;\n  text-shadow:0 0 10px rgba(var(--dw-warm), 0.35);}\n.cal-nav{transition:all .18s ease;}\n.cal-nav:hover{background:color-mix(in srgb, var(--dw-m1) 22%, var(--card)) !important;\n  color:var(--dw-m1) !important;\n  transform:translateY(-1px);}\n#groupsPanel .settings-inner{position:relative;}\n#groupsPanel .settings-inner{padding-top:26px;}\n.festive-greet{display:inline-flex;\n  align-items:center;\n  gap:8px;\n  vertical-align:middle;}\n.festive-greet .festive-icon{flex-shrink:0;\n  display:inline-block;\n  vertical-align:middle;\n  filter:drop-shadow(0 2px 6px rgba(var(--dw-warm), .4));}\n.festive-text{display:inline-block;}\n@keyframes dwGreetFlow{ from{ background-position:0% 0; } to{ background-position:150% 0; } }\n.festive-text{white-space:nowrap;}\n@container (min-width:960px){.festive-text .greet-name{display:block;}}\n#dwFxCanvas{position:fixed;\n  top:0;\n  left:0;\n  width:100vw;\n  height:100vh;\n  pointer-events:none;\n  z-index:999999;\n  display:none;}\n@keyframes dw-ladi-breathe{\n  0%, 100%{ opacity:1; }\n  50%{ opacity:.42; }\n}\n@media (prefers-reduced-motion: reduce){.greet-text{animation:none !important;}}\n.mp-anchor{cursor:pointer; border-radius:10px; padding:4px 6px; transition:background .15s;}\n.mp-anchor:hover,.mp-anchor.open{background:color-mix(in srgb, var(--gold) 10%, transparent);}\n.mp-caret{font-size:12px; color:var(--ink-faint); margin-left:2px;}\n.mp-pop{margin:-4px 0 14px; padding:14px; border-radius:14px; background:var(--card2);\n    box-shadow:0 2px 4px rgba(0,0,0,.42), 0 16px 38px -10px rgba(0,0,0,.7); animation:mp-in .14s ease-out;}\n@keyframes mp-in{ from{ opacity:0; transform:translateY(-4px); } to{ opacity:1; transform:none; } }\n.mp-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; font-size:14.8px;}\n.mp-nav,.mp-today-btn{font:inherit; color:var(--ink); background:var(--card); border:none; cursor:pointer;\n    border-radius:9px; padding:5px 11px; box-shadow:0 2px 6px rgba(0,0,0,.45);}\n.mp-grid{display:grid; grid-template-columns:repeat(7, 1fr); gap:6px;}\n.mp-dow{text-align:center; font-size:12px; font-weight:700; color:var(--ink-faint); padding-bottom:2px;}\n.mp-cell{font:inherit; font-size:14.2px; font-weight:600; aspect-ratio:1; display:flex; align-items:center; justify-content:center;\n    border:none; border-radius:10px; color:var(--ink); background:var(--card); cursor:pointer;\n    box-shadow:0 1px 2px rgba(0,0,0,.5), 0 5px 12px -3px rgba(0,0,0,.6); transition:transform .1s, box-shadow .15s, background .15s;}\n.mp-cell:hover{transform:translateY(-1px); box-shadow:0 2px 3px rgba(0,0,0,.5), 0 8px 16px -4px rgba(0,0,0,.7);}\n.mp-cell:active{transform:translateY(0);}\n.mp-blank{background:none; box-shadow:none; cursor:default;}\n.mp-sun{color:var(--ink-soft);}\n.mp-off{color:var(--rose); background:color-mix(in srgb, var(--rose) 10%, var(--card));}\n.mp-out{opacity:.3; cursor:default; box-shadow:none;}\n.mp-today{color:var(--gold); box-shadow:inset 0 0 0 2px color-mix(in srgb, var(--gold) 55%, transparent), 0 5px 12px -3px rgba(0,0,0,.6);}\n.mp-sel{color:var(--bg); background:var(--gold); box-shadow:0 4px 14px -2px color-mix(in srgb, var(--gold) 60%, transparent);}\n.mp-foot{display:flex; align-items:center; justify-content:space-between; margin-top:12px; font-size:12.4px; color:var(--ink-faint);}\n.mp-key{display:inline-block; width:9px; height:9px; border-radius:3px; vertical-align:-1px; margin-right:4px;}\n.mp-key-off{background:color-mix(in srgb, var(--rose) 35%, var(--card));}\n.screen{display:none;}\n.screen.active{display:block; animation:screenIn .25s ease both;}\n@keyframes screenIn{ from{ opacity:0; transform:translateY(6px); } to{ opacity:1; transform:none; } }\n.gate{max-width:440px; margin:40px auto;}\n.google-btn{display:flex; align-items:center; justify-content:center; gap:10px; width:100%;\n    background:#fff; color:#1f1f1f; border:none; border-radius:10px; padding:12px 20px; font-size:15.3px; font-weight:700; cursor:pointer;}\n.google-btn svg{width:18px; height:18px;}\n.err-text{color:var(--rose); font-size:13.6px; margin-top:10px; min-height:1em;}\n.link-btn{background:none; border:none; color:var(--ink-faint); font-size:13px; text-decoration:underline; cursor:pointer; padding:0;}\n.history{display:flex; gap:4px;}\n.toast .btn{padding:4px 10px; font-size:13px;}\n.nobody .br-day{display:none;}\n\n/* The day as blocks, and choosing whose day (build/dayblocks.js, build/picker.js): the same on /spectate, on /br and inside the home page. */\n.bk-week{ display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:6px; margin:0 0 18px; }\n.bk-week button{ font:inherit; position:relative; border:0; border-radius:0; box-shadow:none; cursor:pointer; min-height:60px; padding:5px 4px 8px; display:flex; flex-direction:column; align-items:center; gap:1px; color:var(--ink); --n:4px; clip-path:var(--notch, none); background:linear-gradient(#fff3 3px, #0000 0), linear-gradient(#0000 calc(100% - 4px), #0002 0), var(--well, var(--card2)); transition:transform .1s; }\n.bk-week button:active, button.bk:active, .wb-block:active, .bk-do:active{ transform:translateY(3px); }\n.bk-week small{ font-weight:600; font-size:12px; line-height:1.2; color:var(--ink-soft); } .bk-week b{ font:400 23px/.95 var(--pix, inherit); }\n.bk-week span{ display:flex; flex-wrap:wrap; justify-content:center; align-content:flex-start; gap:2px; width:34px; max-width:100%; margin-top:4px; } .bk-week i{ width:7px; height:6px; background:var(--c); }\n.bk-week .today[aria-pressed=\"false\"] b{ color:var(--rose); } .bk-week [aria-pressed=\"true\"]{ background:linear-gradient(#fff6 3px, #0000 0), linear-gradient(#0000 calc(100% - 4px), #0003 0), #ffd21f; } .bk-week [aria-pressed=\"true\"] *{ color:#1c1b3a; }\n.bk-week button:not([aria-pressed=\"true\"]):hover{ background:var(--tip, var(--line)); } .bk-week button:not([aria-pressed=\"true\"]):hover *{ color:var(--tip-ink, var(--ink)); }\n.bk-week .changed::after{ content:''; position:absolute; right:7px; top:7px; width:7px; height:7px; background:var(--bad, var(--rose)); }\n\n.bk-slot{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:0 10px; margin-bottom:9px; } .bk-slot > :not(time):not(.bk-lane):not(.bk-gap){ grid-column:2; }\n.bk-slot time{ padding-top:8px; font-size:12px; line-height:1.3; color:var(--ink-soft); } .bk-slot time b{ display:block; font:400 24px/1 var(--pix, inherit); color:var(--ink); } .bk-slot time small{ font-size:12px; }\n.bk-lane{ display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap:8px; }\n.bk{ --face:color-mix(in srgb, var(--c) 68%, #1c1b3a); font:500 13.5px/1.35 inherit; font-family:inherit; font-size:13.5px; text-align:left; border:0; border-radius:0; box-shadow:none; color:#fff; padding:10px 14px 15px; --n:5px; clip-path:var(--notch, none); display:flex; flex-wrap:wrap; align-items:center; align-content:center; gap:5px 18px; min-width:0; min-height:66px; background:linear-gradient(#fff5 4px, #0000 0), linear-gradient(90deg, #fff2 4px, #0000 0), linear-gradient(#0000 calc(100% - 6px), #0005 0), var(--face); transition:transform .1s, filter .15s, opacity .2s; }\n@supports (color:oklch(from red l c h)){ .bk{ --face:oklch(from var(--c) min(l, .56) c h); } }\nbutton.bk{ cursor:pointer; } button.bk:hover{ filter:brightness(1.1); }\n.bk-main{ flex:1 1 230px; min-width:0; display:flex; flex-direction:column; align-items:flex-start; gap:1px; } .bk-extra{ flex:1 1 100%; display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; } .bk-extra .seat-list{ flex:1 1 100%; }\n.bk-what{ font:400 24px/1.05 var(--pix, inherit); overflow-wrap:anywhere; } .bk small{ font-size:13px; } .bk-code{ opacity:.9; }\n.bk-who{ background:#0005; font-weight:700; font-size:12.5px; padding:2px 8px 3px; margin:0 0 3px -2px; }\n.bk-at{ display:flex; flex-wrap:wrap; align-items:center; gap:4px 9px; } .bk-room{ background:#fff; color:#1c1b3a; font-weight:700; padding:2px 8px 3px; --n:3px; clip-path:var(--notch, none); } .bk-room[data-room]{ cursor:pointer; } .bk-room[data-room]:hover{ background:#ffd21f; } .nw{ white-space:nowrap; }\n.bk em{ font:400 17px/1 var(--pix, inherit); font-style:normal; background:#ffd21f; color:#1c1b3a; padding:3px 7px 5px; }\n.bk.past{ --face:color-mix(in srgb, color-mix(in srgb, var(--c) 45%, #7d7a96) 72%, #1c1b3a); } .bk.on{ box-shadow:inset 0 0 0 4px #ffd21f; }\n.bk.gone{ flex-direction:column; flex-wrap:nowrap; align-items:flex-start;  --face:var(--bg2); background:repeating-linear-gradient(135deg, #0000 0 9px, #8884 9px 12px), var(--bg2); color:var(--ink); padding-bottom:12px; } .bk.gone .bk-what{ text-decoration:line-through; text-decoration-thickness:2px; opacity:.8; }\n.bk-tag{ background:#ffd21f; color:#1c1b3a; font-weight:700; font-size:12.5px; padding:2px 8px 3px; } .bk-note{ font-size:13px; }\n.bk-gap{ grid-column:1 / -1; margin-left:72px; display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; min-height:34px; color:var(--ok); font-size:13.5px; font-weight:600; } .bk-gap::after{ content:''; flex:1; min-width:20px; height:4px; background:repeating-linear-gradient(90deg, currentColor 0 8px, #0000 0 14px); opacity:.45; }\n.bk-do{ font:400 17px/1 var(--pix, inherit); border:0; border-radius:0; box-shadow:none; cursor:pointer; background:var(--go, #23803a); color:#fff; padding:7px 11px 10px; --n:4px; clip-path:var(--notch, none); } .bk-do:hover{ filter:brightness(1.12); }\n.bk-rest{ font-size:12.5px; color:var(--ink-soft); margin-top:5px; }\n.bk-none{ padding:26px 18px; text-align:center; background:var(--card2); --n:6px; clip-path:var(--notch, none); } .bk-none b{ display:block; font:400 27px/1.1 var(--pix, inherit); } .bk-none p{ margin:6px 0 0; color:var(--ink-soft); font-size:14px; } .bk-none .btn{ margin-top:14px; }\n.bk-says{ margin:0 0 12px; font-size:14px; color:var(--ink-soft); }\n.bk-icon{ width:24px; height:24px; flex:none; }\n\n.bk-fresh .bk-slot, .bk-fresh .bk-none, .best.bk-fresh > button{ animation:bk-land .36s cubic-bezier(.3,1.5,.5,1) backwards; animation-delay:calc(var(--i, 0) * 34ms); } @keyframes bk-land{ from{ opacity:0; transform:translateY(-20px); } }\n.bk-pop{ animation:bk-pop .5s cubic-bezier(.3,1.7,.5,1); } @keyframes bk-pop{ 0%{ transform:scale(.92); filter:brightness(1.7); } 60%{ filter:brightness(1.25); } }\n@container (max-width:600px){ .bk-slot{ grid-template-columns:50px minmax(0,1fr); gap:0 8px; } .bk-slot time b{ font-size:21px; } .bk-gap{ margin-left:58px; } .bk-week{ gap:4px; } .bk-what{ font-size:22px; } }\n\n/* whose day */\n.wb{ margin-bottom:18px; } .wb-bar{ display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; }\n.wb-ask{ font:400 29px/1.1 var(--pix, inherit); margin:0; flex:1 1 200px; }\n.pk-summary{ flex:0 1 auto; min-width:0; display:flex; flex-wrap:wrap; align-items:baseline; gap:2px 10px; margin-right:auto; font-size:14px; color:var(--ink-soft); } .wb-name{ font:400 29px/1.08 var(--pix, inherit); color:var(--ink); overflow-wrap:anywhere; }\n.wb-pills{ display:flex; flex-wrap:wrap; gap:6px; margin-right:auto; } .wb-pill{ font:400 20px/1 var(--pix, inherit); border:0; border-radius:0; box-shadow:none; cursor:pointer; background:#ffd21f; color:#1c1b3a; padding:7px 10px 10px 12px; --n:4px; clip-path:var(--notch, none); animation:bk-pop .35s; } .wb-pill span{ margin-left:8px; opacity:.65; } .wb-pill:hover span{ opacity:1; }\n.wb-open{ padding-top:14px; } .wb-how{ display:flex; flex-wrap:wrap; gap:5px; margin-bottom:12px; } .wb-find{ width:100%; margin-bottom:14px; }\n.wb-grid{ display:grid; grid-template-columns:repeat(auto-fill, minmax(112px, 1fr)); gap:9px; }\n.wb-block{ font:inherit; text-align:left; border:0; border-radius:0; box-shadow:none; cursor:pointer; color:var(--tk, #1c1b3a); padding:10px 13px 15px; min-height:78px; --n:5px; clip-path:var(--notch, none); background:linear-gradient(#fff6 4px, #0000 0), linear-gradient(#0000 calc(100% - 6px), #0003 0), var(--c); transition:transform .1s, filter .15s; animation:bk-land .34s cubic-bezier(.3,1.5,.5,1) backwards; animation-delay:calc(var(--i) * 22ms); }\n.wb-still .wb-block, .wb-still .wb-pill{ animation:none; } .wb-block:hover{ filter:brightness(1.08); } .wb-block b{ display:block; font:400 29px/1 var(--pix, inherit); } .wb-block small{ display:block; font-size:12.5px; line-height:1.25; font-weight:600; margin-top:3px; } .wb-block.wide{ grid-column:span 2; }\n.wb-block.on{ box-shadow:inset 0 0 0 5px var(--ink); } .wb-block.part{ box-shadow:inset 0 -9px 0 -2px var(--ink); }\n.wb-more{ margin-top:16px; } .wb-more > summary{ cursor:pointer; font:400 21px/1.2 var(--pix, inherit); list-style:none; width:max-content; max-width:100%; padding:5px 0; } .wb-more > summary::-webkit-details-marker{ display:none; } .wb-more > summary::before{ content:'+'; display:inline-block; width:18px; } .wb-more[open] > summary::before{ content:'\\2212'; }\n.wb-set{ margin:10px 0 14px; } .wb-set > b{ display:block; font-size:13.5px; margin-bottom:6px; } .wb-set > b span{ font-weight:500; color:var(--ink-soft); }\n@container (max-width:600px){ .wb-grid{ grid-template-columns:repeat(3, minmax(0,1fr)); gap:7px; } .wb-block{ padding:9px 10px 13px; min-height:74px; } .wb-block b{ font-size:26px; } .wb-block small{ font-size:12px; } }\n.deck-head{ display:flex; align-items:center; justify-content:space-between; gap:12px; margin:26px 0 10px; } .deck-head:first-child{ margin-top:0; } .deck-head h2{ margin:0 !important; flex:1; } .deck-turn{ display:flex; gap:7px; flex:none; }\n.deck-turn button{ width:34px; height:34px; border:0; padding:0; background:var(--well, var(--bg2)); color:var(--ink); font-size:19px; cursor:pointer; --n:3px; clip-path:var(--notch); } .deck-turn button[hidden]{ display:none; } .deck-turn button:disabled{ opacity:.35; cursor:default; } .deck-turn button:not(:disabled):hover{ background:#ffd21f; color:var(--deep); }\n.deck-head.still:not(:has(h2)){ display:none; } .deck{ position:relative; transition:height .22s cubic-bezier(.3,.9,.4,1); display:grid; grid-auto-flow:column; grid-auto-columns:min(100% - 30px, 318px); gap:12px; align-items:start; overflow-x:auto; overflow-y:hidden; scroll-snap-type:x mandatory; scrollbar-width:none; overscroll-behavior-x:contain; } .deck::-webkit-scrollbar{ display:none; } .deck:focus-visible{ outline:3px solid var(--focus); outline-offset:-3px; }\n.deck > *{ scroll-snap-align:start; min-width:0; } .deck.small{ grid-auto-columns:min(46%, 176px); }\n.deck-tabs{ display:flex; gap:7px; margin-bottom:16px; overflow-x:auto; scrollbar-width:none; } .deck-tabs::-webkit-scrollbar{ display:none; } .deck-tabs > *{ flex:none; }\n.deck-card{ background:var(--card2); --n:5px; clip-path:var(--notch); padding:14px 16px 16px; } .deck-card > h3{ margin:0 0 8px; font:400 25px/1.1 var(--pix); display:flex; align-items:baseline; justify-content:space-between; gap:10px; } .deck-card > h3 small{ font:600 13px/1.2 Figtree, system-ui, sans-serif; color:var(--ink-soft); flex:none; }\n@media (prefers-reduced-motion:reduce){ .deck{ transition:none; } }\n@container (max-width:760px){ .deck-head:not(:has(h2)){ display:none; } }\n@container (min-width:761px){ .deck:not(.small){ grid-auto-columns:calc(50% - 6px); } }\n/* rooms: rows inside their building's card */\n.deck-card > .room-card{ background:none !important; padding:10px 0 11px; margin:0; animation:none; } .deck-card > .room-card + .room-card{ border-top:2px solid var(--line, var(--rail)) !important; } .deck-card > .room-card:last-child{ padding-bottom:0; }\n.deck-card .room-name{ font-size:15px; } .deck-card .room-name small{ font-size:12.5px; font-weight:500; color:var(--ink-soft); margin-left:4px; } .deck-card .room-line{ font-size:13px; margin:0 0 6px; }\n#roomGrid{ display:block; } #roomGrid .deck-head{ margin:0 0 8px; }\n.deck + p{ margin-top:12px !important; } .deck + .set, .deck + .acts{ margin-top:14px; }\n@container (min-width:900px){ #roomGrid .deck.deck.deck{ grid-auto-columns:calc((100% - 24px) / 3); } }\n/* a building's card: its colour and its picture on top */\n.deck-card.block{ padding:0 0 14px; } .deck-card.block > header{ position:relative; background:var(--b); color:#fff; padding:13px 16px 15px; min-height:96px; overflow:hidden; display:flex; flex-direction:column; justify-content:flex-end; align-items:flex-start; gap:7px; } .block > header::after{ content:''; position:absolute; inset:0; box-shadow:inset 0 4px #ffffff55, inset 0 -5px #00000044; pointer-events:none; }\n.block > header i{ position:absolute; inset:4px 0 5px 34%; background-size:cover; background-position:center; -webkit-mask-image:linear-gradient(90deg, #0000, #000 62%); mask-image:linear-gradient(90deg, #0000, #000 62%); } .block > header h3{ position:relative; margin:0; font:400 27px/1 var(--pix); max-width:62%; text-shadow:0 2px #0004; } .block > header b{ position:relative; background:#ffd21f; color:#1c1b3a; font:400 18px/1 var(--pix); padding:3px 8px 5px; }\n.deck-card.block > .room-card{ margin:0 16px; } #roomGrid .deck-tabs .chip{ background:var(--b); color:#fff; } #roomGrid .deck-tabs .chip:hover{ filter:brightness(1.12); }\n#roomGrid .pill{ font:400 17px/1 var(--pix); padding:3px 8px 5px; text-transform:capitalize; color:#fff; } #roomGrid .pill.free{ background:#2f9a44; } #roomGrid .pill.busy{ background:#c02414; } #roomGrid .room-name{ font:400 21px/1.1 var(--pix); }\n#roomGrid .tl{ background:#58b25c; } #roomGrid .tl-block{ background:#d1604c; opacity:1; } #roomGrid .tl-block.other{ background:#dc8a78; } #roomGrid .tl-now{ background:#1c1b3a; }\n#roomGrid .room-name small{ font:500 12.5px/1 Figtree, system-ui, sans-serif; }\n\n/* ---- a rep's day: the blocks on the left, what is live beside them ---- */\n.br-cols{ display:grid; grid-template-columns:minmax(0,1fr) minmax(230px, 300px); gap:30px; align-items:start; }\n@container (max-width:820px){ .br-cols{ grid-template-columns:minmax(0,1fr); gap:26px; } }\n.bk.dim{ opacity:.45; } .bk[aria-expanded=\"true\"]{ box-shadow:inset 0 0 0 4px #ffd21f; }\n.editor{ grid-column:2; overflow:hidden; background:var(--card2); padding:15px 16px 17px; margin:8px 0 4px; --n:6px; clip-path:var(--notch, none); } #studentView > .editor{ margin:0 0 14px; } .bk-free > .editor{ grid-column:1 / -1; margin-left:72px; } @container (max-width:600px){ .bk-slot > .editor, .bk-free > .editor{ grid-column:1 / -1 !important; margin-left:0; } }\n.ed-head{ display:flex; align-items:center; gap:8px; margin-bottom:12px; } .ed-head b{ flex:1; font:400 25px/1.1 var(--pix, inherit); }\n.ed-ask{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:9px; } @container (max-width:640px){ .ed-ask{ grid-template-columns:minmax(0,1fr); gap:7px; } }\n.ed-big{ font:inherit; text-align:left; border:0; border-radius:0; box-shadow:none; cursor:pointer; color:#fff; display:flex; align-items:center; gap:12px; padding:12px 14px 17px; --n:5px; clip-path:var(--notch, none); background:linear-gradient(#fff4 4px, #0000 0), linear-gradient(#0000 calc(100% - 6px), #0004 0), var(--c); transition:transform .1s, filter .15s; } .ed-big:hover{ filter:brightness(1.12); } .ed-big:active{ transform:translateY(3px); } .ed-big b{ display:block; font:400 23px/1.05 var(--pix, inherit); } .ed-big small{ font-size:13px; line-height:1.25; display:block; } .ed-big .bk-icon{ width:30px; height:30px; }\n.ed-foot{ display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }\n.ed-field{ margin-top:14px; min-width:0; } .ed-field > label{ display:block; font-size:13.5px; font-weight:700; margin-bottom:6px; } .ed-field .chips + .input, [data-free-rooms]:not(:empty) + .input{ margin-top:8px; } .ed-field .input{ width:100%; box-sizing:border-box; }\n.ed-row{ display:grid; grid-template-columns:1.3fr 1fr 1fr; gap:10px; } @container (max-width:520px){ .ed-row{ grid-template-columns:1fr 1fr; } .ed-row > :first-child{ grid-column:1 / -1; } .ed-row > :not(:first-child){ margin-top:0; } }\n.ed-times{ display:grid; grid-template-columns:repeat(auto-fill, minmax(148px, 1fr)); gap:7px; margin-bottom:9px; } .ed-time{ font:inherit; text-align:left; border:0; border-radius:0; box-shadow:none; cursor:pointer; background:var(--bg2); color:var(--ink); padding:8px 12px 11px; --n:4px; clip-path:var(--notch, none); transition:transform .1s; } .ed-time b{ display:block; font:400 20px/1.1 var(--pix, inherit); } .ed-time small{ font-size:12.5px; opacity:.85; } .ed-time:hover{ background:var(--tip, var(--line)); color:var(--tip-ink, var(--ink)); } .ed-time.on{ background:var(--go, #23803a); color:#fff; } .ed-time:active{ transform:translateY(3px); }\n.ed-hint{ font-size:13px; color:var(--ink-soft); margin:0 0 8px; }\n.ed-say{ margin-top:16px; font-size:15px; } .ed-say p{ margin:0 0 6px; } .ed-say .wait{ color:var(--ink-soft); } .ed-say .warn{ color:var(--rose); font-weight:700; } .ed-save{ margin-top:8px; } .ed-save:disabled{ opacity:.45; pointer-events:none; }\n#changes h2{ font:400 25px/1.15 var(--pix, inherit); margin:0 0 10px; } #changes h2 span{ background:#ffd21f; color:#1c1b3a; font-size:19px; padding:0 7px 2px; margin-left:4px; } #changes ul{ list-style:none; margin:0 0 12px; padding:0; display:grid; gap:8px; } #changes .old{ margin-top:10px; opacity:.75; } #changes li{ background:linear-gradient(90deg, var(--c) 7px, #0000 0), var(--card2); padding:10px 13px 13px 19px; --n:4px; clip-path:var(--notch, none); } #changes > .btn{ margin:0 8px 8px 0; } #changes p{ margin:0; font-size:14px; } #changes small{ display:block; color:var(--ink-soft); font-size:12.5px; margin-top:3px; } #changes .acts{ display:flex; flex-wrap:wrap; gap:6px; margin-top:9px; }\n/* Spectate and BR Tools inside the block home page: their own markup and rules, in its colours and shapes. */\n:host{ display:block; container-type:inline-size; color-scheme:var(--scheme); color:var(--ink); font:500 14px/1.45 Figtree, system-ui, sans-serif;\n  --s-MA:var(--t-MA); --s-CY:var(--t-CY); --s-PH:var(--t-PH); --s-CS:var(--t-CS); --s-AI:var(--t-AI); --s-AI111:var(--t-AI111); --s-HS110:var(--t-HS110); --s-HS111:var(--t-HS111); --s-HS112:var(--t-HS112); --s-HS113:var(--t-HS113); --s-IK:var(--t-IK); --s-NO:var(--t-NO); --s-TL:var(--t-TL); --s-WP:var(--t-WP); --s-NCC:var(--t-NCC); --s-f0:var(--t-f0); --s-f1:var(--t-f1); --s-f2:var(--t-f2); --s-f3:var(--t-f3); --s-f4:var(--t-f4); --s-f5:var(--t-f5); --s-f6:var(--t-f6); --s-f7:var(--t-f7); --s-f8:var(--t-f8); }\n:host(.loading)::before{ content:'Opening BR Tools\\2026'; } :host(.loading) > *{ display:none; }\nbutton, input, select, textarea{ font-family:inherit; } :focus{ outline:none; } :focus-visible{ outline:3px solid var(--focus); outline-offset:-3px; }\n.topbar-inner{ max-width:none; margin:0 0 14px; justify-content:flex-start; gap:8px; } a.btn{ text-decoration:none; display:inline-block; } .wrap{ max-width:none; padding:0; }\n.tabs{ background:none; border-radius:0; padding:0; gap:6px; flex-wrap:wrap; }\n.tab, .seg button, .chip, .btn, .icon-btn{ border:0; border-radius:0; box-shadow:none !important; clip-path:var(--notch); }\n.tab{ font:400 20px/1 var(--pix); padding:9px 14px 11px; background:var(--bg2); color:var(--ink); } .tab:hover{ background:var(--tip); color:var(--tip-ink); } .tab.active{ background:var(--on); color:var(--on-ink); }\n.btn{ font:400 18px/1 var(--pix); padding:9px 13px 12px; background:var(--btn); color:#fff; } .btn-sm{ font-size:17px; padding:7px 11px 10px; } .btn-primary{ background:var(--go); } .btn-danger{ background:var(--bad); color:#fff; } .btn:hover{ filter:brightness(1.12); }\n.icon-btn{ width:34px; height:34px; background:var(--bg2); color:var(--ink); font-size:17px; } .icon-btn:hover{ background:#ffd21f; color:var(--deep); } .icon-btn.danger:hover{ background:var(--bad); color:#fff; }\n.panel{ background:none; border:0; border-radius:0; box-shadow:none; padding:0; margin-bottom:26px; } .gate{ margin:10px 0; }\n.panel-head, .view-title b{ font:400 25px/1.15 var(--pix); } .panel-head::before{ content:none; } .panel-head::first-letter{ text-transform:uppercase; } .view-title{ border:0; padding:0; } .view-title.standalone{ background:none; padding:0; } .view-icon{ display:none; } .view-title span{ font-size:13px; }\n.seg{ border-radius:0; gap:4px; overflow:visible; } .seg button{ font-size:13px; padding:9px 12px; } .seg button + button{ border:0; }\n.chip{ background:var(--bg2); color:var(--ink); padding:7px 11px; } .chip:hover{ background:var(--tip); color:var(--tip-ink); } .chip.part{ background:var(--b1); } .chip.ghost{ background:none; }\n.seg button.on, .chip.on{ background:var(--go); color:#fff; } .chip.on .n, .chip.on .sub{ color:#e4f4e2; }\n.input, .seat-search, .pq-search, .pq-expr{ background:var(--bg2); border:0; border-radius:0; box-shadow:none; font-size:16px; min-height:42px; } .input:focus{ box-shadow:inset 0 0 0 3px var(--focus); }\n.pq-expr .pq-inline{ font-size:16px; min-height:0; } .pq-tok{ border-radius:0; } \n.room-card, .course-card, .day-note, #copyHint, .mp-pop, .seat-rows{ border:0 !important; border-radius:0; } .room-card, .course-card{ background:var(--card2); } .room-card:hover, .course-card:not(.expanded):hover{ background:var(--card2h); } .mp-pop{ box-shadow:none; }\n.course-pattern span{ background:var(--bg2); border-radius:0; } .pill, .tag-batch, .row-badge, .same-badge, .pct, .me-badge{ border-radius:0; letter-spacing:0; text-transform:none; }\n.tl, .tl.mini, .lb-track, .heat-cell{ border-radius:0; } .tl{ height:11px; border:0; } .tl-now{ width:3px; } .heat-cell{ border-color:#0000; } .mp-cell, .mp-nav, .mp-today-btn{ box-shadow:none; border-radius:0; } .mp-cell{ background:var(--bg2); } .mp-nav, .mp-today-btn{ background:var(--bg2); } .mp-sel{ background:var(--btn); color:#fff; } .mp-pop{ max-width:360px; }\n.heat-scroll-wrap{ margin:0; padding:0; } .course-day-head{ text-transform:none; letter-spacing:0; font-size:13px; }\n.google-btn{ background:#1c1b3a; color:#fff; border-radius:0; clip-path:var(--notch); font-size:15px; padding:14px; } .google-btn svg{ background:#fff; padding:2px; width:22px; height:22px; }\n.toast{ position:sticky; bottom:0; left:auto; transform:none; border-radius:0; background:#1c1b3a; color:#fff; width:max-content; margin:0 auto; } @keyframes toastIn{ from{ opacity:0; } to{ opacity:1; } }\n.panel-sub{ font-size:13px; max-width:68ch; }\n@container (max-width:600px){ .room-grid, .course-list{ grid-template-columns:minmax(0, 1fr); } .room-book, .course-sess{ grid-template-columns:118px 1fr; } }\n@media (prefers-reduced-motion:reduce){ *, *::before, *::after{ animation:none !important; transition:none !important; } }\n/* Free rooms has a tile of its own on the home page, so its tab stays out of sight there. */\n.tab[data-tab=\"rooms\"], .tabs[data-at=\"rooms\"]{ display:none; }\n.daynav{ flex-wrap:wrap; } .daynav-date{ font:400 25px/1.1 var(--pix); }\n.daynav-date .mp-caret{ font:20px/1 system-ui, sans-serif; color:var(--ink); }\n.topbar-inner:has(> .tabs[data-at=\"rooms\"]), .topbar-inner:has(> .tabs[data-at=\"time\"]){ display:none; }\n"}, "html": {"spectate": "<div class=\"topbar-inner\">\n    \n    \n    <div class=\"tabs\" id=\"tabs\">\n      <button class=\"tab\" data-tab=\"day\">Day<\/button>\n      <button class=\"tab\" data-tab=\"courses\">Courses<\/button>\n      <button class=\"tab\" data-tab=\"rooms\">Rooms<\/button>\n      <button class=\"tab\" data-tab=\"time\">Find a time<\/button>\n    <\/div>\n    \n    \n  <\/div><div class=\"wrap\">\n  <div id=\"cohortLayout\">\n    <div id=\"picker\"><\/div>\n    <div>\n      <div class=\"view\" id=\"view-day\">\n        <div class=\"daynav\">\n          <button class=\"icon-btn\" data-day=\"-7\" aria-label=\"Previous week\">&#8249;<\/button>\n          <div class=\"daynav-date\" id=\"dayDate\"><\/div>\n          <button class=\"icon-btn\" data-day=\"7\" aria-label=\"Next week\">&#8250;<\/button>\n          <button class=\"btn btn-sm\" id=\"todayBtn\" data-day=\"today\">Today<\/button>\n        <\/div>\n        <div class=\"bk-week\" id=\"weekStrip\"><\/div>\n        <div id=\"dayView\"><\/div>\n        <div class=\"day-more\"><button class=\"btn btn-sm\" data-go=\"time\">Find a time that suits them<\/button><\/div>\n        <p class=\"contacts\" id=\"contacts\"><\/p>\n      <\/div>\n\n      <div class=\"view\" id=\"view-time\" hidden>\n        <div class=\"time-ask\">\n          <div><span>How long<\/span><div class=\"seg\" id=\"longSeg\"><button data-min=\"30\">30 min<\/button><button data-min=\"60\" class=\"on\">1 hour<\/button><button data-min=\"90\">1½ hours<\/button><button data-min=\"120\">2 hours<\/button><button data-min=\"180\">3 hours<\/button><\/div><\/div>\n          <div><span>Within<\/span><div class=\"seg\" id=\"withinSeg\"><button data-days=\"3\">3 days<\/button><button data-days=\"7\">A week<\/button><button data-days=\"14\" class=\"on\">2 weeks<\/button><button data-days=\"30\">A month<\/button><\/div><\/div>\n        <\/div>\n        <h2 class=\"time-h\">Best times<\/h2>\n        <div id=\"slotResults\" class=\"best\"><\/div>\n        <button class=\"btn btn-sm\" id=\"copySummaryBtn\">Copy the best time<\/button>\n        <div id=\"copyHint\"><\/div>\n        <h2 class=\"time-h\">Every hour<\/h2>\n        <div id=\"heatDetail\"><\/div>\n        <div class=\"heat-scroll-wrap\"><div id=\"heatAxis\"><\/div><div id=\"heatStrip\"><\/div><\/div>\n        <div class=\"heat-legend\">\n          <span class=\"heat-legend-scale\">Free <span class=\"heat-cell\"><\/span><span class=\"heat-cell h1\"><\/span><span class=\"heat-cell h2\"><\/span><span class=\"heat-cell h3\"><\/span><span class=\"heat-cell h4\"><\/span> Busy<\/span>\n          <span><span class=\"heat-cell meal\" style=\"vertical-align:-2px\"><\/span> Mess hour<\/span>\n        <\/div>\n        <h2 class=\"time-h\">Whole days free<\/h2>\n        <div id=\"bestDays\"><\/div>\n      <\/div>\n    <\/div>\n  <\/div>\n\n  <div class=\"view\" id=\"view-courses\" hidden>\n    <div class=\"panel\">\n      <div class=\"rooms-controls\">\n        <input class=\"input search\" id=\"courseSearch\" type=\"search\" placeholder=\"Search courses or teachers\" autocomplete=\"off\">\n        <div class=\"seg\" id=\"courseFilter\"><button data-f=\"all\">All<\/button><button data-f=\"fresher\" class=\"on\">2026 batch<\/button><button data-f=\"other\">Other batches<\/button><\/div>\n      <\/div>\n      <div class=\"rooms-summary\" id=\"coursesSummary\"><\/div>\n      <div class=\"course-list\" id=\"courseList\"><\/div>\n      <div style=\"text-align:center; margin-top:12px;\"><button class=\"btn btn-sm\" id=\"courseMore\" hidden>Show more<\/button><\/div>\n      <div style=\"margin-top:14px; font-size:10.5px; color:var(--ink-faint);\">\n        Other batches' classes come from the institute's timetable.\n      <\/div>\n    <\/div>\n  <\/div>\n\n  <div class=\"view\" id=\"view-rooms\" hidden>\n    <div class=\"panel\">\n      <div class=\"rooms-controls\">\n        <input class=\"input search\" id=\"roomSearch\" type=\"search\" placeholder=\"Search rooms\" autocomplete=\"off\">\n        <div class=\"seg\" id=\"roomFilter\"><button data-f=\"free\" class=\"on\">Free<\/button><button data-f=\"all\">All<\/button><\/div>\n        <select class=\"input\" id=\"roomSort\" aria-label=\"Sort rooms\">\n          <option value=\"free-long\">Free first · longest free<\/option>\n          <option value=\"free-short\">Free first · shortest free<\/option>\n          <option value=\"busy-soon\">Busy first · frees soonest<\/option>\n          <option value=\"busy-long\">Busy first · busy longest<\/option>\n          <option value=\"name\">Name A–Z<\/option>\n        <\/select>\n        <button class=\"btn btn-sm\" id=\"roomNowBtn\">Now<\/button>\n        <input class=\"input\" type=\"date\" id=\"roomDate\">\n        <select class=\"input\" id=\"roomTime\"><\/select>\n      <\/div>\n      <div class=\"rooms-summary\" id=\"roomsSummary\"><\/div>\n      <div class=\"room-grid\" id=\"roomGrid\"><\/div>\n      <div style=\"margin-top:14px; font-size:10.5px; color:var(--ink-faint);\">\n        Bar = 8 AM – 9 PM. <span class=\"legend-dot\" style=\"background:var(--rose)\"><\/span>2026 batch class\n        <span class=\"legend-dot\" style=\"background:color-mix(in srgb, var(--rose) 60%, var(--bg2))\"><\/span>other batches\n        <span class=\"legend-dot\" style=\"background:color-mix(in srgb, var(--ok) 22%, var(--bg2))\"><\/span>free.\n        A room can still be booked by someone who isn't listed.\n      <\/div>\n      <details class=\"lb\" style=\"margin-top:12px;\"><summary>Busiest rooms, next 7 days<\/summary><div id=\"leaderboard\" style=\"margin-top:8px;\"><\/div><\/details>\n    <\/div>\n  <\/div>\n\n  <\/div>", "br": "<div class=\"topbar-inner\">\n    \n    \n    \n    <a class=\"btn btn-sm\" id=\"announceBtn\" href=\"#news\">Announce something<\/a>\n    <div class=\"history\" id=\"historyBtns\" style=\"display:none;\">\n      <button class=\"btn btn-sm\" id=\"undoBtn\" title=\"Undo (Ctrl/⌘ Z)\" hidden>Undo<\/button>\n      <button class=\"btn btn-sm\" id=\"redoBtn\" title=\"Redo (Ctrl/⌘ Shift Z)\" hidden>Redo<\/button>\n    <\/div>\n    \n  <\/div><div class=\"wrap\">\n  <div class=\"screen active\" id=\"screen-signin\">\n    <div class=\"panel gate\">\n      <div class=\"panel-head\">sign in<\/div>\n      <div class=\"panel-sub\">Branch Reps only. Use your IIT Ropar Google account (@iitrpr.ac.in).<\/div>\n      <button class=\"google-btn\" id=\"googleBtn\">\n        <svg viewBox=\"0 0 48 48\"><path fill=\"#FFC107\" d=\"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z\"/><path fill=\"#FF3D00\" d=\"M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4c-7.4 0-13.8 4.1-17.1 10.1-.2.1-.4.4-.6.6z\"/><path fill=\"#4CAF50\" d=\"M24 44c5.5 0 10.4-1.9 14.3-5.1l-6.6-5.6c-2 1.4-4.6 2.3-7.7 2.3-5.3 0-9.7-3.3-11.3-8l-6.6 5.1C9.9 39.9 16.4 44 24 44z\"/><path fill=\"#1976D2\" d=\"M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.6 5.6C40.7 36.8 44 30.9 44 24c0-1.3-.1-2.7-.4-3.5z\"/><\/svg>\n        Sign in with Google\n      <\/button>\n      <div class=\"err-text\" id=\"signinErr\"><\/div>\n    <\/div>\n  <\/div>\n\n  <div class=\"screen\" id=\"screen-denied\">\n    <div class=\"panel gate\">\n      <div class=\"panel-head\">not authorized<\/div>\n      <div class=\"panel-sub\" id=\"deniedText\"><\/div>\n      <button class=\"btn\" id=\"deniedSignOutBtn\" style=\"width:100%;\">Sign out<\/button>\n    <\/div>\n  <\/div>\n\n  <div class=\"screen\" id=\"screen-tt\">\n    <div id=\"picker\"><\/div>\n    <div class=\"br-day\">\n      <div class=\"daynav\">\n        <button class=\"icon-btn\" data-day=\"-7\" aria-label=\"Previous week\">&#8249;<\/button>\n        <div class=\"daynav-date\" id=\"dayDate\"><\/div>\n        <button class=\"icon-btn\" data-day=\"7\" aria-label=\"Next week\">&#8250;<\/button>\n        <button class=\"btn btn-sm\" id=\"todayBtn\" data-day=\"today\">Today<\/button>\n      <\/div>\n      <div class=\"bk-week\" id=\"weekStrip\"><\/div>\n      <div class=\"br-cols\"><div id=\"studentView\"><\/div><aside id=\"changes\"><\/aside><\/div>\n    <\/div>\n  <\/div>\n\n  <div style=\"text-align:center; margin-top:10px;\"><button class=\"link-btn\" id=\"signOutBtn\" style=\"display:none;\">Sign out<\/button><\/div>\n  <\/div><div class=\"toast\" id=\"toast\"><span id=\"toastText\"><\/span><\/div>\n<datalist id=\"venueList\"><\/datalist>\n<datalist id=\"subjectList\"><\/datalist>\n"}, firebase: {
  projectId: "thirtyatrpr",
  appId: "1:179913818545:web:5b9ac08846032badbafd90",
  storageBucket: "thirtyatrpr.firebasestorage.app",
  apiKey: atob("QUl6YVN5QWhCVHNmdVV6X0htc1FJMGl5blVQRVhhbGdTbEJ0c1p3"),
  authDomain: "thirtyatrpr.firebaseapp.com",
  messagingSenderId: "179913818545"
}, run: {
spectate: function(document, window, history, location, ENGINE, MODS){
'use strict';
/* Cards side by side instead of a long page, for the block home page and the boxes inside it (Free rooms, Courses). Styles: build/deck.css.
   A deck is a row of cards you swipe, with names above it to jump to one. */
var DECK = (function(){
'use strict';
function calm(){ return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches; }
function turns(id){ return '<span class="deck-turn"><button data-turn="' + id + '|-1" aria-label="Back" hidden>&#8249;</button><button data-turn="' + id + '|1" aria-label="More" hidden>&#8250;</button></span>'; }
function html(id, title, cards, more){ more = more || {};   // more: cls, at (the card to start on), quiet (no title)
  return '<div class="deck-head">' + (title ? '<h2>' + title + '</h2>' : '<span></span>') + turns(id) + '</div><div class="deck' + (more.cls ? ' ' + more.cls : '') + '" data-deck="' + id + '" data-at="' + (more.at || 0) + '" tabindex="0" role="group" aria-label="' + (title || 'Cards') + '">' + cards.join('') + '</div>'; }
function all(root){ return Array.prototype.slice.call(root.querySelectorAll('[data-deck]')); }
function named(root, id){ return all(root).filter(function(d){ return d.getAttribute('data-deck') === id; })[0]; }
function edge(d, c){ return c.offsetLeft - d.firstElementChild.offsetLeft; }
function where(d){ var best = 0, far = 1e9; Array.prototype.forEach.call(d.children, function(c, i){ var x = Math.abs(edge(d, c) - d.scrollLeft); if(x < far){ far = x; best = i; } }); return best; }
function go(d, i){ var c = d.children[Math.max(0, Math.min(d.children.length - 1, i))]; if(c) d.scrollTo({ left: edge(d, c), behavior: calm() ? 'auto' : 'smooth' }); }
function fit(root, d){
  var id = d.getAttribute('data-deck'), room = d.scrollWidth - d.clientWidth, h = 0; d.previousElementSibling.classList.toggle('still', room < 6);
  Array.prototype.forEach.call(root.querySelectorAll('[data-turn]'), function(b){ var t = b.getAttribute('data-turn').split('|'); if(t[0] !== id) return; b.hidden = room < 6; b.disabled = t[1] < 0 ? d.scrollLeft < 6 : d.scrollLeft > room - 6; });
  // As tall as the cards in view, so a long one further along leaves no gap here.
  if(d.clientWidth) Array.prototype.forEach.call(d.children, function(c){ var x = edge(d, c) - d.scrollLeft; if(x > -c.offsetWidth * .5 && x < d.clientWidth - c.offsetWidth * .5) h = Math.max(h, c.offsetHeight); }); if(h) d.style.height = h + 'px';
}
function fitAll(root){ all(root).forEach(function(d){ fit(root, d); }); }
// Repaints a page and leaves every deck where it was; a new one starts on its own card.
function keep(root, paint){
  var at = {}; all(root).forEach(function(d){ at[d.getAttribute('data-deck')] = d.scrollLeft; }); paint();
  all(root).forEach(function(d){ var id = d.getAttribute('data-deck'), c = d.children[+d.getAttribute('data-at')], x = id in at ? at[id] : c ? edge(d, c) : 0; if(Math.abs(d.scrollLeft - x) > 1) d.scrollLeft = x; fit(root, d); });
}
function watch(root){
  root.addEventListener('scroll', function(e){ var d = e.target; if(d.getAttribute && d.getAttribute('data-deck') && !d.__f) d.__f = requestAnimationFrame(function(){ d.__f = 0; fit(root, d); }); }, true);
  root.addEventListener('click', function(e){
    var b = e.target.closest('[data-turn], [data-card]'); if(!b) return; var turn = b.getAttribute('data-turn'), t = (turn || b.getAttribute('data-card')).split('|'), d = named(root, t[0]); if(!d) return;
    if(!turn) return go(d, +t[1]);
    var w = d.children[1] ? edge(d, d.children[1]) : d.clientWidth, n = Math.max(1, Math.floor((d.clientWidth + 12) / w)); go(d, where(d) + n * t[1]);
  });
  addEventListener('resize', function(){ fitAll(root); });
}
return { html: html, keep: keep, fit: fitAll, watch: watch };
})();

/* A day drawn as blocks, shared by /spectate and /br (spliced in after build/engine.js; its styles are build/dayblocks.css):
   the week strip, one block per thing happening, the free time between, and the movement of all of it. */
var BLOCKS = (function(){
'use strict';
var E = ENGINE, esc = E.escapeHtml;
function calm(){ return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches; }
// Repaints something and lets its height glide to the new one.
function morph(el, paint){
  var h0 = el.offsetHeight; paint(); var h1 = el.offsetHeight;
  if(!el.animate || calm() || !h0 || Math.abs(h1 - h0) < 4) return;
  el.style.overflow = 'hidden';
  var a = el.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 260, easing: 'cubic-bezier(.3,.9,.4,1)' }), end = function(){ el.style.overflow = ''; };
  a.onfinish = end; a.oncancel = end;
}
// The blocks fall into place: only when it is another day or other people, not every time the page repaints.
function land(el, key){
  if(el.__key === key) return; el.__key = key; if(calm()) return;
  el.classList.remove('bk-fresh'); void el.offsetWidth; el.classList.add('bk-fresh');
  clearTimeout(el.__t); el.__t = setTimeout(function(){ el.classList.remove('bk-fresh'); }, 1000);
}
var dots = {}, dotsFor = null;
// The colours of what these students have on a day.
function colours(idxs, iso){
  var v = E.overlayVersion(), key = iso + '|' + idxs.join(); if(dotsFor !== v){ dots = {}; dotsFor = v; } if(dots[key]) return dots[key];
  var had = {}, l = []; idxs.forEach(function(i){ E.studentDay(E.ROSTER[i], iso).items.forEach(function(it){ var c = E.baseCode(it.subject) || it.title; if(it.sMin != null && !had[c]){ had[c] = 1; l.push({ s: it.sMin, c: it.color }); } }); });
  return dots[key] = l.sort(function(a, b){ return a.s - b.s; }).map(function(x){ return x.c; });
}
// Seven days as blocks. changed(iso): whether something was changed on that day.
function week(idxs, iso, changed){
  var off = (E.isoToDate(iso).getDay() + 6) % 7, h = '', t = E.todayISO();
  for(var i = 0; i < 7; i++){
    var d = E.addDaysISO(iso, i - off), l = colours(idxs, d), ch = changed && changed(d);
    h += '<button data-pick="' + d + '" class="' + (d === t ? 'today' : '') + (ch ? ' changed' : '') + '" aria-pressed="' + (d === iso) + '" aria-label="' + esc(E.dateLabel(d)) + (ch ? ', changed' : '') + '"><small>' + 'MTWTFSS'[i] + '</small><b>' + +d.slice(8) + '</b><span>' + l.slice(0, 8).map(function(c){ return '<i style="--c:' + c + '"></i>'; }).join('') + '</span></button>';
  }
  return h;
}
function clock(m){ var p = E.toHHMM(m).split(' '); return '<time><b>' + p[0] + '</b><small>' + p[1] + '</small></time>'; }
function span(a, b){ var x = E.toHHMM(a), y = E.toHHMM(b); return (x.slice(-2) === y.slice(-2) ? x.slice(0, -3) : x) + '\u2009\u2013\u2009' + y; }
function named(it){ return String(it.title).replace(/^[A-Z]{2,3}\d{3} \u2014 /, ''); }
// A room name may wrap between words, never inside one ("SRC-005" stays whole).
function room(v){ return esc(v).split(' ').map(function(w){ return '<span class="nw">' + w + '</span>'; }).join(' '); }
// "Everyone" goes unsaid: the label is there to point out what only some of the picked students have.
function who(label){ var t = label.join(' + '); return t === 'everyone selected' ? '' : '<span class="bk-who">' + esc(t) + '</span>'; }
/* One block. o: { many, tag: 'button', attr, cls, extra (html after the place), now (minutes, when the day is today) } */
function block(r, o){
  var it = r.item, tag = o.tag || 'div', st = o.now == null || it.sMin == null ? '' : it.eMin <= o.now ? ' past' : it.sMin <= o.now ? ' on' : '', name = named(it);
  return '<' + tag + ' class="bk' + st + (o.cls ? ' ' + o.cls : '') + '" style="--c:' + it.color + '" ' + (o.attr || '') + '><span class="bk-main">' + (o.many ? who(r.label) : '') +
    '<b class="bk-what">' + esc(name) + '</b>' + (it.code && it.code !== name && name.indexOf(it.code) !== 0 && !(o.many && r.label.join() === it.code) ? '<small class="bk-code">' + esc(it.code) + '</small>' : '') +
    (it.venueMovedFrom ? '<small>Moved from ' + esc(it.venueMovedFrom) + '</small>' : '') + '</span><span class="bk-at">' + (it.venue ? '<span class="bk-room"' + (o.roomAttr ? ' ' + o.roomAttr(it) : '') + '>' + room(it.venue) + '</span>' : '') + '<span>' + (it.eMin != null ? 'till ' + E.toHHMM(it.eMin) : esc(it.rawTime || '')) + '</span>' + (st === ' on' ? '<em>Now</em>' : '') + '</span>' +
    (o.extra ? '<span class="bk-extra">' + o.extra + '</span>' : '') + '</' + tag + '>';
}
/* The whole day in order of time. d: ENGINE.cohortDay's answer. o.row(r) gives a block's options, o.gap(w) what stands in a free stretch,
   o.after(slot) html under a slot, o.gone(r) a taken-out class (or '' to leave it out). */
function day(d, o){
  var l = [], n = 0, put = function(s, k, h){ if(h) l.push({ s: s, k: k, h: h }); };
  d.timeline.forEach(function(s){ put(s.sMin, 1, clock(s.sMin) + '<div class="bk-lane">' + s.rows.map(function(r){ return o.block(r) + ''; }).join('') + '</div>' + (o.after ? o.after(s) : '')); });
  d.together.forEach(function(w){ put(w[0], 2, o.gap ? o.gap(w) : ''); });
  (d.hidden || []).forEach(function(r){ var h = o.gone && o.gone(r); if(h) put(r.item.sMin == null ? 1440 : r.item.sMin, 0, (r.item.sMin == null ? '<time></time>' : clock(r.item.sMin)) + '<div class="bk-lane">' + h + '</div>'); });
  l.sort(function(a, b){ return a.s - b.s || a.k - b.k; });
  if(d.untimed.length) l.push({ s: 1441, k: 1, h: '<time><small>No time yet</small></time><div class="bk-lane">' + d.untimed.map(o.block).join('') + '</div>' });
  return l.map(function(x){ return '<div class="bk-slot' + (x.k === 2 ? ' bk-free' : '') + '" style="--i:' + Math.min(n++, 12) + '">' + x.h + '</div>'; }).join('');
}
// Small pictures made of squares, in the colour of the words beside them.
function icon(rows){ var p = ''; rows.forEach(function(r, y){ r.split('').forEach(function(q, x){ if(q === '#') p += 'M' + x + ' ' + y + 'h1v1h-1z'; }); }); return '<svg class="bk-icon" viewBox="0 0 ' + rows[0].length + ' ' + rows.length + '" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="' + p + '"/></svg>'; }
// A day's own notes, as sentences.
function note(t){ return '<p class="bk-says">' + esc(/^[a-z]/.test(t) ? 'This day ' + t + '.' : t.replace(/ \u2014 no class(es)?$/, ': no classes.')) + '</p>'; }
return { note: note, morph: morph, land: land, week: week, clock: clock, span: span, named: named, room: room, who: who, block: block, day: day, icon: icon, calm: calm };
})();

/* Whose day: the group chooser shared by /spectate and /br (spliced in after build/dayblocks.js). It asks one question with the groups as
   big blocks: tap one and it folds to that name. "Add" puts more beside it. Everything rarer (divisions, branches, lab batches, HS sections,
   keeping only some, a query of sets) waits under "More ways to choose". Every choice comes from the data itself.
   Exposes PICKER.mount(el, opts): { universe, initial, ask, query, onChange }. */
var PICKER = (function(){
'use strict';
var E = ENGINE;
var esc = E.escapeHtml;

function mount(el, opts){
  opts = opts || {};
  var universe = opts.universe || null;         // idxs a BR is limited to (their branch), or null
  var uniMask = universe ? E.maskOf(universe) : null;
  var state = { ops: (opts.initial || []).slice(), mode: 'set', open: !(opts.initial || []).length, find: '', past: [], q: [], qCur: 0, qSearch: '' };   // qCur: cursor position in the query (0 = before the first piece)   // q: the set query being built (opts.query)
  var openSections = {};
  // Advanced mode (opts.query): the set-query builder instead of the chip sections; asked for each time
  state.adv = false;

  function partOf(u){ return uniMask ? E.intersect(u.idxs, uniMask) : u.idxs; }
  function visible(u){ return partOf(u).length > 0; }
  function selection(){ return E.evalSelection(state.ops, universe); }
  function label(idxs){
    if(!idxs.length) return 'nobody yet';
    if(state.ops.length === 1 && state.ops[0].op === 'expr'){
      var solved = E.describe(idxs, universe).join(' + ');
      var raw = E.queryText(state.ops[0].tokens);
      return solved && solved !== raw ? raw + ' (= ' + solved + ')' : raw;
    }
    return E.describe(idxs, universe).join(' + ');
  }

  /* ---- set query builder (opts.query): built only with buttons; the search box just finds a set to add ---- */
  // everything works at the cursor (state.qCur), so a "(" can go in front of what is already there and a ")" after it
  function qBefore(){ return state.q[state.qCur - 1]; }
  function qAfter(){ return state.q[state.qCur]; }
  function isOperand(t){ return !!t && (t.t === 'set' || t.t === ')'); }
  function startsOperand(t){ return !!t && (t.t === 'set' || t.t === '(' || t.t === 'not'); }
  function qOpenParens(){ var n = 0; state.q.forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qOpenBeforeCursor(){ var n = 0; state.q.slice(0, state.qCur).forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qEndsOperand(){ return isOperand(qBefore()); }
  function qPut(list){ state.q.splice.apply(state.q, [state.qCur, 0].concat(list)); state.qCur += list.length; }
  // a set (or a "(" / "¬") placed next to another operand gets joined with ∪ on that side — visible, ⌫ removes it
  function qInsertOperandStart(tk, closesItself){
    var list = [];
    if(qEndsOperand()) list.push({ t: 'op', v: '∪' });
    list.push(tk);
    qPut(list);
    if(closesItself && startsOperand(qAfter())){ state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
  }
  function qInsertSet(id){ qInsertOperandStart({ t: 'set', id: id }, true); }
  // the selection follows the query by itself: whenever it is complete and valid it becomes the selection (cleared query -> nobody)
  function qChanged(){
    var r = E.queryEval(state.q, universe);
    if(!state.q.length){ if(state.ops.length){ state.ops = []; changed(); return; } render(); return; }
    if(!r.error && qOpenParens() === 0){ state.ops = [{ op: 'expr', tokens: state.q.slice() }]; changed(); return; }
    render();
  }
  function qSuggest(){
    var term = state.qSearch.trim().toLowerCase();
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    var list = term
      ? pool.filter(function(u){ return (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(term) !== -1; }).slice(0, 24)
      : pool.filter(function(u){ return u.level === 'all' || u.level === 'division' || u.level === 'group' || u.level === 'branch'; });
    if(!list.length) return '<span class="muted">no set matches “' + esc(state.qSearch) + '”</span>';
    return list.map(function(u){ return '<button class="chip" data-qset="' + u.id + '">' + esc(u.label) + ' <span class="n">' + partOf(u).length + '</span></button>'; }).join('');
  }
  function qWords(tokens){
    return tokens.map(function(t){
      if(t.t === 'set'){ var u = E.UNIT_BY_ID[t.id]; return '<b>' + esc(u ? u.label : '?') + '</b>'; }
      if(t.t === 'op') return t.v === '∪' ? ' or ' : t.v === '∩' ? ' and also in ' : ' but not in ';
      if(t.t === 'not') return universe ? 'everyone in your branch except ' : 'everyone except ';
      return t.t === '(' ? '(' : ')';
    }).join('');
  }
  function queryHtml(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe), ends = isOperand(effectiveQ[effectiveQ.length - 1]), open = qOpenParens();
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;
    // the set search lives inside the equation, at the cursor: type a name right where the set will go
    var w = state.qSearch ? (state.qSearch.length + 0.5) + 'ch' : '2px';
    var caret = '<input class="pq-search pq-inline" type="text" value="' + esc(state.qSearch) + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:' + w + ';">';
    var expr = state.q.length
      ? (state.qCur === 0 ? caret : '<button class="pq-start" data-qat="0" title="put the cursor at the start"></button>') +
        state.q.map(function(t, i){
          var inner = t.t === 'set' ? esc((E.UNIT_BY_ID[t.id] || {}).label || '?') : (t.t === 'op' ? t.v : t.t === 'not' ? '¬' : t.t);
          return '<button class="' + (t.t === 'set' ? 'pq-tok' : 'pq-sym') + '" data-qidx="' + i + '" title="tap left or right side to place cursor">' + inner + '</button>' + (state.qCur === i + 1 ? caret : '');
        }).join('')
      : caret;
    var btn = function(attr, label, on, title){ return '<button class="btn btn-sm pq-b" ' + attr + (on ? '' : ' disabled') + ' title="' + title + '">' + label + '</button>'; };
    // unfinished is not wrong: while a set or a ")" is still to come, prompt the next step instead of flagging an error
    var pending = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
    var solved = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
    var isComplex = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
    var solvedHtml = isComplex && !r.error && !pending ? ' · solves to <b>' + esc(solved) + '</b>' : '';
    var result = !effectiveQ.length ? '' : pending
      ? '<div class="pq-result">next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below') + '</div>'
      : r.error
      ? '<div class="pq-result pq-err">' + esc(r.error) + '</div>'
      : '<div class="pq-result"><b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComplex ? ' · solved: <b>' + esc(solved) + '</b>' : (r.idxs.length ? ' · ' + esc(solved) : '')) + '</div>';
    return '<div class="pq">' +
      '<div class="pq-hint">Build a group of students: pick a set, then choose how the next one combines with it. Brackets group parts together.</div>' +
      '<div class="pq-expr">' + expr + '</div>' +
      (state.q.length ? '<div class="pq-read">Students in ' + qWords(state.q) + solvedHtml + '</div>' : '') +
      '<div class="pq-ops">' +
        btn('data-qop="∪"', '∪ or', canOp, 'union: in either set') + btn('data-qop="∩"', '∩ and', canOp, 'intersection: in both sets') +
        btn('data-qop="−"', '− not in', canOp, 'difference: in the first, not the second') + btn('data-qop="not"', '¬ all but', canOpen, 'complement: everyone except the next set') +
        btn('data-qop="("', '(', canOpen, 'open a bracket') + btn('data-qop=")"', ')', canClose, 'close a bracket') +
        btn('data-qact="left"', '◀', state.qCur > 0, 'move the cursor left') + btn('data-qact="right"', '▶', state.qCur < state.q.length, 'move the cursor right') +
        btn('data-qact="back"', '⌫', state.qCur > 0, 'remove the piece before the cursor') + btn('data-qact="clear"', 'Clear', state.q.length, 'start over') +
      '</div>' + result +
      '<div class="chips pq-sugg">' + qSuggest() + '</div>' +
    '</div>';
  }
  function apply(op, id){
    state.past.push(state.ops.slice());
    if(op === 'set'){ state.ops = [{ op: 'add', id: id }]; state.open = false; state.find = ''; }
    else state.ops.push({ op: op, id: id });
    changed();
  }
  function changed(){ paint(); if(opts.onChange) opts.onChange(api.get()); }
  function paint(){ BLOCKS.morph(el, render); }

  function chip(u, selMask){
    var part = partOf(u);
    var inCount = 0;
    for(var i=0;i<part.length;i++) if(selMask[part[i]]) inCount++;
    var cls = inCount === part.length && part.length ? ' on' : (inCount ? ' part' : '');
    return '<button class="chip'+cls+'" data-unit="'+u.id+'" title="'+esc(u.sub || '')+'">'+esc(u.label)+
      (u.sub && u.level !== 'branch' && u.level !== 'atom' && u.level !== 'kind' ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      (u.level === 'kind' && u.sub ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      ' <span class="n">'+part.length+'</span></button>';
  }
  // The groups as blocks, each in the colour its cap has everywhere else here.
  var CAPS = ['#ffd21f', '#ff8a1f', '#ea3f2e', '#f0559b', '#8a54d6', '#3b6fe0', '#38aef0', '#12a5a0', '#35b44a', '#a5d03a', '#d9d4f2', '#4a4a66'], LIGHT = [2, 4, 5, 11];
  function big(u, i, selMask){
    var part = partOf(u), n = part.filter(function(x){ return selMask[x]; }).length, g = /^G(\d+)$/.exec(E.ROSTER[part[0]].academicGroup || ''), one = u.level === 'group' || u.level === 'bgroup', k = one && g ? (+g[1] - 1) % 12 : -1;
    var name = universe && u.level !== 'all' && one ? E.ROSTER[part[0]].academicGroup : u.label, say = universe ? '' : u.level === 'group' ? u.sub : '';
    return '<button class="wb-block' + (one ? '' : ' wide') + (n && n === part.length ? ' on' : n ? ' part' : '') + '" data-unit="' + u.id + '" style="--i:' + i + ';--c:' + (k < 0 ? '#46558f' : CAPS[k]) + ';--tk:' + (k < 0 || LIGHT.indexOf(k) >= 0 ? '#fff' : '#1c1b3a') + '"><b>' + esc(name) + '</b><small>' + (say ? esc(say) + '<br>' : '') + part.length + ' students</small></button>';
  }
  // Several names can be the very same students once limited to a BR's branch: each set is offered once, under its first name.
  function distinct(list){ var seen = {}; return list.filter(function(u){ var k = partOf(u).join(','); if(!k || seen[k]) return false; seen[k] = 1; return true; }); }
  function byLevel(l){ return E.UNITS.filter(function(u){ return u.level === l; }); }
  function bigOnes(){ return distinct(universe ? byLevel('branch').concat(byLevel('group')) : byLevel('group').concat([E.UNIT_BY_ID.all])); }
  function setOf(title, hint, units, selMask){
    units = distinct(units); if(!units.length) return '';
    return '<div class="wb-set"><b>' + esc(title) + (hint ? ' <span>' + hint + '</span>' : '') + '</b><div class="chips">' + units.map(function(u){ return chip(u, selMask); }).join('') + '</div></div>';
  }
  function choicesHtml(selMask, idxs){
    var q = state.find.trim().toLowerCase();
    if(q){
      var hit = distinct(E.UNITS.filter(function(u){ return u.level !== 'atom' && (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(q) !== -1; }).sort(function(a, b){ return (b.label.toLowerCase().indexOf(q) === 0) - (a.label.toLowerCase().indexOf(q) === 0); })).slice(0, 30);
      return hit.length ? '<div class="chips">' + hit.map(function(u){ return chip(u, selMask); }).join('') + '</div>' : '<p class="bk-says">No group matches that.</p>';
    }
    var fam = {}; E.KINDS.forEach(function(k){ (fam[k.family] = fam[k.family] || []).push(k); });
    return '<div class="wb-grid">' + bigOnes().map(function(u, i){ return big(u, i, selMask); }).join('') + '</div>' +
      '<details class="wb-more" data-sec="more"' + (openSections.more ? ' open' : '') + '><summary>More ways to choose</summary>' +
        (idxs.length ? setOf('Part of who is picked', '', distinct(E.subsetsOf(idxs, universe)).slice(0, 14), selMask) : '') +
        (universe ? '' : setOf('Divisions', '', byLevel('division'), selMask) + setOf('Branches', '', byLevel('branch'), selMask) + setOf('One branch of a shared group', '', byLevel('bgroup'), selMask)) +
        Object.keys(fam).map(function(f){ return setOf(f, '', fam[f], selMask); }).join('') +
        setOf('Smallest blocks', 'as finely as the timetable splits students', E.ATOMS, selMask) +
        (opts.query ? '<button class="btn btn-sm" data-act="adv">Combine groups with and, or, not</button>' : '') +
      '</details>';
  }
  function countSay(n){ return n + ' student' + (n === 1 ? '' : 's'); }
  function sumHtml(n, name){ return '<b class="wb-name">' + esc(n ? name : 'Nobody yet') + '</b><span><span class="pk-count">' + n + '</span> student' + (n === 1 ? '' : 's') + '</span>'; }

  function focusInput(){
    var inp = el.querySelector('.pq-inline');
    if(inp){
      try {
        inp.focus({ preventScroll: true });
        if(typeof inp.setSelectionRange === 'function'){
          var len = (inp.value || '').length;
          inp.setSelectionRange(len, len);
        }
      } catch(x){ inp.focus(); }
    }
  }

  function render(){
    var curInp = state.adv && el.querySelector('.pq-inline'), hadFocus = !!curInp && document.activeElement === curInp;
    var idxs = selection(), selMask = E.maskOf(idxs), some = idxs.length > 0, open = state.open || !some, plain = state.ops.length > 1 && state.ops.every(function(o){ return o.op === 'add'; });
    var still = render.was === open; render.was = open;   // the blocks drop in when the chooser opens, not at every tap
    el.innerHTML = '<div class="wb' + (still ? ' wb-still' : '') + '"><div class="wb-bar">' +
      (!some && !state.adv ? '<h2 class="wb-ask">' + esc(opts.ask || 'Whose day?') + '</h2>'
        : plain ? '<div class="wb-pills">' + state.ops.map(function(o, i){ var u = E.UNIT_BY_ID[o.id]; return '<button class="wb-pill" data-drop="' + i + '" aria-label="Take out ' + esc(u.label) + '">' + esc(u.label) + '<span>&#10005;</span></button>'; }).join('') + '</div><span class="bk-says" style="margin:0">' + countSay(idxs.length) + '</span>'
        : '<div class="pk-summary">' + sumHtml(idxs.length, some ? label(idxs) : '') + '</div>') +
      (!some ? '' : open ? '<button class="btn btn-sm btn-primary" data-act="done">Done</button>' : '<button class="btn btn-sm" data-act="change">Change</button><button class="btn btn-sm" data-act="more">+ Add</button>') + '</div>' +
      (!open ? '' : '<div class="wb-open">' + (state.adv ? '<div class="wb-how"><button class="btn btn-sm" data-act="adv">Back to the groups</button></div>' + queryHtml() :
        (some ? '<div class="seg wb-how">' + [['set', 'Switch to'], ['add', 'Add'], ['narrow', 'Keep only'], ['remove', 'Take out']].map(function(m){ return '<button data-mode="' + m[0] + '" class="' + (state.mode === m[0] ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>' : '') +
        '<input class="input wb-find" type="search" placeholder="Find a group: CSE, G4, HS110, NSO" autocomplete="off" value="' + esc(state.find) + '"><div class="wb-list">' + choicesHtml(selMask, idxs) + '</div>') + '</div>') + '</div>';
    if(hadFocus) focusInput();
  }

  var OP_WORDS = { 'in': 1, 'and': 1, 'or': 1, 'not': 1, 'minus': 1, 'plus': 1, 'except': 1, 'also': 1, 'of': 1, 'from': 1, 'students': 1 };

  function qBestMatch(term){
    term = (term || '').trim().toLowerCase();
    if(!term || OP_WORDS[term]) return null;
    if(term === 'all' || term === '*' || term === 'everyone') return E.UNIT_BY_ID['all'];
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    // Exact label match (e.g. "g2", "d1", "nso", "hs111", "cse", "aide")
    var exact = pool.find(function(u){ return u.label.toLowerCase() === term; });
    if(exact) return exact;
    // Match ID suffix (e.g. "grp:G2" -> "g2", "br:CSE" -> "cse", "br:MCB" -> "mcb")
    var idMatch = pool.find(function(u){
      var idParts = u.id.toLowerCase().split(':');
      return idParts[idParts.length - 1] === term;
    });
    if(idMatch) return idMatch;
    // Common synonyms
    if(term === 'mnc') return E.UNIT_BY_ID['br:MCB'];
    if(term === 'aide') return E.UNIT_BY_ID['br:AIDE'];
    return null;
  }

  function parseTextToTokens(raw){
    var s = raw.replace(/\b(and\s+)?also(\s+in)?\b/gi, ' & ')
               .replace(/\bnot\s+in\b/gi, ' - ')
               .replace(/\ball\s+but\b/gi, ' ! ')
               .replace(/\bexcept\b/gi, ' - ')
               .replace(/\bminus\b/gi, ' - ')
               .replace(/\bplus\b/gi, ' + ')
               .replace(/\bor\b/gi, ' + ')
               .replace(/\bin\b/gi, ' & ')
               .replace(/\band\b/gi, ' & ')
               .replace(/\bnot\b/gi, ' ! ')
               .replace(/\b(all|everyone)\b/gi, ' * ');

    var regex = /\(|\)|\+|&|\-|!|\*|[a-zA-Z0-9·_:]+/g;
    var m;
    var tokens = [];
    var trailing = '';
    var allMatches = [];
    while((m = regex.exec(s)) !== null){
      allMatches.push({ tok: m[0], end: regex.lastIndex });
    }

    for(var i=0; i<allMatches.length; i++){
      var tok = allMatches[i].tok;
      if(tok === '(') tokens.push({ t: '(' });
      else if(tok === ')') tokens.push({ t: ')' });
      else if(tok === '+' || tok === '∪') tokens.push({ t: 'op', v: '∪' });
      else if(tok === '&' || tok === '∩') tokens.push({ t: 'op', v: '∩' });
      else if(tok === '-' || tok === '−') tokens.push({ t: 'op', v: '−' });
      else if(tok === '!' || tok === '¬') tokens.push({ t: 'not' });
      else if(tok === '*') tokens.push({ t: 'set', id: 'all' });
      else {
        var match = qBestMatch(tok);
        if(match){
          tokens.push({ t: 'set', id: match.id });
        } else {
          trailing = tok;
        }
      }
    }
    return { tokens: tokens, trailing: trailing };
  }

  function handleOpChar(char, pendingSearch){
    var term = typeof pendingSearch === 'string' ? pendingSearch : state.qSearch;
    if(term && term.trim()){
      var match = qBestMatch(term);
      if(match){
        qInsertSet(match.id);
      }
      state.qSearch = '';
    }
    var curInp = el.querySelector('.pq-inline');
    if(curInp){ curInp.value = ''; curInp.style.width = '2px'; }
    if(char === '*'){
      qInsertSet('all');
    } else if(char === '!'){
      qInsertOperandStart({ t: 'not' }, false);
    } else if(char === '+' || char === '|' || char === '∪'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∪' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∪';
      }
    } else if(char === '&' || char === '∩'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∩' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∩';
      }
    } else if(char === '-' || char === '−'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '−' }]);
      } else {
        qInsertOperandStart({ t: 'not' }, false);
      }
    } else if(char === '('){
      qInsertOperandStart({ t: '(' }, false);
    } else if(char === ')'){
      if(qOpenBeforeCursor() > 0 && qEndsOperand()){
        qPut([{ t: ')' }]);
        if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' });
      }
    }
    state.qSearch = '';
    qChanged();
    focusInput();
  }

  var lastHandled = { t: 0, k: '' };
  function guardedOp(char, pending){
    var now = Date.now();
    if(lastHandled.k === char && (now - lastHandled.t) < 60) return;
    lastHandled = { t: now, k: char };
    handleOpChar(char, pending);
  }

  function updateQueryDisplay(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe);
    var ends = isOperand(effectiveQ[effectiveQ.length - 1]);
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;

    if(!r.error && qOpenParens() === 0){
      state.ops = effectiveQ.length ? [{ op: 'expr', tokens: effectiveQ.slice() }] : [];
      if(opts.onChange) opts.onChange(api.get());
    } else if(!state.q.length && !pendingMatch){
      if(state.ops.length){
        state.ops = [];
        if(opts.onChange) opts.onChange(api.get());
      }
    }

    var resEl = el.querySelector('.pq-result');
    if(resEl){
      var isComp = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
      var solvedStr = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
      var pend = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
      if(pend){
        resEl.className = 'pq-result';
        resEl.innerHTML = 'next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below');
      } else if(r.error){
        resEl.className = 'pq-result pq-err';
        resEl.textContent = r.error;
      } else {
        resEl.className = 'pq-result';
        resEl.innerHTML = '<b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComp ? ' · solved: <b>' + esc(solvedStr) + '</b>' : (r.idxs.length ? ' · ' + esc(solvedStr) : ''));
      }
    }

    var sumEl = el.querySelector('.pk-summary');
    if(sumEl){
      if(!r.error && qOpenParens() === 0 && effectiveQ.length){
        var slv = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var rawT = E.queryText(effectiveQ);
        var lbl = slv && slv !== rawT ? rawT + ' (= ' + slv + ')' : rawT;
        sumEl.innerHTML = sumHtml(r.idxs.length, lbl);
      } else if(!state.q.length && !pendingMatch){
        sumEl.innerHTML = sumHtml(0, '');
      }
    }

    var readEl = el.querySelector('.pq-read');
    if(readEl){
      if(state.q.length){
        var isCompR = state.q.filter(function(t){ return t.t === 'set'; }).length > 1 || state.q.some(function(t){ return t.t === 'not' || t.t === '('; });
        var slvR = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var pendR = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
        var solvedHtmlR = isCompR && !r.error && !pendR ? ' · solves to <b>' + esc(slvR) + '</b>' : '';
        readEl.innerHTML = 'Students in ' + qWords(state.q) + solvedHtmlR;
        readEl.style.display = '';
      } else {
        readEl.style.display = 'none';
      }
    }

    var ops = el.querySelector('.pq-ops');
    if(ops){
      var setDis = function(sel, on){ var b = ops.querySelector(sel); if(b) b.disabled = !on; };
      setDis('[data-qop="∪"]', canOp);
      setDis('[data-qop="∩"]', canOp);
      setDis('[data-qop="−"]', canOp);
      setDis('[data-qop="not"]', canOpen);
      setDis('[data-qop="("]', canOpen);
      setDis('[data-qop=")"]', canClose);
      setDis('[data-qact="left"]', state.qCur > 0);
      setDis('[data-qact="right"]', state.qCur < state.q.length);
      setDis('[data-qact="back"]', state.qCur > 0);
      setDis('[data-qact="clear"]', state.q.length > 0);
    }

    var box = el.querySelector('.pq-sugg');
    if(box) box.innerHTML = qSuggest();
  }

  var lastDeleteTime = 0;
  function deleteTokenBeforeInput(){
    var now = Date.now();
    if(now - lastDeleteTime < 15) return;
    lastDeleteTime = now;

    if(state.qCur <= 0) return;
    state.q.splice(state.qCur - 1, 1);
    state.qCur--;

    var inp = el.querySelector('.pq-inline');
    if(!inp){ qChanged(); return; }

    var prevNode = inp.previousElementSibling;
    if(prevNode && !prevNode.classList.contains('pq-start')){
      prevNode.remove();
    }
    var exprEl = el.querySelector('.pq-expr');
    if(exprEl){
      var btns = exprEl.querySelectorAll('button[data-qidx]');
      for(var i=0; i<btns.length; i++){ btns[i].setAttribute('data-qidx', i); }
    }
    updateQueryDisplay();
  }

  function preventBlur(e){
    if(e.target.classList && e.target.classList.contains('pq-search')) return;
    var btn = e.target.closest && e.target.closest('.pq-sugg button, .pq-ops button, .pq-expr button, .pq-expr, .pq-start');
    if(btn){
      e.preventDefault();
    }
  }
  el.addEventListener('pointerdown', preventBlur);
  el.addEventListener('mousedown', preventBlur);

  el.addEventListener('click', function(e){
    // a click in the query box but not on a piece (the empty space after it) puts the cursor at the end, like a text field
    var box = e.target.closest && e.target.closest('.pq-expr');
    if(box && !e.target.closest('button')){
      if(e.target.classList && e.target.classList.contains('pq-search')) return;   // typing in the inline search
      state.qCur = state.q.length; render(); focusInput(); return;
    }
    var t = e.target.closest && e.target.closest('button');
    if(!t || !el.contains(t)) return;
    if(t.hasAttribute('data-mode')){ state.mode = t.getAttribute('data-mode'); render(); return; }
    if(t.hasAttribute('data-drop')){ state.past.push(state.ops.slice()); state.ops.splice(+t.getAttribute('data-drop'), 1); changed(); return; }
    if(t.hasAttribute('data-qset')){ qInsertSet(t.getAttribute('data-qset')); state.qSearch = ''; qChanged(); focusInput(); return; }
    if(t.hasAttribute('data-qop')){
      var v = t.getAttribute('data-qop');
      if(v === '(' || v === 'not') qInsertOperandStart(v === 'not' ? { t: 'not' } : { t: '(' }, false);
      else if(v === ')'){ qPut([{ t: ')' }]); if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
      else qPut([{ t: 'op', v: v }]);
      qChanged(); focusInput(); return;
    }
    var qa = t.getAttribute('data-qact');
    if(t.hasAttribute('data-qidx')){
      var idx = +t.getAttribute('data-qidx');
      var rect = t.getBoundingClientRect();
      var isLeft = false;
      if(typeof e.clientX === 'number' && e.clientX > 0 && rect.width > 0){
        var mid = rect.left + rect.width / 2;
        isLeft = (e.clientX < mid);
      }
      state.qCur = isLeft ? idx : (idx + 1);
      render();
      focusInput();
      return;
    }
    if(t.hasAttribute('data-qat')){
      state.qCur = Math.max(0, Math.min(state.q.length, +t.getAttribute('data-qat')));
      render();
      focusInput();
      return;
    }
    if(qa === 'left'){ if(state.qCur > 0) state.qCur--; render(); focusInput(); return; }
    if(qa === 'right'){ if(state.qCur < state.q.length) state.qCur++; render(); focusInput(); return; }
    if(qa === 'back'){ deleteTokenBeforeInput(); return; }
    if(qa === 'clear'){ state.q = []; state.qCur = 0; qChanged(); focusInput(); return; }
    var act = t.getAttribute('data-act');
    if(act === 'adv'){ state.adv = !state.adv; if(!state.adv){ state.q = []; state.qCur = 0; state.qSearch = ''; } paint(); if(state.adv) focusInput(); return; }
    if(act === 'change' || act === 'more'){ state.mode = act === 'more' ? 'add' : 'set'; state.open = true; state.find = ''; paint(); return; }
    if(act === 'done'){ state.open = false; state.adv = false; state.find = ''; paint(); return; }
    var id = t.getAttribute('data-unit');
    if(!id) return;
    var mode = state.mode;
    // In Add mode, tapping a chip that's already fully in takes it back out — a plain toggle.
    if(mode === 'add' && t.classList.contains('on')) mode = 'remove';
    if(!state.ops.length) mode = 'set';
    apply(mode, id);
  });
  // the set search only refreshes its own suggestions (a full re-render would drop the keyboard focus)
  el.addEventListener('input', function(e){
    if(e.target.classList && e.target.classList.contains('wb-find')){ state.find = e.target.value; var now = selection(); el.querySelector('.wb-list').innerHTML = choicesHtml(E.maskOf(now), now); return; }
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = e.target.value;
    var hasOp = /[+&*!(\)\-∪∩−¬]/.test(val) || /\b(in|and|or|not|minus|plus|except|all|everyone|also)\b/i.test(val);
    if(hasOp){
      var parsed = parseTextToTokens(val);
      if(parsed.tokens.length){
        qPut(parsed.tokens);
        state.qSearch = parsed.trailing;
        e.target.value = parsed.trailing;
        e.target.style.width = parsed.trailing ? (parsed.trailing.length + 0.5) + 'ch' : '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    // Space after a valid set name immediately turns it into a pill
    if(/\s+$/.test(val)){
      var trimmed = val.trim();
      var match = qBestMatch(trimmed);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    state.qSearch = val;
    e.target.style.width = val ? (val.length + 0.5) + 'ch' : '2px';
    updateQueryDisplay();
  });
  el.addEventListener('focusout', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = (e.target.value || state.qSearch || '').trim();
    if(val){
      var match = qBestMatch(val);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
      }
    }
  });
  el.addEventListener('beforeinput', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.inputType === 'deleteContentBackward' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    var d = e.data;
    if(d && (d === '+' || d === '&' || d === '-' || d === '*' || d === '!' || d === '(' || d === ')')){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(d, pending);
      return;
    }
  });
  el.addEventListener('keydown', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.key === 'Enter'){
      e.preventDefault();
      var val = (e.target.value || state.qSearch).trim();
      if(val){
        var parsed = parseTextToTokens(val);
        if(parsed.tokens.length){
          qPut(parsed.tokens);
          state.qSearch = parsed.trailing;
          e.target.value = parsed.trailing;
          qChanged();
          focusInput();
          return;
        }
        var match = qBestMatch(val);
        if(match){
          qInsertSet(match.id);
          state.qSearch = '';
          e.target.value = '';
          e.target.style.width = '2px';
          qChanged();
          focusInput();
          return;
        }
      }
      return;
    }
    if((e.key === 'Backspace' || e.keyCode === 8) && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    if(e.key === 'ArrowLeft' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      state.qCur--;
      render();
      focusInput();
      return;
    }
    if(e.key === 'ArrowRight' && !e.target.value && state.qCur < state.q.length){
      e.preventDefault();
      state.qCur++;
      render();
      focusInput();
      return;
    }
    var ch = e.key;
    if(ch === '+' || ch === '&' || ch === '-' || ch === '*' || ch === '!' || ch === '(' || ch === ')'){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(ch, pending);
      return;
    }
  });
  el.addEventListener('toggle', function(e){
    var d = e.target;
    if(d && d.getAttribute && d.getAttribute('data-sec')) openSections[d.getAttribute('data-sec')] = d.open;
  }, true);

  var api = {
    get: function(){ var idxs = selection(); return { ops: state.ops.slice(), idxs: idxs, label: label(idxs) }; },
    set: function(ops){ state.past.push(state.ops.slice()); state.ops = ops.slice(); state.open = !ops.length; state.adv = false; changed(); },
    refresh: render
  };
  render();
  return api;
}

return { mount: mount };
})();

/* Month date picker + day-switch slide, shared by /spectate, /br and the dashboard's Squads panel (spliced in by
   build/splice.py; its styles are build/monthpick.css). Tapping the day bar's date opens a month grid — today ringed, the chosen day filled, holidays and
   no-class days marked, Sunday-first like the dashboard's Month panel — and picking a date jumps there.

   MonthPick.attach({ anchor, getIso, onPick, after })   anchor: the date element; the popup goes right after
                                                        `after` (default: the anchor's .daynav, else its parent).
   Safe to call again on a freshly re-rendered anchor: the page-wide listeners are shared, and pickers whose
   elements have left the page are dropped.
   MonthPick.slide(el, prevIso, iso)              the dashboard's quick day-switch slide (only when the day changed)
*/
(function(){
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(iso){ var p = iso.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function today(){ return isoOf(new Date()); }
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var live = [];                                           // open-able pickers: {pop, anchor, close}
  function prune(){ live = live.filter(function(p){ return p.pop.isConnected; }); }
  document.addEventListener('click', function(e){
    prune();
    live.forEach(function(p){
      if(!p.pop.hidden && e.target.isConnected && !p.pop.contains(e.target) && !p.anchor.contains(e.target)) p.close();
    });
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ prune(); live.forEach(function(p){ if(!p.pop.hidden) p.close(); }); } });

  function attach(opts){
    var anchor = opts.anchor, nav = opts.after || anchor.closest('.daynav') || anchor.parentNode;
    var pop = document.createElement('div');
    pop.className = 'mp-pop'; pop.hidden = true;
    nav.parentNode.insertBefore(pop, nav.nextSibling);
    anchor.classList.add('mp-anchor');
    anchor.setAttribute('role', 'button'); anchor.setAttribute('tabindex', '0');
    anchor.setAttribute('aria-label', 'Pick a date');
    var view = null;                                       // first day of the month on show

    function render(){
      // the page-wide data bundle (engine.js keeps its own DATA private)
      var cal = (typeof THIRTY_DATA !== 'undefined' && THIRTY_DATA.calendar) || {};
      var sel = opts.getIso(), t = today();
      var y = view.getFullYear(), m = view.getMonth();
      var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
      var cells = '';
      for(var i = 0; i < first.getDay(); i++) cells += '<span class="mp-cell mp-blank"></span>';
      for(var d = 1; d <= days; d++){
        var iso = y + '-' + pad(m + 1) + '-' + pad(d);
        var off = (cal.holidays && cal.holidays[iso]) || (cal.noClassDays && cal.noClassDays[iso]);
        var out = (cal.rangeStart && iso < cal.rangeStart) || (cal.rangeEnd && iso > cal.rangeEnd);
        var cls = 'mp-cell' + (iso === t ? ' mp-today' : '') + (iso === sel ? ' mp-sel' : '') + (off ? ' mp-off' : '') +
          (new Date(y, m, d).getDay() === 0 ? ' mp-sun' : '');
        cells += out ? '<span class="' + cls + ' mp-out">' + d + '</span>'
          : '<button type="button" class="' + cls + '" data-mp="' + iso + '"' + (off ? ' title="' + String(off).replace(/"/g, '&quot;') + '"' : '') + '>' + d + '</button>';
      }
      pop.innerHTML =
        '<div class="mp-head"><button type="button" class="mp-nav" data-mp-month="-1" aria-label="Previous month">&#8249;</button>' +
        '<b>' + MONTHS[m] + ' ' + y + '</b>' +
        '<button type="button" class="mp-nav" data-mp-month="1" aria-label="Next month">&#8250;</button></div>' +
        '<div class="mp-grid">' + ['S','M','T','W','T','F','S'].map(function(w){ return '<span class="mp-dow">' + w + '</span>'; }).join('') + cells + '</div>' +
        '<div class="mp-foot"><span><i class="mp-key mp-key-off"></i> no classes</span><button type="button" class="mp-today-btn" data-mp="' + t + '">today</button></div>';
    }
    function open(){ var s = parse(opts.getIso()); view = new Date(s.getFullYear(), s.getMonth(), 1); render(); pop.hidden = false; anchor.classList.add('open'); }
    function close(){ pop.hidden = true; anchor.classList.remove('open'); }

    anchor.addEventListener('click', function(){ pop.hidden ? open() : close(); });
    anchor.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pop.hidden ? open() : close(); } });
    pop.addEventListener('click', function(e){
      // Clicks inside never count as "outside" — a month change re-renders the grid, detaching the button that
      // was clicked, which the document-level handler below would otherwise read as a click outside.
      e.stopPropagation();
      var mv = e.target.closest('[data-mp-month]');
      if(mv){ view = new Date(view.getFullYear(), view.getMonth() + Number(mv.getAttribute('data-mp-month')), 1); render(); return; }
      var b = e.target.closest('[data-mp]');
      if(b){ close(); opts.onPick(b.getAttribute('data-mp')); }
    });
    prune();
    live.push({ pop: pop, anchor: anchor, close: close });
    return { open: open, close: close, refresh: function(){ if(!pop.hidden) render(); } };
  }

  // Same quick slide as the dashboard's day switch: from the right going forward, the left going back.
  function slide(el, prevIso, iso){
    if(!el || !prevIso || prevIso === iso) return;
    el.classList.remove('day-in-next', 'day-in-prev');
    void el.offsetWidth;
    el.classList.add(iso > prevIso ? 'day-in-next' : 'day-in-prev');
  }

  window.MonthPick = { attach: attach, slide: slide };
})();

var MonthPick = window.MonthPick;
/* /spectate — no login. Three views over the shared engine (build/engine.js):
   - Day: "Whose day?" as big blocks (build/picker.js), then that day as blocks (build/dayblocks.js): one per
     thing happening, saying who it is for when only some of them have it, with the time all of them are free between.
   - Find a time: the busy heat-strip, best slots, fully-free days for the same cohort.
   - Rooms: every room on campus (all batches), study-rooms style — free/busy now, until when,
     who's next, the day's timeline; search a room to see its whole schedule. */
(function(){
'use strict';
var E = ENGINE;
var esc = E.escapeHtml;
E.applyTheme();

var state = {
  tab: 'day',
  iso: E.todayISO(),
  sel: { idxs: [], ops: [], label: '' },
  durationMin: 60, days: 14, heatSel: null, lastSlots: null,
  room: { live: true, iso: E.todayISO(), t: null, q: '', filter: 'free', open: null, sort: 'free-long' },
  course: { q: '', filter: 'fresher', open: null, limit: 40 }
};
var picker;

/* ================= tabs ================= */
function setTab(tab, fromUser){
  var changed = state.tab !== tab;
  state.tab = tab;
  Array.prototype.forEach.call(document.querySelectorAll('#tabs .tab'), function(b){ b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
  document.getElementById('cohortLayout').hidden = tab === 'rooms' || tab === 'courses';
  document.getElementById('view-day').hidden = tab !== 'day';
  document.getElementById('view-time').hidden = tab !== 'time';
  document.getElementById('view-courses').hidden = tab !== 'courses';
  document.getElementById('view-rooms').hidden = tab !== 'rooms';
  try { history.replaceState(null, '', '#' + tab); } catch(e){}
  renderActive();
  document.getElementById('tabs').setAttribute('data-at', tab);
  if(fromUser && changed){ var v = document.getElementById('view-' + tab); if(v){ v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter'); } }
}
function renderActive(){
  document.getElementById('cohortLayout').classList.toggle('nobody', !state.sel.idxs.length);
  if(state.tab === 'day') renderDay();
  else if(state.tab === 'time') renderTime();
  else if(state.tab === 'courses') renderCourses();
  else renderRooms();
}

/* ================= Day ================= */
function renderDay(){
  var iso = state.iso, box = document.getElementById('dayView'), idxs = state.sel.idxs; if(!idxs.length){ box.innerHTML = ''; return; }
  document.getElementById('dayDate').innerHTML = esc(E.dateLabel(iso)) + ' <span class="mp-caret">&#9662;</span>'; document.getElementById('todayBtn').hidden = iso === E.todayISO();
  document.getElementById('weekStrip').innerHTML = BLOCKS.week(idxs, iso);
  var d = E.cohortDay(idxs, iso), many = idxs.length > 1, now = iso === E.todayISO() ? E.nowMinutes() : null, c = E.contactsFor(idxs);
  var html = d.notes.map(BLOCKS.note).join('');
  if(!d.timeline.length && !d.untimed.length) html += '<div class="bk-none"><b>Nothing on this day</b><p>' + (many ? 'All of them are free.' : 'Free all day.') + '</p></div>';
  else html += BLOCKS.day(d, {
    block: function(r){ return BLOCKS.block(r, { many: many, now: now, roomAttr: function(it){ return 'data-room="' + esc(it.venue) + '" data-t="' + (it.sMin == null ? 600 : it.sMin) + '" role="button" tabindex="0"'; }, extra: (r.item.source === 'overlay' ? '<span class="bk-tag">Just changed</span>' : '') + E.seatListHtml(r, esc) }); },
    after: function(s){ return s.free.length && s.free.length < idxs.length ? '<p class="bk-rest">Free: ' + esc(s.freeLabel.join(' + ')) + ' (' + s.free.length + ')</p>' : ''; },
    gap: function(w){ return '<div class="bk-gap"><span>' + (many ? 'Everyone is free ' : 'Free ') + BLOCKS.span(w[0], w[1]) + '</span><button class="bk-do" data-free="' + w[0] + '">Free rooms then</button></div>'; }
  });
  box.innerHTML = html; BLOCKS.land(box, iso + '|' + idxs.join());
  var names = function(l){ return l.map(function(r){ return r.name; }).join(', '); };
  document.getElementById('contacts').textContent = (c.brs.length && c.brs.length <= 8 ? 'Branch reps: ' + c.brs.map(function(b){ return names(b.reps) + ' (' + E.bshort(b.branch) + ' ' + b.group + ')'; }).join(', ') + '. ' : '') +
    (c.verifiers.length && c.verifiers.length <= 6 ? 'Timetable checked by ' + c.verifiers.map(function(v){ return v.name + ' (' + E.bshort(v.branch) + (v.group ? ' ' + v.group : '') + ')'; }).join(', ') + '.' : '');
}

/* ================= Find a time ================= */
var HOUR_START = E.HOUR_START, HOUR_END = E.HOUR_END;
function isoRange(){
  var out = [];
  for(var i=0;i<state.days;i++) out.push(E.addDaysISO(E.todayISO(), i));
  return out;
}
function mealAt(iso, h){ return E.mealTagForHour(iso, h); }
function busyCount(students, iso, ws, we){
  var n = 0;
  students.forEach(function(s){ if(E.overlaps(E.busyIntervals(s, iso), ws, we)) n++; });
  return n;
}
function renderTime(){
  var idxs = state.sel.idxs;
  var strip = document.getElementById('heatStrip'), axis = document.getElementById('heatAxis');
  if(!idxs.length){
    strip.innerHTML = '<div class="empty-hint">Choose who first.</div>';
    axis.innerHTML = ''; document.getElementById('heatDetail').innerHTML = '';
    document.getElementById('slotResults').innerHTML = ''; document.getElementById('bestDays').innerHTML = '';
    return;
  }
  var students = idxs.map(function(i){ return E.ROSTER[i]; });
  var isoList = isoRange();
  var labels = [];
  for(var h=HOUR_START; h<HOUR_END; h++) labels.push('<span class="heat-axis-cell">' + (h > 12 ? h - 12 : h) + '</span>');
  axis.innerHTML = '<div class="heat-row"><span class="heat-row-label"></span><span class="heat-row-cells">' + labels.join('') + '</span></div>';
  strip.innerHTML = isoList.map(function(iso){
    var cells = [];
    for(var h=HOUR_START; h<HOUR_END; h++){
      var pct = students.length ? busyCount(students, iso, h*60, h*60+60) / students.length : 0;
      var lvl = pct === 0 ? 0 : pct < 0.25 ? 1 : pct < 0.5 ? 2 : pct < 0.75 ? 3 : 4;
      var meal = mealAt(iso, h);
      var sel = state.heatSel && state.heatSel.iso === iso && state.heatSel.hour === h;
      cells.push('<span class="heat-cell h' + lvl + (meal ? ' meal' : '') + (sel ? ' sel' : '') + '" data-iso="' + iso + '" data-hour="' + h + '" title="' +
        E.dateLabel(iso) + ' ' + E.toHHMM(h*60) + ' · ' + Math.round(pct*100) + '% busy' + (meal ? ' · ' + meal : '') + '"></span>');
    }
    return '<div class="heat-row"><span class="heat-row-label">' + E.dateLabel(iso) + '</span><span class="heat-row-cells">' + cells.join('') + '</span></div>';
  }).join('');
  renderHeatDetail(students);
  renderSlots(students, isoList);
  renderBestDays(students, isoList);
}
function renderHeatDetail(students){
  var el = document.getElementById('heatDetail');
  if(!state.heatSel){ el.innerHTML = ''; return; }
  var iso = state.heatSel.iso, ws = state.heatSel.hour*60, we = ws + 60;
  var busy = busyCount(students, iso, ws, we), free = students.length - busy;
  var pct = students.length ? Math.round(free/students.length*100) : 0;
  var freeRooms = E.ALL_VENUES.filter(function(v){ var st = E.venueStatus(v.key, iso, ws); return st.free && (st.until == null || st.until >= we); });
  el.innerHTML = '<b>' + esc(E.dateLabel(iso)) + ', ' + E.toHHMM(ws) + ' – ' + E.toHHMM(we) + '</b><br>' +
    '<span class="pct pct-' + (pct >= 90 ? 'hi' : pct >= 60 ? 'mid' : 'lo') + '" style="margin-left:0">' + free + '/' + students.length + ' free · ' + pct + '%</span> ' +
    (mealAt(iso, state.heatSel.hour) ? '<span class="muted">· ' + mealAt(iso, state.heatSel.hour) + ' hour</span>' : '') + '<br>' +
    freeRooms.length + ' rooms free the whole hour: ' + freeRooms.slice(0, 8).map(function(v){ return '<span class="row-where link" style="margin-left:0;margin-right:8px;white-space:normal" data-room-at="' + esc(v.name) + '">' + esc(v.name) + '</span>'; }).join(' ') +
    (freeRooms.length > 8 ? '<a href="#rooms" class="muted" data-rooms-at="1">+' + (freeRooms.length - 8) + ' more →</a>' : '');
}
function renderSlots(students, isoList){
  var el = document.getElementById('slotResults');
  // 8 AM – 9 PM, and among equally-free slots prefer ones that don't eat into a mess meal.
  var results = E.findSlots(students, isoList, state.durationMin, 8*60, 21*60, 15);
  var mealHit = function(r){ return E.mealWindows(r.iso).some(function(w){ return Math.max(w.s, r.ws) < Math.min(w.e, r.we); }) ? 1 : 0; };
  results.forEach(function(r){ r.meal = mealHit(r); });
  results.sort(function(a, b){ return (b.pct - a.pct) || (a.meal - b.meal) || (a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : a.ws - b.ws); });
  var out = E.diversifySlots(results, 8, 2);
  state.lastSlots = out; el.setAttribute('data-n', out.length);
  if(!out.length){ el.innerHTML = '<div class="empty-hint">No time works. Try a shorter one, or look further ahead.</div>'; return; }
  el.innerHTML = out.map(function(s){
    return '<button class="' + (s.pct >= .9 ? '' : s.pct >= .6 ? 'mid' : 'lo') + '" data-slot="' + s.iso + '|' + s.ws + '"><small>' + esc(E.dateLabel(s.iso)) + '</small><b>' + BLOCKS.span(s.ws, s.we) + '</b><small>' +
      (s.free === s.total ? (s.total === 1 ? 'Free' : 'Everyone is free') : s.free + ' of ' + s.total + ' are free') + (s.meal ? ', in a mess hour' : '') + '</small></button>';
  }).join('');
}
function renderBestDays(students, isoList){
  var el = document.getElementById('bestDays');
  var cal = E.DATA.calendar;
  var days = isoList.filter(function(iso){ return !students.some(function(s){ return E.busyIntervals(s, iso).length; }); });
  if(!days.length){ el.innerHTML = '<div class="empty-hint">None in that time.</div>'; return; }
  el.innerHTML = days.map(function(iso){
    var label = (cal.holidays && cal.holidays[iso]) || (cal.noClassDays && cal.noClassDays[iso]) || 'nothing scheduled';
    return '<div class="slot-row"><span class="slot-date">' + E.dateLabel(iso) + '</span><span class="muted">' + esc(label) + '</span></div>';
  }).join('');
}

/* ================= Rooms ================= */
function roomTime(){
  if(state.room.live){ state.room.iso = E.todayISO(); state.room.t = E.nowMinutes(); }
  return { iso: state.room.iso, t: state.room.t };
}
function syncRoomInputs(){
  var at = roomTime();
  document.getElementById('roomDate').value = at.iso;
  var sel = document.getElementById('roomTime');
  var rounded = Math.floor(at.t / 30) * 30;
  if(!sel.querySelector('option[value="' + rounded + '"]')) rounded = 480;
  sel.value = String(state.room.live ? rounded : at.t);
  document.getElementById('roomNowBtn').classList.toggle('btn-primary', state.room.live);
}
// Free/busy ordering, either way round. "Until" for a free room = when it next gets booked (end of
// day if never); for a busy room = when it frees up.
function roomComparator(mode){
  function freeUntil(st){ return st.until == null ? 9999 : st.until; }
  var byName = function(a, b){ return a.v.name.localeCompare(b.v.name, 'en', { numeric: true }); };
  if(mode === 'name') return byName;
  var freeFirst = mode === 'free-long' || mode === 'free-short';
  return function(a, b){
    if(a.st.free !== b.st.free) return (a.st.free ? -1 : 1) * (freeFirst ? 1 : -1);
    var d;
    if(a.st.free) d = mode === 'free-short' ? freeUntil(a.st) - freeUntil(b.st) : freeUntil(b.st) - freeUntil(a.st);
    else d = mode === 'busy-long' ? b.st.until - a.st.until : a.st.until - b.st.until;
    return d || byName(a, b);
  };
}
function describeStatus(st, t){
  if(st.free){
    if(!st.next) return { pill: 'free', line: 'Free for the rest of the day' };
    var nb = st.next.bookings[0];
    return { pill: 'free', line: 'Free till <b>' + E.toHHMM(st.until) + '</b> · then ' + esc(nb.code) + ' <span class="muted">(' + esc(nb.who) + ')</span>' };
  }
  var cur = st.current[0];
  var rest = st.next ? ' · free ' + E.toHHMM(st.until) + '–' + E.toHHMM(st.next.s) : ' · free after';
  return { pill: 'busy', line: '<b>' + esc(cur.code) + '</b> ' + esc(cur.title !== cur.code ? cur.title : '') + ' <span class="muted">(' + esc(cur.who) + ')</span><br>till <b>' + E.toHHMM(st.until) + '</b>' + (st.next ? rest : '') };
}
// Where each room is, nearest to most first-year classes first. The last one holds rooms the college hasn't placed.
var BLOCK = [['LHC, ground floor', 'LHC ground', '#2f86e0', 'lhc'], ['LHC, upstairs', 'LHC upstairs', '#1f9a6b', 'lhc1'], ['SAB, ground floor', 'SAB ground', '#d8432f', 'sab'], ['SAB, upstairs', 'SAB upstairs', '#e0458c', 'saba'], ['Computer Science', 'CS', '#7d4fd0', 'cse'], ['Electrical', 'Electrical', '#d9650b', 'ee'], ['Mechanical', 'Mechanical', '#0f8f8a', 'me'], ['Chemistry', 'Chemistry', '#b8389a', 'chem'], ['Big halls', 'Big halls', '#b07a00', 'senate'], ['Elsewhere', 'Elsewhere', '#46558f', '']];   // name, short name, colour, its picture on the campus
function blockOf(v){ var n = v.name.toUpperCase(); return /(SRC|LHC)[- ]?1\d\d/.test(n) ? 1 : /SRC|LHC|^M-?[1-6]\b/.test(n) ? 0 : /SENATE|AUDI/.test(n) ? 8 : /^S-?0|\bB-?004\b|KHORANA/.test(n) ? 2 : /^S-?[1-9]|\bSAB\b/.test(n) ? 3 : /^CS[- ]?(\d|SH|LAB)/.test(n) ? 4 : /^EE-?(\d|SH)/.test(n) ? 5 : /^ME-?(\d|SH)/.test(n) ? 6 : /^CY-?(\d|SH)/.test(n) ? 7 : 9; }
function renderRooms(){
  var at = roomTime();
  syncRoomInputs();
  var q = state.room.q.trim().toLowerCase();
  var rows = E.ALL_VENUES.map(function(v){ return { v: v, st: E.venueStatus(v.key, at.iso, at.t) }; });
  var freeCount = rows.filter(function(r){ return r.st.free; }).length;
  var list = rows.filter(function(r){
    if(q) return (r.v.name + ' ' + r.v.desc + ' ' + r.v.key).toLowerCase().indexOf(q) !== -1;
    return state.room.filter === 'all' || r.st.free;
  });
  list.sort(roomComparator(state.room.sort));
  if(q && list.length === 1) state.room.open = list[0].v.key;
  document.getElementById('roomsSummary').innerHTML = '<b>' + freeCount + '</b> of ' + rows.length + ' rooms free · ' +
    esc(E.dateLabel(at.iso)) + ', ' + E.toHHMM(at.t) + (state.room.live ? ' (now)' : '') + (q ? ' · ' + list.length + ' match' + (list.length === 1 ? '' : 'es') : '');
  var ticks = '<div class="tl-ticks"><span>8 AM</span><span>11</span><span>2 PM</span><span>5</span><span>9 PM</span></div>';
  var card = function(r){
    var d = describeStatus(r.st, at.t), open = state.room.open === r.v.key, about = r.v.desc.replace(/^S\. ?RadhaKrishnan Complex \(LHC\) \u2014 |^Classroom of /g, '').replace(/^Classroom of /, '').replace(/^(\d+) Capacity.*$/, '$1 seats');
    return '<div class="room-card' + (open ? ' expanded' : '') + '" data-key="' + r.v.key + '"><div class="room-top"><span class="room-name">' + esc(r.v.name) + (/^\d+ seats$/.test(about) ? ' <small>' + about + '</small>' : '') + '</span><span class="pill ' + d.pill + '">' + d.pill + '</span></div>' +
      '<div class="room-line">' + d.line + '</div>' + E.timelineBar(r.st.blocks, { at: at.t, from: 480, to: 1260, blockClass: function(b){ return b.bookings.every(function(x){ return x.batch === 'other'; }) ? 'other' : ''; } }) +
      (open ? ticks + '<div class="room-detail">' + roomDetail(r.v, at) + '</div>' : '') + '</div>';
  };
  // One card for each building, so the rooms near you are together.
  var by = {}, order = [], first = state.room.sort === 'free-long' || state.room.sort === 'name';
  list.forEach(function(r){ var k = blockOf(r.v); if(!by[k]){ by[k] = []; order.push(k); } by[k].push(r); });
  if(first) order.sort(function(a, b){ return a - b; });
  var cards = order.map(function(k){ var f = by[k].filter(function(r){ return r.st.free; }).length; return '<section class="deck-card block" style="--b:' + BLOCK[k][2] + '"><header>' + (BLOCK[k][3] ? '<i data-view="' + BLOCK[k][3] + '|' + Math.floor(Math.max(0, at.t) / 15) * 15 + '"></i>' : '') + '<h3>' + BLOCK[k][0] + '</h3><b>' + f + ' free</b></header>' + by[k].map(card).join('') + '</section>'; });
  DECK.keep(document.getElementById('view-rooms'), function(){
    document.getElementById('roomGrid').innerHTML = !list.length ? '<div class="empty-hint">' + (q ? 'No room matches \u201c' + esc(state.room.q) + '\u201d.' : 'Every room is booked at this time.') + '</div>' :
      (order.length > 1 ? '<div class="deck-tabs">' + order.map(function(k, i){ return '<button class="chip" style="--b:' + BLOCK[k][2] + '" data-card="rooms|' + i + '">' + BLOCK[k][1] + '</button>'; }).join('') + '</div>' : '') +
      DECK.html('rooms', '', cards);
  });
  document.dispatchEvent(new CustomEvent('thirty:views')); renderLeaderboard();
}
function roomDetail(v, at){
  var bookings = E.venueOccupancy(at.iso)[v.key] || [];
  var html = '<div class="eyebrow">' + esc(E.dateLabel(at.iso)) + '</div>';
  html += bookings.length ? bookings.map(function(b){
    return '<div class="room-book' + (at.iso === E.todayISO() && b.e <= E.nowMinutes() ? ' past' : '') + '"><span class="t">' + E.toHHMM(b.s) + ' – ' + E.toHHMM(b.e) + '</span>' +
      '<span><b>' + esc(b.code) + '</b> ' + esc(b.title !== b.code ? b.title : '') + ' <span class="muted">· ' + esc(b.who) + '</span>' + (b.movedFrom ? ' <span class="muted">(moved here from ' + esc(b.movedFrom) + ')</span>' : '') + '</span></div>';
  }).join('') : '<div class="empty-hint">Nothing booked this day.</div>';
  html += '<div class="room-week">';
  for(var i=1;i<=6;i++){
    var iso = E.addDaysISO(at.iso, i);
    html += '<div><div class="room-week-day">' + esc(E.dateLabel(iso)) + '</div>' + E.timelineBar(E.venueBlocks(v.key, iso), { mini: true, from: 480, to: 1260 }) + '</div>';
  }
  return html + '</div>';
}
function renderLeaderboard(){
  var el = document.getElementById('leaderboard');
  if(!el.closest('details').open) return;
  var isoList = [];
  for(var i=0;i<7;i++) isoList.push(E.addDaysISO(E.todayISO(), i));
  var board = E.venueLoadLeaderboard(isoList).slice(0, 10);
  var max = board.length ? board[0].minutes : 1;
  el.innerHTML = board.map(function(b){
    return '<div class="lb-row"><span class="lb-name">' + esc(b.venue.name) + '</span><span class="lb-track"><span class="lb-bar" style="width:' + Math.max(4, Math.round(b.minutes/max*100)) + '%"></span></span><span class="lb-hrs">' + (b.minutes/60).toFixed(1) + 'h</span></div>';
  }).join('');
}
function openRoomsAt(name, iso, t){
  state.room.live = false; state.room.iso = iso; state.room.t = t;
  state.room.q = name || ''; document.getElementById('roomSearch').value = state.room.q;
  state.room.open = name ? E.venueKey(name) : null;
  setTab('rooms');
}

/* ================= Courses ================= */
// "Next" for every course, sorted soonest-first — courses meeting right now on top. Computed once
// per render; the engine caches each date's per-student days, so this stays quick.
function courseRows(){
  var today = E.todayISO(), now = E.nowMinutes();
  return E.COURSES.map(function(c){
    var nx = E.nextCourseSession(c.code, today, now, 14);
    var key = nx ? (nx.ongoing ? -1 : (E.isoToDate(nx.iso) - E.isoToDate(today)) / 864e5 * 1440 + nx.session.s) : 1e9;
    return { c: c, next: nx, key: key };
  }).sort(function(a, b){ return a.key - b.key || (a.c.code < b.c.code ? -1 : 1); });
}
function relDay(iso){
  var d = Math.round((E.isoToDate(iso) - E.isoToDate(E.todayISO())) / 864e5);
  return d === 0 ? 'today' : d === 1 ? 'tomorrow' : E.dateLabel(iso);
}
function renderCourses(){
  var cs = state.course;
  var q = cs.q.trim().toLowerCase();
  var rows = courseRows().filter(function(r){
    var c = r.c;
    if(!q && cs.filter === 'fresher' && !c.fresher) return false;   // a search looks through all of them
    if(!q && cs.filter === 'other' && !c.other) return false;
    if(!q) return true;
    return (c.code + ' ' + (c.title || '') + ' ' + (c.instructor || '')).toLowerCase().indexOf(q) !== -1;
  });
  if(q && rows.length === 1) cs.open = rows[0].c.code;
  var ongoing = rows.filter(function(r){ return r.next && r.next.ongoing; }).length;
  document.getElementById('coursesSummary').innerHTML = '<b>' + rows.length + '</b> course' + (rows.length === 1 ? '' : 's') +
    (ongoing ? ' · <b>' + ongoing + '</b> in session right now' : '');
  var shown = rows.slice(0, cs.limit);
  document.getElementById('courseMore').hidden = rows.length <= cs.limit;
  document.getElementById('courseList').innerHTML = shown.length ? shown.map(courseCardHtml).join('') :
    '<div class="empty-hint">No course matches “' + esc(cs.q) + '”.</div>';
}
function courseCardHtml(r){
  var c = r.c, nx = r.next, open = state.course.open === c.code;
  var tag = c.fresher && c.other ? '<span class="tag-batch fresher">2026 + others</span>' : c.fresher ? '<span class="tag-batch fresher">2026 batch</span>' : '<span class="tag-batch">other batches</span>';
  var next = '';
  if(nx){
    var ss = nx.session;
    next = '<div class="course-next' + (nx.ongoing ? ' now' : '') + '">' + (nx.ongoing ? '<b>On now</b> till ' + E.toHHMM(ss.e) : 'Next <b>' + esc(relDay(nx.iso)) + ' ' + E.toHHMM(ss.s) + '</b>') +
      (ss.venue ? ' @ ' + esc(ss.venue) : '') + (ss.label && ss.label !== 'other batches' ? ' <span class="muted">· ' + esc(ss.label) + '</span>' : '') + '</div>';
  } else next = '<div class="course-next muted">No session in the next two weeks' + (c.floated ? '' : ' — not floated') + '</div>';
  var meta = [c.instructor, c.students ? c.students + ' students' : null].filter(Boolean).join(' · ');
  var html = '<div class="course-card' + (open ? ' expanded' : '') + '" data-course="' + c.code + '">' +
    '<div class="course-top"><span class="course-code">' + esc(c.code) + '</span>' + tag + '</div>' +
    (c.title ? '<div class="course-title">' + esc(c.title) + '</div>' : '') +
    (meta ? '<div class="course-meta">' + esc(meta) + '</div>' : '') + next;
  if(open) html += courseDetailHtml(c);
  return html + '</div>';
}
function courseDetailHtml(c){
  var pattern = E.courseWeekPattern(c.code);
  var html = '<div class="course-detail">';
  if(pattern.length){
    html += '<div class="eyebrow">usual week</div><div class="course-pattern" style="margin:0 0 10px;">' + pattern.map(function(p){
      return '<span>' + p.wd.slice(0, 3) + ' ' + E.toHHMM(p.s) + (p.kind ? ' ' + p.kind : '') + (p.venues.length ? ' · ' + esc(p.venues.slice(0, 3).join(', ')) + (p.venues.length > 3 ? ' +' + (p.venues.length - 3) : '') : '') + '</span>';
    }).join('') + '</div>';
  }
  html += '<div class="eyebrow">next 7 days</div>';
  var any = false;
  for(var d=0; d<7; d++){
    var iso = E.addDaysISO(E.todayISO(), d);
    var list = E.courseSessions(c.code, iso);
    if(!list.length) continue;
    any = true;
    html += '<div class="course-day"><div class="course-day-head">' + esc(E.dateLabel(iso)) + (d === 0 ? ' · today' : '') + '</div>' + list.map(function(ss){
      var badge = ss.source === 'override' ? '<span class="row-badge override">one-off</span>' : ss.source === 'overlay' ? '<span class="row-badge live">live update</span>' : '';
      var title = ss.title && ss.title !== c.title ? esc(ss.title) + ' ' : '';
      return '<div class="course-sess"><span class="t">' + E.toHHMM(ss.s) + ' – ' + E.toHHMM(ss.e) + '</span><span>' + title +
        (ss.venue ? '<span class="row-where link" style="margin-left:0" data-room="' + esc(ss.venue.split(',')[0]) + '" data-iso="' + iso + '" data-t="' + ss.s + '">@ ' + esc(ss.venue) + '</span>' : '') +
        ' <span class="muted">· ' + esc(ss.label || '') + '</span>' + badge +
        (ss.movedFrom ? ' <span class="muted">(moved from ' + esc(ss.movedFrom) + ')</span>' : '') +
        (ss.note ? ' <span class="muted">“' + esc(ss.note) + '”</span>' : '') + '</span></div>';
    }).join('') + '</div>';
  }
  if(!any) html += '<div class="empty-hint">No sessions in the next 7 days.</div>';
  var takers = c.fresher ? E.courseTakers(c.code) : [];
  html += '<div class="course-actions">' +
    (takers.length ? '<button class="btn btn-sm" data-course-day="' + c.code + '">See their day → (' + takers.length + ' students)</button>' : '') +
    '<button class="btn btn-sm" data-course-close="1">Close</button></div>';
  return html + '</div>';
}
function openCourseCohort(code){
  var takers = E.courseTakers(code);
  var id = 'course:' + code;
  E.UNIT_BY_ID[id] = { id: id, idxs: takers, mask: E.maskOf(takers), size: takers.length, label: code + ' students' };
  // Land on the day it next meets, not an empty Sunday.
  var nx = E.nextCourseSession(code, E.todayISO(), 0, 14);
  state.iso = nx ? nx.iso : E.todayISO();
  picker.set([{ op: 'add', id: id }]);
  setTab('day');
}

/* ================= init ================= */
function init(){
  E.mountThemeSwitcher(document.getElementById('themeSwitch'));
  picker = PICKER.mount(document.getElementById('picker'), {
    query: true,   // the set-query builder (∪ ∩ − ¬, brackets)
    onChange: function(sel){ state.sel = sel; state.heatSel = null; renderActive(); }
  });
  var opts = [];
  for(var m=7*60; m<=22*60; m+=30) opts.push('<option value="' + m + '">' + E.toHHMM(m) + '</option>');
  document.getElementById('roomTime').innerHTML = opts.join('');

  document.getElementById('tabs').addEventListener('click', function(e){
    var b = e.target.closest('.tab'); if(b) setTab(b.getAttribute('data-tab'), true);
  });
  // Tap the date for a month picker (build/monthpick.js).
  MonthPick.attach({ anchor: document.getElementById('dayDate'), getIso: function(){ return state.iso; },
    onPick: function(iso){ state.iso = iso; renderDay(); } });
  document.getElementById('view-day').addEventListener('keydown', function(e){ if((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-room]')){ e.preventDefault(); e.target.click(); } });
  document.getElementById('view-day').addEventListener('click', function(e){
    var day = e.target.closest('[data-pick]'); if(day){ state.iso = day.getAttribute('data-pick'); renderDay(); return; }
    if(e.target.closest('[data-go]')){ setTab('time', true); return; }
    var gap = e.target.closest('[data-free]'); if(gap){ openRoomsAt('', state.iso, +gap.getAttribute('data-free')); return; }
    var nav = e.target.closest('[data-day]');
    if(nav){
      var v = nav.getAttribute('data-day');
      state.iso = v === 'today' ? E.todayISO() : E.addDaysISO(state.iso, +v);
      renderDay(); return;
    }
    var room = e.target.closest('[data-room]');
    if(room){
      var item = room.getAttribute('data-room');
      openRoomsAt(E.venueNameFor(item), state.iso, +room.getAttribute('data-t'));
    }
  });
  document.getElementById('view-time').addEventListener('click', function(e){
    var cell = e.target.closest('.heat-cell[data-iso]');
    if(cell){ state.heatSel = { iso: cell.getAttribute('data-iso'), hour: +cell.getAttribute('data-hour') }; renderTime(); return; }
    var r = e.target.closest('[data-room-at]');
    if(r && state.heatSel){ openRoomsAt(r.getAttribute('data-room-at'), state.heatSel.iso, state.heatSel.hour*60); return; }
    var more = e.target.closest('[data-rooms-at]');
    if(more && state.heatSel){ e.preventDefault(); openRoomsAt('', state.heatSel.iso, state.heatSel.hour*60); }
  });
  [['longSeg', 'min', 'durationMin'], ['withinSeg', 'days', 'days']].forEach(function(o){ var seg = document.getElementById(o[0]); seg.addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return; state[o[2]] = +b.getAttribute('data-' + o[1]); Array.prototype.forEach.call(seg.children, function(x){ x.classList.toggle('on', x === b); }); renderTime(); BLOCKS.land(document.getElementById('slotResults'), state.durationMin + '|' + state.days);
  }); });
  document.getElementById('slotResults').addEventListener('click', function(e){ var b = e.target.closest('[data-slot]'); if(b){ var x = b.getAttribute('data-slot').split('|'); openRoomsAt('', x[0], +x[1]); } });
  document.getElementById('copySummaryBtn').addEventListener('click', function(){
    var s = state.lastSlots && state.lastSlots[0];
    if(!s) return;
    var say = function(x){ return E.dateLabel(x.iso) + ', ' + BLOCKS.span(x.ws, x.we) + ' (' + (x.free === x.total ? 'everyone in ' + state.sel.label + ' is free' : x.free + ' of ' + x.total + ' in ' + state.sel.label + ' are free') + ')'; }, alt = state.lastSlots[1];
    var text = 'How about ' + say(s) + '?' + (alt ? ' Or ' + say(alt) + '.' : '');
    try { navigator.clipboard.writeText(text); } catch(err){}
    var hint = document.getElementById('copyHint'); hint.textContent = 'Copied: ' + text; hint.style.display = 'block';
  });

  document.getElementById('courseSearch').addEventListener('input', function(e){ state.course.q = e.target.value; state.course.limit = 40; if(!e.target.value) state.course.open = null; renderCourses(); });
  document.getElementById('courseFilter').addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    state.course.filter = b.getAttribute('data-f'); state.course.limit = 40;
    Array.prototype.forEach.call(this.querySelectorAll('button'), function(x){ x.classList.toggle('on', x === b); });
    renderCourses();
  });
  document.getElementById('courseMore').addEventListener('click', function(){ state.course.limit += 60; renderCourses(); });
  document.getElementById('courseList').addEventListener('click', function(e){
    var day = e.target.closest('[data-course-day]');
    if(day){ openCourseCohort(day.getAttribute('data-course-day')); return; }
    var room = e.target.closest('[data-room]');
    if(room){ openRoomsAt(E.venueNameFor(room.getAttribute('data-room')), room.getAttribute('data-iso'), +room.getAttribute('data-t')); return; }
    if(e.target.closest('[data-course-close]')){ state.course.open = null; renderCourses(); return; }
    var card = e.target.closest('.course-card');
    if(!card || card.classList.contains('expanded')) return;
    state.course.open = card.getAttribute('data-course');
    renderCourses();
    var el = document.querySelector('.course-card.expanded');
    if(el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  DECK.watch(document.getElementById('view-rooms'));
  document.getElementById('roomSearch').addEventListener('input', function(e){ state.room.q = e.target.value; if(!e.target.value) state.room.open = null; renderRooms(); });
  document.getElementById('roomFilter').addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    state.room.filter = b.getAttribute('data-f');
    Array.prototype.forEach.call(this.querySelectorAll('button'), function(x){ x.classList.toggle('on', x === b); });
    renderRooms();
  });
  document.getElementById('roomSort').addEventListener('change', function(e){
    state.room.sort = e.target.value;
    // Busy-first is pointless while only free rooms are listed.
    if(/^busy/.test(state.room.sort) && state.room.filter === 'free'){
      state.room.filter = 'all';
      Array.prototype.forEach.call(document.querySelectorAll('#roomFilter button'), function(x){ x.classList.toggle('on', x.getAttribute('data-f') === 'all'); });
    }
    renderRooms();
  });
  document.getElementById('roomNowBtn').addEventListener('click', function(){ state.room.live = true; renderRooms(); });
  document.getElementById('roomDate').addEventListener('change', function(e){ if(e.target.value){ state.room.live = false; state.room.iso = e.target.value; if(state.room.t == null) state.room.t = 600; renderRooms(); } });
  document.getElementById('roomTime').addEventListener('change', function(e){ state.room.live = false; state.room.t = +e.target.value; renderRooms(); });
  document.getElementById('roomGrid').addEventListener('click', function(e){
    var card = e.target.closest('.room-card'); if(!card) return;
    var k = card.getAttribute('data-key');
    state.room.open = state.room.open === k ? null : k;
    renderRooms();
  });
  document.querySelector('details.lb').addEventListener('toggle', renderLeaderboard);
  setInterval(function(){ if(state.tab === 'rooms' && state.room.live) renderRooms(); }, 60000);

  var initial = (location.hash || '').replace('#', '');
  setTab(['day', 'time', 'courses', 'rooms'].indexOf(initial) !== -1 ? initial : 'day');
}

// Test hook for build/verify_all.js (Node, no DOM): the engine plus the names the older spectate
// tests use. venueOccupancyForDate's bookings also carry `subject` (= code) for those tests.
window.__spectate = {
  ENGINE: E, DATA: E.DATA, ALL_VENUES: E.ALL_VENUES, venueKey: E.venueKey, HOUR_START: E.HOUR_START, HOUR_END: E.HOUR_END,
  busyIntervalsForStudent: E.busyIntervals, findSlots: E.findSlots, diversifySlots: E.diversifySlots,
  freeVenuesAt: E.freeVenuesAt, mealTagForHour: E.mealTagForHour, venueLoadLeaderboard: E.venueLoadLeaderboard,
  busyVenuesAt: function(iso, ws, we){
    return E.busyVenuesAt(iso, ws, we).map(function(b){ return { venue: b.venue, occupants: b.occupants.map(function(o){ return Object.assign({ subject: o.code }, o); }) }; });
  },
  venueOccupancyForDate: function(iso){
    var occ = E.venueOccupancy(iso), out = {};
    Object.keys(occ).forEach(function(k){ out[k] = occ[k].map(function(o){ return Object.assign({ subject: o.code }, o); }); });
    return out;
  }
};

// Live BR corrections (build/live_overlay_bridge.js) — same re-render as the dashboard does.
document.addEventListener('thirty:overlay', function(){
  E.setOverlay(window.__liveOverlay || []);
  renderActive();
});
document.addEventListener('DOMContentLoaded', init);
// ready: let the boot splash (build/splash.html) go — runs after init, listeners fire in registration order
document.addEventListener('DOMContentLoaded', function(){ if(typeof window !== 'undefined' && window.__bootDone) window.__bootDone(); });
})();

},
br: function(document, window, history, location, ENGINE, MODS){
'use strict';
/* Cards side by side instead of a long page, for the block home page and the boxes inside it (Free rooms, Courses). Styles: build/deck.css.
   A deck is a row of cards you swipe, with names above it to jump to one. */
var DECK = (function(){
'use strict';
function calm(){ return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches; }
function turns(id){ return '<span class="deck-turn"><button data-turn="' + id + '|-1" aria-label="Back" hidden>&#8249;</button><button data-turn="' + id + '|1" aria-label="More" hidden>&#8250;</button></span>'; }
function html(id, title, cards, more){ more = more || {};   // more: cls, at (the card to start on), quiet (no title)
  return '<div class="deck-head">' + (title ? '<h2>' + title + '</h2>' : '<span></span>') + turns(id) + '</div><div class="deck' + (more.cls ? ' ' + more.cls : '') + '" data-deck="' + id + '" data-at="' + (more.at || 0) + '" tabindex="0" role="group" aria-label="' + (title || 'Cards') + '">' + cards.join('') + '</div>'; }
function all(root){ return Array.prototype.slice.call(root.querySelectorAll('[data-deck]')); }
function named(root, id){ return all(root).filter(function(d){ return d.getAttribute('data-deck') === id; })[0]; }
function edge(d, c){ return c.offsetLeft - d.firstElementChild.offsetLeft; }
function where(d){ var best = 0, far = 1e9; Array.prototype.forEach.call(d.children, function(c, i){ var x = Math.abs(edge(d, c) - d.scrollLeft); if(x < far){ far = x; best = i; } }); return best; }
function go(d, i){ var c = d.children[Math.max(0, Math.min(d.children.length - 1, i))]; if(c) d.scrollTo({ left: edge(d, c), behavior: calm() ? 'auto' : 'smooth' }); }
function fit(root, d){
  var id = d.getAttribute('data-deck'), room = d.scrollWidth - d.clientWidth, h = 0; d.previousElementSibling.classList.toggle('still', room < 6);
  Array.prototype.forEach.call(root.querySelectorAll('[data-turn]'), function(b){ var t = b.getAttribute('data-turn').split('|'); if(t[0] !== id) return; b.hidden = room < 6; b.disabled = t[1] < 0 ? d.scrollLeft < 6 : d.scrollLeft > room - 6; });
  // As tall as the cards in view, so a long one further along leaves no gap here.
  if(d.clientWidth) Array.prototype.forEach.call(d.children, function(c){ var x = edge(d, c) - d.scrollLeft; if(x > -c.offsetWidth * .5 && x < d.clientWidth - c.offsetWidth * .5) h = Math.max(h, c.offsetHeight); }); if(h) d.style.height = h + 'px';
}
function fitAll(root){ all(root).forEach(function(d){ fit(root, d); }); }
// Repaints a page and leaves every deck where it was; a new one starts on its own card.
function keep(root, paint){
  var at = {}; all(root).forEach(function(d){ at[d.getAttribute('data-deck')] = d.scrollLeft; }); paint();
  all(root).forEach(function(d){ var id = d.getAttribute('data-deck'), c = d.children[+d.getAttribute('data-at')], x = id in at ? at[id] : c ? edge(d, c) : 0; if(Math.abs(d.scrollLeft - x) > 1) d.scrollLeft = x; fit(root, d); });
}
function watch(root){
  root.addEventListener('scroll', function(e){ var d = e.target; if(d.getAttribute && d.getAttribute('data-deck') && !d.__f) d.__f = requestAnimationFrame(function(){ d.__f = 0; fit(root, d); }); }, true);
  root.addEventListener('click', function(e){
    var b = e.target.closest('[data-turn], [data-card]'); if(!b) return; var turn = b.getAttribute('data-turn'), t = (turn || b.getAttribute('data-card')).split('|'), d = named(root, t[0]); if(!d) return;
    if(!turn) return go(d, +t[1]);
    var w = d.children[1] ? edge(d, d.children[1]) : d.clientWidth, n = Math.max(1, Math.floor((d.clientWidth + 12) / w)); go(d, where(d) + n * t[1]);
  });
  addEventListener('resize', function(){ fitAll(root); });
}
return { html: html, keep: keep, fit: fitAll, watch: watch };
})();

/* A day drawn as blocks, shared by /spectate and /br (spliced in after build/engine.js; its styles are build/dayblocks.css):
   the week strip, one block per thing happening, the free time between, and the movement of all of it. */
var BLOCKS = (function(){
'use strict';
var E = ENGINE, esc = E.escapeHtml;
function calm(){ return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches; }
// Repaints something and lets its height glide to the new one.
function morph(el, paint){
  var h0 = el.offsetHeight; paint(); var h1 = el.offsetHeight;
  if(!el.animate || calm() || !h0 || Math.abs(h1 - h0) < 4) return;
  el.style.overflow = 'hidden';
  var a = el.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 260, easing: 'cubic-bezier(.3,.9,.4,1)' }), end = function(){ el.style.overflow = ''; };
  a.onfinish = end; a.oncancel = end;
}
// The blocks fall into place: only when it is another day or other people, not every time the page repaints.
function land(el, key){
  if(el.__key === key) return; el.__key = key; if(calm()) return;
  el.classList.remove('bk-fresh'); void el.offsetWidth; el.classList.add('bk-fresh');
  clearTimeout(el.__t); el.__t = setTimeout(function(){ el.classList.remove('bk-fresh'); }, 1000);
}
var dots = {}, dotsFor = null;
// The colours of what these students have on a day.
function colours(idxs, iso){
  var v = E.overlayVersion(), key = iso + '|' + idxs.join(); if(dotsFor !== v){ dots = {}; dotsFor = v; } if(dots[key]) return dots[key];
  var had = {}, l = []; idxs.forEach(function(i){ E.studentDay(E.ROSTER[i], iso).items.forEach(function(it){ var c = E.baseCode(it.subject) || it.title; if(it.sMin != null && !had[c]){ had[c] = 1; l.push({ s: it.sMin, c: it.color }); } }); });
  return dots[key] = l.sort(function(a, b){ return a.s - b.s; }).map(function(x){ return x.c; });
}
// Seven days as blocks. changed(iso): whether something was changed on that day.
function week(idxs, iso, changed){
  var off = (E.isoToDate(iso).getDay() + 6) % 7, h = '', t = E.todayISO();
  for(var i = 0; i < 7; i++){
    var d = E.addDaysISO(iso, i - off), l = colours(idxs, d), ch = changed && changed(d);
    h += '<button data-pick="' + d + '" class="' + (d === t ? 'today' : '') + (ch ? ' changed' : '') + '" aria-pressed="' + (d === iso) + '" aria-label="' + esc(E.dateLabel(d)) + (ch ? ', changed' : '') + '"><small>' + 'MTWTFSS'[i] + '</small><b>' + +d.slice(8) + '</b><span>' + l.slice(0, 8).map(function(c){ return '<i style="--c:' + c + '"></i>'; }).join('') + '</span></button>';
  }
  return h;
}
function clock(m){ var p = E.toHHMM(m).split(' '); return '<time><b>' + p[0] + '</b><small>' + p[1] + '</small></time>'; }
function span(a, b){ var x = E.toHHMM(a), y = E.toHHMM(b); return (x.slice(-2) === y.slice(-2) ? x.slice(0, -3) : x) + '\u2009\u2013\u2009' + y; }
function named(it){ return String(it.title).replace(/^[A-Z]{2,3}\d{3} \u2014 /, ''); }
// A room name may wrap between words, never inside one ("SRC-005" stays whole).
function room(v){ return esc(v).split(' ').map(function(w){ return '<span class="nw">' + w + '</span>'; }).join(' '); }
// "Everyone" goes unsaid: the label is there to point out what only some of the picked students have.
function who(label){ var t = label.join(' + '); return t === 'everyone selected' ? '' : '<span class="bk-who">' + esc(t) + '</span>'; }
/* One block. o: { many, tag: 'button', attr, cls, extra (html after the place), now (minutes, when the day is today) } */
function block(r, o){
  var it = r.item, tag = o.tag || 'div', st = o.now == null || it.sMin == null ? '' : it.eMin <= o.now ? ' past' : it.sMin <= o.now ? ' on' : '', name = named(it);
  return '<' + tag + ' class="bk' + st + (o.cls ? ' ' + o.cls : '') + '" style="--c:' + it.color + '" ' + (o.attr || '') + '><span class="bk-main">' + (o.many ? who(r.label) : '') +
    '<b class="bk-what">' + esc(name) + '</b>' + (it.code && it.code !== name && name.indexOf(it.code) !== 0 && !(o.many && r.label.join() === it.code) ? '<small class="bk-code">' + esc(it.code) + '</small>' : '') +
    (it.venueMovedFrom ? '<small>Moved from ' + esc(it.venueMovedFrom) + '</small>' : '') + '</span><span class="bk-at">' + (it.venue ? '<span class="bk-room"' + (o.roomAttr ? ' ' + o.roomAttr(it) : '') + '>' + room(it.venue) + '</span>' : '') + '<span>' + (it.eMin != null ? 'till ' + E.toHHMM(it.eMin) : esc(it.rawTime || '')) + '</span>' + (st === ' on' ? '<em>Now</em>' : '') + '</span>' +
    (o.extra ? '<span class="bk-extra">' + o.extra + '</span>' : '') + '</' + tag + '>';
}
/* The whole day in order of time. d: ENGINE.cohortDay's answer. o.row(r) gives a block's options, o.gap(w) what stands in a free stretch,
   o.after(slot) html under a slot, o.gone(r) a taken-out class (or '' to leave it out). */
function day(d, o){
  var l = [], n = 0, put = function(s, k, h){ if(h) l.push({ s: s, k: k, h: h }); };
  d.timeline.forEach(function(s){ put(s.sMin, 1, clock(s.sMin) + '<div class="bk-lane">' + s.rows.map(function(r){ return o.block(r) + ''; }).join('') + '</div>' + (o.after ? o.after(s) : '')); });
  d.together.forEach(function(w){ put(w[0], 2, o.gap ? o.gap(w) : ''); });
  (d.hidden || []).forEach(function(r){ var h = o.gone && o.gone(r); if(h) put(r.item.sMin == null ? 1440 : r.item.sMin, 0, (r.item.sMin == null ? '<time></time>' : clock(r.item.sMin)) + '<div class="bk-lane">' + h + '</div>'); });
  l.sort(function(a, b){ return a.s - b.s || a.k - b.k; });
  if(d.untimed.length) l.push({ s: 1441, k: 1, h: '<time><small>No time yet</small></time><div class="bk-lane">' + d.untimed.map(o.block).join('') + '</div>' });
  return l.map(function(x){ return '<div class="bk-slot' + (x.k === 2 ? ' bk-free' : '') + '" style="--i:' + Math.min(n++, 12) + '">' + x.h + '</div>'; }).join('');
}
// Small pictures made of squares, in the colour of the words beside them.
function icon(rows){ var p = ''; rows.forEach(function(r, y){ r.split('').forEach(function(q, x){ if(q === '#') p += 'M' + x + ' ' + y + 'h1v1h-1z'; }); }); return '<svg class="bk-icon" viewBox="0 0 ' + rows[0].length + ' ' + rows.length + '" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="' + p + '"/></svg>'; }
// A day's own notes, as sentences.
function note(t){ return '<p class="bk-says">' + esc(/^[a-z]/.test(t) ? 'This day ' + t + '.' : t.replace(/ \u2014 no class(es)?$/, ': no classes.')) + '</p>'; }
return { note: note, morph: morph, land: land, week: week, clock: clock, span: span, named: named, room: room, who: who, block: block, day: day, icon: icon, calm: calm };
})();

/* Whose day: the group chooser shared by /spectate and /br (spliced in after build/dayblocks.js). It asks one question with the groups as
   big blocks: tap one and it folds to that name. "Add" puts more beside it. Everything rarer (divisions, branches, lab batches, HS sections,
   keeping only some, a query of sets) waits under "More ways to choose". Every choice comes from the data itself.
   Exposes PICKER.mount(el, opts): { universe, initial, ask, query, onChange }. */
var PICKER = (function(){
'use strict';
var E = ENGINE;
var esc = E.escapeHtml;

function mount(el, opts){
  opts = opts || {};
  var universe = opts.universe || null;         // idxs a BR is limited to (their branch), or null
  var uniMask = universe ? E.maskOf(universe) : null;
  var state = { ops: (opts.initial || []).slice(), mode: 'set', open: !(opts.initial || []).length, find: '', past: [], q: [], qCur: 0, qSearch: '' };   // qCur: cursor position in the query (0 = before the first piece)   // q: the set query being built (opts.query)
  var openSections = {};
  // Advanced mode (opts.query): the set-query builder instead of the chip sections; asked for each time
  state.adv = false;

  function partOf(u){ return uniMask ? E.intersect(u.idxs, uniMask) : u.idxs; }
  function visible(u){ return partOf(u).length > 0; }
  function selection(){ return E.evalSelection(state.ops, universe); }
  function label(idxs){
    if(!idxs.length) return 'nobody yet';
    if(state.ops.length === 1 && state.ops[0].op === 'expr'){
      var solved = E.describe(idxs, universe).join(' + ');
      var raw = E.queryText(state.ops[0].tokens);
      return solved && solved !== raw ? raw + ' (= ' + solved + ')' : raw;
    }
    return E.describe(idxs, universe).join(' + ');
  }

  /* ---- set query builder (opts.query): built only with buttons; the search box just finds a set to add ---- */
  // everything works at the cursor (state.qCur), so a "(" can go in front of what is already there and a ")" after it
  function qBefore(){ return state.q[state.qCur - 1]; }
  function qAfter(){ return state.q[state.qCur]; }
  function isOperand(t){ return !!t && (t.t === 'set' || t.t === ')'); }
  function startsOperand(t){ return !!t && (t.t === 'set' || t.t === '(' || t.t === 'not'); }
  function qOpenParens(){ var n = 0; state.q.forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qOpenBeforeCursor(){ var n = 0; state.q.slice(0, state.qCur).forEach(function(t){ if(t.t === '(') n++; else if(t.t === ')') n--; }); return n; }
  function qEndsOperand(){ return isOperand(qBefore()); }
  function qPut(list){ state.q.splice.apply(state.q, [state.qCur, 0].concat(list)); state.qCur += list.length; }
  // a set (or a "(" / "¬") placed next to another operand gets joined with ∪ on that side — visible, ⌫ removes it
  function qInsertOperandStart(tk, closesItself){
    var list = [];
    if(qEndsOperand()) list.push({ t: 'op', v: '∪' });
    list.push(tk);
    qPut(list);
    if(closesItself && startsOperand(qAfter())){ state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
  }
  function qInsertSet(id){ qInsertOperandStart({ t: 'set', id: id }, true); }
  // the selection follows the query by itself: whenever it is complete and valid it becomes the selection (cleared query -> nobody)
  function qChanged(){
    var r = E.queryEval(state.q, universe);
    if(!state.q.length){ if(state.ops.length){ state.ops = []; changed(); return; } render(); return; }
    if(!r.error && qOpenParens() === 0){ state.ops = [{ op: 'expr', tokens: state.q.slice() }]; changed(); return; }
    render();
  }
  function qSuggest(){
    var term = state.qSearch.trim().toLowerCase();
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    var list = term
      ? pool.filter(function(u){ return (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(term) !== -1; }).slice(0, 24)
      : pool.filter(function(u){ return u.level === 'all' || u.level === 'division' || u.level === 'group' || u.level === 'branch'; });
    if(!list.length) return '<span class="muted">no set matches “' + esc(state.qSearch) + '”</span>';
    return list.map(function(u){ return '<button class="chip" data-qset="' + u.id + '">' + esc(u.label) + ' <span class="n">' + partOf(u).length + '</span></button>'; }).join('');
  }
  function qWords(tokens){
    return tokens.map(function(t){
      if(t.t === 'set'){ var u = E.UNIT_BY_ID[t.id]; return '<b>' + esc(u ? u.label : '?') + '</b>'; }
      if(t.t === 'op') return t.v === '∪' ? ' or ' : t.v === '∩' ? ' and also in ' : ' but not in ';
      if(t.t === 'not') return universe ? 'everyone in your branch except ' : 'everyone except ';
      return t.t === '(' ? '(' : ')';
    }).join('');
  }
  function queryHtml(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe), ends = isOperand(effectiveQ[effectiveQ.length - 1]), open = qOpenParens();
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;
    // the set search lives inside the equation, at the cursor: type a name right where the set will go
    var w = state.qSearch ? (state.qSearch.length + 0.5) + 'ch' : '2px';
    var caret = '<input class="pq-search pq-inline" type="text" value="' + esc(state.qSearch) + '" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:' + w + ';">';
    var expr = state.q.length
      ? (state.qCur === 0 ? caret : '<button class="pq-start" data-qat="0" title="put the cursor at the start"></button>') +
        state.q.map(function(t, i){
          var inner = t.t === 'set' ? esc((E.UNIT_BY_ID[t.id] || {}).label || '?') : (t.t === 'op' ? t.v : t.t === 'not' ? '¬' : t.t);
          return '<button class="' + (t.t === 'set' ? 'pq-tok' : 'pq-sym') + '" data-qidx="' + i + '" title="tap left or right side to place cursor">' + inner + '</button>' + (state.qCur === i + 1 ? caret : '');
        }).join('')
      : caret;
    var btn = function(attr, label, on, title){ return '<button class="btn btn-sm pq-b" ' + attr + (on ? '' : ' disabled') + ' title="' + title + '">' + label + '</button>'; };
    // unfinished is not wrong: while a set or a ")" is still to come, prompt the next step instead of flagging an error
    var pending = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
    var solved = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
    var isComplex = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
    var solvedHtml = isComplex && !r.error && !pending ? ' · solves to <b>' + esc(solved) + '</b>' : '';
    var result = !effectiveQ.length ? '' : pending
      ? '<div class="pq-result">next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below') + '</div>'
      : r.error
      ? '<div class="pq-result pq-err">' + esc(r.error) + '</div>'
      : '<div class="pq-result"><b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComplex ? ' · solved: <b>' + esc(solved) + '</b>' : (r.idxs.length ? ' · ' + esc(solved) : '')) + '</div>';
    return '<div class="pq">' +
      '<div class="pq-hint">Build a group of students: pick a set, then choose how the next one combines with it. Brackets group parts together.</div>' +
      '<div class="pq-expr">' + expr + '</div>' +
      (state.q.length ? '<div class="pq-read">Students in ' + qWords(state.q) + solvedHtml + '</div>' : '') +
      '<div class="pq-ops">' +
        btn('data-qop="∪"', '∪ or', canOp, 'union: in either set') + btn('data-qop="∩"', '∩ and', canOp, 'intersection: in both sets') +
        btn('data-qop="−"', '− not in', canOp, 'difference: in the first, not the second') + btn('data-qop="not"', '¬ all but', canOpen, 'complement: everyone except the next set') +
        btn('data-qop="("', '(', canOpen, 'open a bracket') + btn('data-qop=")"', ')', canClose, 'close a bracket') +
        btn('data-qact="left"', '◀', state.qCur > 0, 'move the cursor left') + btn('data-qact="right"', '▶', state.qCur < state.q.length, 'move the cursor right') +
        btn('data-qact="back"', '⌫', state.qCur > 0, 'remove the piece before the cursor') + btn('data-qact="clear"', 'Clear', state.q.length, 'start over') +
      '</div>' + result +
      '<div class="chips pq-sugg">' + qSuggest() + '</div>' +
    '</div>';
  }
  function apply(op, id){
    state.past.push(state.ops.slice());
    if(op === 'set'){ state.ops = [{ op: 'add', id: id }]; state.open = false; state.find = ''; }
    else state.ops.push({ op: op, id: id });
    changed();
  }
  function changed(){ paint(); if(opts.onChange) opts.onChange(api.get()); }
  function paint(){ BLOCKS.morph(el, render); }

  function chip(u, selMask){
    var part = partOf(u);
    var inCount = 0;
    for(var i=0;i<part.length;i++) if(selMask[part[i]]) inCount++;
    var cls = inCount === part.length && part.length ? ' on' : (inCount ? ' part' : '');
    return '<button class="chip'+cls+'" data-unit="'+u.id+'" title="'+esc(u.sub || '')+'">'+esc(u.label)+
      (u.sub && u.level !== 'branch' && u.level !== 'atom' && u.level !== 'kind' ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      (u.level === 'kind' && u.sub ? ' <span class="sub">'+esc(u.sub)+'</span>' : '')+
      ' <span class="n">'+part.length+'</span></button>';
  }
  // The groups as blocks, each in the colour its cap has everywhere else here.
  var CAPS = ['#ffd21f', '#ff8a1f', '#ea3f2e', '#f0559b', '#8a54d6', '#3b6fe0', '#38aef0', '#12a5a0', '#35b44a', '#a5d03a', '#d9d4f2', '#4a4a66'], LIGHT = [2, 4, 5, 11];
  function big(u, i, selMask){
    var part = partOf(u), n = part.filter(function(x){ return selMask[x]; }).length, g = /^G(\d+)$/.exec(E.ROSTER[part[0]].academicGroup || ''), one = u.level === 'group' || u.level === 'bgroup', k = one && g ? (+g[1] - 1) % 12 : -1;
    var name = universe && u.level !== 'all' && one ? E.ROSTER[part[0]].academicGroup : u.label, say = universe ? '' : u.level === 'group' ? u.sub : '';
    return '<button class="wb-block' + (one ? '' : ' wide') + (n && n === part.length ? ' on' : n ? ' part' : '') + '" data-unit="' + u.id + '" style="--i:' + i + ';--c:' + (k < 0 ? '#46558f' : CAPS[k]) + ';--tk:' + (k < 0 || LIGHT.indexOf(k) >= 0 ? '#fff' : '#1c1b3a') + '"><b>' + esc(name) + '</b><small>' + (say ? esc(say) + '<br>' : '') + part.length + ' students</small></button>';
  }
  // Several names can be the very same students once limited to a BR's branch: each set is offered once, under its first name.
  function distinct(list){ var seen = {}; return list.filter(function(u){ var k = partOf(u).join(','); if(!k || seen[k]) return false; seen[k] = 1; return true; }); }
  function byLevel(l){ return E.UNITS.filter(function(u){ return u.level === l; }); }
  function bigOnes(){ return distinct(universe ? byLevel('branch').concat(byLevel('group')) : byLevel('group').concat([E.UNIT_BY_ID.all])); }
  function setOf(title, hint, units, selMask){
    units = distinct(units); if(!units.length) return '';
    return '<div class="wb-set"><b>' + esc(title) + (hint ? ' <span>' + hint + '</span>' : '') + '</b><div class="chips">' + units.map(function(u){ return chip(u, selMask); }).join('') + '</div></div>';
  }
  function choicesHtml(selMask, idxs){
    var q = state.find.trim().toLowerCase();
    if(q){
      var hit = distinct(E.UNITS.filter(function(u){ return u.level !== 'atom' && (u.label + ' ' + (u.sub || '') + ' ' + (u.family || '')).toLowerCase().indexOf(q) !== -1; }).sort(function(a, b){ return (b.label.toLowerCase().indexOf(q) === 0) - (a.label.toLowerCase().indexOf(q) === 0); })).slice(0, 30);
      return hit.length ? '<div class="chips">' + hit.map(function(u){ return chip(u, selMask); }).join('') + '</div>' : '<p class="bk-says">No group matches that.</p>';
    }
    var fam = {}; E.KINDS.forEach(function(k){ (fam[k.family] = fam[k.family] || []).push(k); });
    return '<div class="wb-grid">' + bigOnes().map(function(u, i){ return big(u, i, selMask); }).join('') + '</div>' +
      '<details class="wb-more" data-sec="more"' + (openSections.more ? ' open' : '') + '><summary>More ways to choose</summary>' +
        (idxs.length ? setOf('Part of who is picked', '', distinct(E.subsetsOf(idxs, universe)).slice(0, 14), selMask) : '') +
        (universe ? '' : setOf('Divisions', '', byLevel('division'), selMask) + setOf('Branches', '', byLevel('branch'), selMask) + setOf('One branch of a shared group', '', byLevel('bgroup'), selMask)) +
        Object.keys(fam).map(function(f){ return setOf(f, '', fam[f], selMask); }).join('') +
        setOf('Smallest blocks', 'as finely as the timetable splits students', E.ATOMS, selMask) +
        (opts.query ? '<button class="btn btn-sm" data-act="adv">Combine groups with and, or, not</button>' : '') +
      '</details>';
  }
  function countSay(n){ return n + ' student' + (n === 1 ? '' : 's'); }
  function sumHtml(n, name){ return '<b class="wb-name">' + esc(n ? name : 'Nobody yet') + '</b><span><span class="pk-count">' + n + '</span> student' + (n === 1 ? '' : 's') + '</span>'; }

  function focusInput(){
    var inp = el.querySelector('.pq-inline');
    if(inp){
      try {
        inp.focus({ preventScroll: true });
        if(typeof inp.setSelectionRange === 'function'){
          var len = (inp.value || '').length;
          inp.setSelectionRange(len, len);
        }
      } catch(x){ inp.focus(); }
    }
  }

  function render(){
    var curInp = state.adv && el.querySelector('.pq-inline'), hadFocus = !!curInp && document.activeElement === curInp;
    var idxs = selection(), selMask = E.maskOf(idxs), some = idxs.length > 0, open = state.open || !some, plain = state.ops.length > 1 && state.ops.every(function(o){ return o.op === 'add'; });
    var still = render.was === open; render.was = open;   // the blocks drop in when the chooser opens, not at every tap
    el.innerHTML = '<div class="wb' + (still ? ' wb-still' : '') + '"><div class="wb-bar">' +
      (!some && !state.adv ? '<h2 class="wb-ask">' + esc(opts.ask || 'Whose day?') + '</h2>'
        : plain ? '<div class="wb-pills">' + state.ops.map(function(o, i){ var u = E.UNIT_BY_ID[o.id]; return '<button class="wb-pill" data-drop="' + i + '" aria-label="Take out ' + esc(u.label) + '">' + esc(u.label) + '<span>&#10005;</span></button>'; }).join('') + '</div><span class="bk-says" style="margin:0">' + countSay(idxs.length) + '</span>'
        : '<div class="pk-summary">' + sumHtml(idxs.length, some ? label(idxs) : '') + '</div>') +
      (!some ? '' : open ? '<button class="btn btn-sm btn-primary" data-act="done">Done</button>' : '<button class="btn btn-sm" data-act="change">Change</button><button class="btn btn-sm" data-act="more">+ Add</button>') + '</div>' +
      (!open ? '' : '<div class="wb-open">' + (state.adv ? '<div class="wb-how"><button class="btn btn-sm" data-act="adv">Back to the groups</button></div>' + queryHtml() :
        (some ? '<div class="seg wb-how">' + [['set', 'Switch to'], ['add', 'Add'], ['narrow', 'Keep only'], ['remove', 'Take out']].map(function(m){ return '<button data-mode="' + m[0] + '" class="' + (state.mode === m[0] ? 'on' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>' : '') +
        '<input class="input wb-find" type="search" placeholder="Find a group: CSE, G4, HS110, NSO" autocomplete="off" value="' + esc(state.find) + '"><div class="wb-list">' + choicesHtml(selMask, idxs) + '</div>') + '</div>') + '</div>';
    if(hadFocus) focusInput();
  }

  var OP_WORDS = { 'in': 1, 'and': 1, 'or': 1, 'not': 1, 'minus': 1, 'plus': 1, 'except': 1, 'also': 1, 'of': 1, 'from': 1, 'students': 1 };

  function qBestMatch(term){
    term = (term || '').trim().toLowerCase();
    if(!term || OP_WORDS[term]) return null;
    if(term === 'all' || term === '*' || term === 'everyone') return E.UNIT_BY_ID['all'];
    var pool = E.UNITS.filter(function(u){ return u.level !== 'atom' && visible(u); });
    // Exact label match (e.g. "g2", "d1", "nso", "hs111", "cse", "aide")
    var exact = pool.find(function(u){ return u.label.toLowerCase() === term; });
    if(exact) return exact;
    // Match ID suffix (e.g. "grp:G2" -> "g2", "br:CSE" -> "cse", "br:MCB" -> "mcb")
    var idMatch = pool.find(function(u){
      var idParts = u.id.toLowerCase().split(':');
      return idParts[idParts.length - 1] === term;
    });
    if(idMatch) return idMatch;
    // Common synonyms
    if(term === 'mnc') return E.UNIT_BY_ID['br:MCB'];
    if(term === 'aide') return E.UNIT_BY_ID['br:AIDE'];
    return null;
  }

  function parseTextToTokens(raw){
    var s = raw.replace(/\b(and\s+)?also(\s+in)?\b/gi, ' & ')
               .replace(/\bnot\s+in\b/gi, ' - ')
               .replace(/\ball\s+but\b/gi, ' ! ')
               .replace(/\bexcept\b/gi, ' - ')
               .replace(/\bminus\b/gi, ' - ')
               .replace(/\bplus\b/gi, ' + ')
               .replace(/\bor\b/gi, ' + ')
               .replace(/\bin\b/gi, ' & ')
               .replace(/\band\b/gi, ' & ')
               .replace(/\bnot\b/gi, ' ! ')
               .replace(/\b(all|everyone)\b/gi, ' * ');

    var regex = /\(|\)|\+|&|\-|!|\*|[a-zA-Z0-9·_:]+/g;
    var m;
    var tokens = [];
    var trailing = '';
    var allMatches = [];
    while((m = regex.exec(s)) !== null){
      allMatches.push({ tok: m[0], end: regex.lastIndex });
    }

    for(var i=0; i<allMatches.length; i++){
      var tok = allMatches[i].tok;
      if(tok === '(') tokens.push({ t: '(' });
      else if(tok === ')') tokens.push({ t: ')' });
      else if(tok === '+' || tok === '∪') tokens.push({ t: 'op', v: '∪' });
      else if(tok === '&' || tok === '∩') tokens.push({ t: 'op', v: '∩' });
      else if(tok === '-' || tok === '−') tokens.push({ t: 'op', v: '−' });
      else if(tok === '!' || tok === '¬') tokens.push({ t: 'not' });
      else if(tok === '*') tokens.push({ t: 'set', id: 'all' });
      else {
        var match = qBestMatch(tok);
        if(match){
          tokens.push({ t: 'set', id: match.id });
        } else {
          trailing = tok;
        }
      }
    }
    return { tokens: tokens, trailing: trailing };
  }

  function handleOpChar(char, pendingSearch){
    var term = typeof pendingSearch === 'string' ? pendingSearch : state.qSearch;
    if(term && term.trim()){
      var match = qBestMatch(term);
      if(match){
        qInsertSet(match.id);
      }
      state.qSearch = '';
    }
    var curInp = el.querySelector('.pq-inline');
    if(curInp){ curInp.value = ''; curInp.style.width = '2px'; }
    if(char === '*'){
      qInsertSet('all');
    } else if(char === '!'){
      qInsertOperandStart({ t: 'not' }, false);
    } else if(char === '+' || char === '|' || char === '∪'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∪' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∪';
      }
    } else if(char === '&' || char === '∩'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '∩' }]);
      } else if(state.qCur > 0 && state.q[state.qCur - 1] && state.q[state.qCur - 1].t === 'op'){
        state.q[state.qCur - 1].v = '∩';
      }
    } else if(char === '-' || char === '−'){
      if(qEndsOperand()){
        qPut([{ t: 'op', v: '−' }]);
      } else {
        qInsertOperandStart({ t: 'not' }, false);
      }
    } else if(char === '('){
      qInsertOperandStart({ t: '(' }, false);
    } else if(char === ')'){
      if(qOpenBeforeCursor() > 0 && qEndsOperand()){
        qPut([{ t: ')' }]);
        if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' });
      }
    }
    state.qSearch = '';
    qChanged();
    focusInput();
  }

  var lastHandled = { t: 0, k: '' };
  function guardedOp(char, pending){
    var now = Date.now();
    if(lastHandled.k === char && (now - lastHandled.t) < 60) return;
    lastHandled = { t: now, k: char };
    handleOpChar(char, pending);
  }

  function updateQueryDisplay(){
    var effectiveQ = state.q.slice();
    var pendingMatch = state.qSearch.trim() ? qBestMatch(state.qSearch) : null;
    if(pendingMatch){
      if(qEndsOperand()){
        effectiveQ.splice(state.qCur, 0, { t: 'op', v: '∪' }, { t: 'set', id: pendingMatch.id });
      } else {
        effectiveQ.splice(state.qCur, 0, { t: 'set', id: pendingMatch.id });
      }
    }
    var r = E.queryEval(effectiveQ, universe);
    var ends = isOperand(effectiveQ[effectiveQ.length - 1]);
    var canOp = ends, canOpen = true, canClose = ends && qOpenBeforeCursor() > 0;

    if(!r.error && qOpenParens() === 0){
      state.ops = effectiveQ.length ? [{ op: 'expr', tokens: effectiveQ.slice() }] : [];
      if(opts.onChange) opts.onChange(api.get());
    } else if(!state.q.length && !pendingMatch){
      if(state.ops.length){
        state.ops = [];
        if(opts.onChange) opts.onChange(api.get());
      }
    }

    var resEl = el.querySelector('.pq-result');
    if(resEl){
      var isComp = effectiveQ.filter(function(t){ return t.t === 'set'; }).length > 1 || effectiveQ.some(function(t){ return t.t === 'not' || t.t === '('; });
      var solvedStr = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
      var pend = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
      if(pend){
        resEl.className = 'pq-result';
        resEl.innerHTML = 'next: ' + (/never closed/.test(r.error) && ends ? 'close the bracket with )' : 'pick a set below');
      } else if(r.error){
        resEl.className = 'pq-result pq-err';
        resEl.textContent = r.error;
      } else {
        resEl.className = 'pq-result';
        resEl.innerHTML = '<b>' + r.idxs.length + '</b> student' + (r.idxs.length === 1 ? '' : 's') + (isComp ? ' · solved: <b>' + esc(solvedStr) + '</b>' : (r.idxs.length ? ' · ' + esc(solvedStr) : ''));
      }
    }

    var sumEl = el.querySelector('.pk-summary');
    if(sumEl){
      if(!r.error && qOpenParens() === 0 && effectiveQ.length){
        var slv = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var rawT = E.queryText(effectiveQ);
        var lbl = slv && slv !== rawT ? rawT + ' (= ' + slv + ')' : rawT;
        sumEl.innerHTML = sumHtml(r.idxs.length, lbl);
      } else if(!state.q.length && !pendingMatch){
        sumEl.innerHTML = sumHtml(0, '');
      }
    }

    var readEl = el.querySelector('.pq-read');
    if(readEl){
      if(state.q.length){
        var isCompR = state.q.filter(function(t){ return t.t === 'set'; }).length > 1 || state.q.some(function(t){ return t.t === 'not' || t.t === '('; });
        var slvR = r.idxs && r.idxs.length ? E.describe(r.idxs, universe).join(' + ') : 'nobody';
        var pendR = r.error && (/ends too early/.test(r.error) || /never closed/.test(r.error));
        var solvedHtmlR = isCompR && !r.error && !pendR ? ' · solves to <b>' + esc(slvR) + '</b>' : '';
        readEl.innerHTML = 'Students in ' + qWords(state.q) + solvedHtmlR;
        readEl.style.display = '';
      } else {
        readEl.style.display = 'none';
      }
    }

    var ops = el.querySelector('.pq-ops');
    if(ops){
      var setDis = function(sel, on){ var b = ops.querySelector(sel); if(b) b.disabled = !on; };
      setDis('[data-qop="∪"]', canOp);
      setDis('[data-qop="∩"]', canOp);
      setDis('[data-qop="−"]', canOp);
      setDis('[data-qop="not"]', canOpen);
      setDis('[data-qop="("]', canOpen);
      setDis('[data-qop=")"]', canClose);
      setDis('[data-qact="left"]', state.qCur > 0);
      setDis('[data-qact="right"]', state.qCur < state.q.length);
      setDis('[data-qact="back"]', state.qCur > 0);
      setDis('[data-qact="clear"]', state.q.length > 0);
    }

    var box = el.querySelector('.pq-sugg');
    if(box) box.innerHTML = qSuggest();
  }

  var lastDeleteTime = 0;
  function deleteTokenBeforeInput(){
    var now = Date.now();
    if(now - lastDeleteTime < 15) return;
    lastDeleteTime = now;

    if(state.qCur <= 0) return;
    state.q.splice(state.qCur - 1, 1);
    state.qCur--;

    var inp = el.querySelector('.pq-inline');
    if(!inp){ qChanged(); return; }

    var prevNode = inp.previousElementSibling;
    if(prevNode && !prevNode.classList.contains('pq-start')){
      prevNode.remove();
    }
    var exprEl = el.querySelector('.pq-expr');
    if(exprEl){
      var btns = exprEl.querySelectorAll('button[data-qidx]');
      for(var i=0; i<btns.length; i++){ btns[i].setAttribute('data-qidx', i); }
    }
    updateQueryDisplay();
  }

  function preventBlur(e){
    if(e.target.classList && e.target.classList.contains('pq-search')) return;
    var btn = e.target.closest && e.target.closest('.pq-sugg button, .pq-ops button, .pq-expr button, .pq-expr, .pq-start');
    if(btn){
      e.preventDefault();
    }
  }
  el.addEventListener('pointerdown', preventBlur);
  el.addEventListener('mousedown', preventBlur);

  el.addEventListener('click', function(e){
    // a click in the query box but not on a piece (the empty space after it) puts the cursor at the end, like a text field
    var box = e.target.closest && e.target.closest('.pq-expr');
    if(box && !e.target.closest('button')){
      if(e.target.classList && e.target.classList.contains('pq-search')) return;   // typing in the inline search
      state.qCur = state.q.length; render(); focusInput(); return;
    }
    var t = e.target.closest && e.target.closest('button');
    if(!t || !el.contains(t)) return;
    if(t.hasAttribute('data-mode')){ state.mode = t.getAttribute('data-mode'); render(); return; }
    if(t.hasAttribute('data-drop')){ state.past.push(state.ops.slice()); state.ops.splice(+t.getAttribute('data-drop'), 1); changed(); return; }
    if(t.hasAttribute('data-qset')){ qInsertSet(t.getAttribute('data-qset')); state.qSearch = ''; qChanged(); focusInput(); return; }
    if(t.hasAttribute('data-qop')){
      var v = t.getAttribute('data-qop');
      if(v === '(' || v === 'not') qInsertOperandStart(v === 'not' ? { t: 'not' } : { t: '(' }, false);
      else if(v === ')'){ qPut([{ t: ')' }]); if(startsOperand(qAfter())) state.q.splice(state.qCur, 0, { t: 'op', v: '∪' }); }
      else qPut([{ t: 'op', v: v }]);
      qChanged(); focusInput(); return;
    }
    var qa = t.getAttribute('data-qact');
    if(t.hasAttribute('data-qidx')){
      var idx = +t.getAttribute('data-qidx');
      var rect = t.getBoundingClientRect();
      var isLeft = false;
      if(typeof e.clientX === 'number' && e.clientX > 0 && rect.width > 0){
        var mid = rect.left + rect.width / 2;
        isLeft = (e.clientX < mid);
      }
      state.qCur = isLeft ? idx : (idx + 1);
      render();
      focusInput();
      return;
    }
    if(t.hasAttribute('data-qat')){
      state.qCur = Math.max(0, Math.min(state.q.length, +t.getAttribute('data-qat')));
      render();
      focusInput();
      return;
    }
    if(qa === 'left'){ if(state.qCur > 0) state.qCur--; render(); focusInput(); return; }
    if(qa === 'right'){ if(state.qCur < state.q.length) state.qCur++; render(); focusInput(); return; }
    if(qa === 'back'){ deleteTokenBeforeInput(); return; }
    if(qa === 'clear'){ state.q = []; state.qCur = 0; qChanged(); focusInput(); return; }
    var act = t.getAttribute('data-act');
    if(act === 'adv'){ state.adv = !state.adv; if(!state.adv){ state.q = []; state.qCur = 0; state.qSearch = ''; } paint(); if(state.adv) focusInput(); return; }
    if(act === 'change' || act === 'more'){ state.mode = act === 'more' ? 'add' : 'set'; state.open = true; state.find = ''; paint(); return; }
    if(act === 'done'){ state.open = false; state.adv = false; state.find = ''; paint(); return; }
    var id = t.getAttribute('data-unit');
    if(!id) return;
    var mode = state.mode;
    // In Add mode, tapping a chip that's already fully in takes it back out — a plain toggle.
    if(mode === 'add' && t.classList.contains('on')) mode = 'remove';
    if(!state.ops.length) mode = 'set';
    apply(mode, id);
  });
  // the set search only refreshes its own suggestions (a full re-render would drop the keyboard focus)
  el.addEventListener('input', function(e){
    if(e.target.classList && e.target.classList.contains('wb-find')){ state.find = e.target.value; var now = selection(); el.querySelector('.wb-list').innerHTML = choicesHtml(E.maskOf(now), now); return; }
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = e.target.value;
    var hasOp = /[+&*!(\)\-∪∩−¬]/.test(val) || /\b(in|and|or|not|minus|plus|except|all|everyone|also)\b/i.test(val);
    if(hasOp){
      var parsed = parseTextToTokens(val);
      if(parsed.tokens.length){
        qPut(parsed.tokens);
        state.qSearch = parsed.trailing;
        e.target.value = parsed.trailing;
        e.target.style.width = parsed.trailing ? (parsed.trailing.length + 0.5) + 'ch' : '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    // Space after a valid set name immediately turns it into a pill
    if(/\s+$/.test(val)){
      var trimmed = val.trim();
      var match = qBestMatch(trimmed);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
        focusInput();
        return;
      }
    }
    state.qSearch = val;
    e.target.style.width = val ? (val.length + 0.5) + 'ch' : '2px';
    updateQueryDisplay();
  });
  el.addEventListener('focusout', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    var val = (e.target.value || state.qSearch || '').trim();
    if(val){
      var match = qBestMatch(val);
      if(match){
        qInsertSet(match.id);
        state.qSearch = '';
        e.target.value = '';
        e.target.style.width = '2px';
        qChanged();
      }
    }
  });
  el.addEventListener('beforeinput', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.inputType === 'deleteContentBackward' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    var d = e.data;
    if(d && (d === '+' || d === '&' || d === '-' || d === '*' || d === '!' || d === '(' || d === ')')){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(d, pending);
      return;
    }
  });
  el.addEventListener('keydown', function(e){
    if(!e.target.classList || !e.target.classList.contains('pq-search')) return;
    if(e.key === 'Enter'){
      e.preventDefault();
      var val = (e.target.value || state.qSearch).trim();
      if(val){
        var parsed = parseTextToTokens(val);
        if(parsed.tokens.length){
          qPut(parsed.tokens);
          state.qSearch = parsed.trailing;
          e.target.value = parsed.trailing;
          qChanged();
          focusInput();
          return;
        }
        var match = qBestMatch(val);
        if(match){
          qInsertSet(match.id);
          state.qSearch = '';
          e.target.value = '';
          e.target.style.width = '2px';
          qChanged();
          focusInput();
          return;
        }
      }
      return;
    }
    if((e.key === 'Backspace' || e.keyCode === 8) && !e.target.value && state.qCur > 0){
      e.preventDefault();
      deleteTokenBeforeInput();
      return;
    }
    if(e.key === 'ArrowLeft' && !e.target.value && state.qCur > 0){
      e.preventDefault();
      state.qCur--;
      render();
      focusInput();
      return;
    }
    if(e.key === 'ArrowRight' && !e.target.value && state.qCur < state.q.length){
      e.preventDefault();
      state.qCur++;
      render();
      focusInput();
      return;
    }
    var ch = e.key;
    if(ch === '+' || ch === '&' || ch === '-' || ch === '*' || ch === '!' || ch === '(' || ch === ')'){
      e.preventDefault();
      var pending = e.target.value;
      e.target.value = '';
      guardedOp(ch, pending);
      return;
    }
  });
  el.addEventListener('toggle', function(e){
    var d = e.target;
    if(d && d.getAttribute && d.getAttribute('data-sec')) openSections[d.getAttribute('data-sec')] = d.open;
  }, true);

  var api = {
    get: function(){ var idxs = selection(); return { ops: state.ops.slice(), idxs: idxs, label: label(idxs) }; },
    set: function(ops){ state.past.push(state.ops.slice()); state.ops = ops.slice(); state.open = !ops.length; state.adv = false; changed(); },
    refresh: render
  };
  render();
  return api;
}

return { mount: mount };
})();

/* Month date picker + day-switch slide, shared by /spectate, /br and the dashboard's Squads panel (spliced in by
   build/splice.py; its styles are build/monthpick.css). Tapping the day bar's date opens a month grid — today ringed, the chosen day filled, holidays and
   no-class days marked, Sunday-first like the dashboard's Month panel — and picking a date jumps there.

   MonthPick.attach({ anchor, getIso, onPick, after })   anchor: the date element; the popup goes right after
                                                        `after` (default: the anchor's .daynav, else its parent).
   Safe to call again on a freshly re-rendered anchor: the page-wide listeners are shared, and pickers whose
   elements have left the page are dropped.
   MonthPick.slide(el, prevIso, iso)              the dashboard's quick day-switch slide (only when the day changed)
*/
(function(){
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(iso){ var p = iso.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function today(){ return isoOf(new Date()); }
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var live = [];                                           // open-able pickers: {pop, anchor, close}
  function prune(){ live = live.filter(function(p){ return p.pop.isConnected; }); }
  document.addEventListener('click', function(e){
    prune();
    live.forEach(function(p){
      if(!p.pop.hidden && e.target.isConnected && !p.pop.contains(e.target) && !p.anchor.contains(e.target)) p.close();
    });
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ prune(); live.forEach(function(p){ if(!p.pop.hidden) p.close(); }); } });

  function attach(opts){
    var anchor = opts.anchor, nav = opts.after || anchor.closest('.daynav') || anchor.parentNode;
    var pop = document.createElement('div');
    pop.className = 'mp-pop'; pop.hidden = true;
    nav.parentNode.insertBefore(pop, nav.nextSibling);
    anchor.classList.add('mp-anchor');
    anchor.setAttribute('role', 'button'); anchor.setAttribute('tabindex', '0');
    anchor.setAttribute('aria-label', 'Pick a date');
    var view = null;                                       // first day of the month on show

    function render(){
      // the page-wide data bundle (engine.js keeps its own DATA private)
      var cal = (typeof THIRTY_DATA !== 'undefined' && THIRTY_DATA.calendar) || {};
      var sel = opts.getIso(), t = today();
      var y = view.getFullYear(), m = view.getMonth();
      var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
      var cells = '';
      for(var i = 0; i < first.getDay(); i++) cells += '<span class="mp-cell mp-blank"></span>';
      for(var d = 1; d <= days; d++){
        var iso = y + '-' + pad(m + 1) + '-' + pad(d);
        var off = (cal.holidays && cal.holidays[iso]) || (cal.noClassDays && cal.noClassDays[iso]);
        var out = (cal.rangeStart && iso < cal.rangeStart) || (cal.rangeEnd && iso > cal.rangeEnd);
        var cls = 'mp-cell' + (iso === t ? ' mp-today' : '') + (iso === sel ? ' mp-sel' : '') + (off ? ' mp-off' : '') +
          (new Date(y, m, d).getDay() === 0 ? ' mp-sun' : '');
        cells += out ? '<span class="' + cls + ' mp-out">' + d + '</span>'
          : '<button type="button" class="' + cls + '" data-mp="' + iso + '"' + (off ? ' title="' + String(off).replace(/"/g, '&quot;') + '"' : '') + '>' + d + '</button>';
      }
      pop.innerHTML =
        '<div class="mp-head"><button type="button" class="mp-nav" data-mp-month="-1" aria-label="Previous month">&#8249;</button>' +
        '<b>' + MONTHS[m] + ' ' + y + '</b>' +
        '<button type="button" class="mp-nav" data-mp-month="1" aria-label="Next month">&#8250;</button></div>' +
        '<div class="mp-grid">' + ['S','M','T','W','T','F','S'].map(function(w){ return '<span class="mp-dow">' + w + '</span>'; }).join('') + cells + '</div>' +
        '<div class="mp-foot"><span><i class="mp-key mp-key-off"></i> no classes</span><button type="button" class="mp-today-btn" data-mp="' + t + '">today</button></div>';
    }
    function open(){ var s = parse(opts.getIso()); view = new Date(s.getFullYear(), s.getMonth(), 1); render(); pop.hidden = false; anchor.classList.add('open'); }
    function close(){ pop.hidden = true; anchor.classList.remove('open'); }

    anchor.addEventListener('click', function(){ pop.hidden ? open() : close(); });
    anchor.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pop.hidden ? open() : close(); } });
    pop.addEventListener('click', function(e){
      // Clicks inside never count as "outside" — a month change re-renders the grid, detaching the button that
      // was clicked, which the document-level handler below would otherwise read as a click outside.
      e.stopPropagation();
      var mv = e.target.closest('[data-mp-month]');
      if(mv){ view = new Date(view.getFullYear(), view.getMonth() + Number(mv.getAttribute('data-mp-month')), 1); render(); return; }
      var b = e.target.closest('[data-mp]');
      if(b){ close(); opts.onPick(b.getAttribute('data-mp')); }
    });
    prune();
    live.push({ pop: pop, anchor: anchor, close: close });
    return { open: open, close: close, refresh: function(){ if(!pop.hidden) render(); } };
  }

  // Same quick slide as the dashboard's day switch: from the right going forward, the left going back.
  function slide(el, prevIso, iso){
    if(!el || !prevIso || prevIso === iso) return;
    el.classList.remove('day-in-next', 'day-in-prev');
    void el.offsetWidth;
    el.classList.add(iso > prevIso ? 'day-in-next' : 'day-in-prev');
  }

  window.MonthPick = { attach: attach, slide: slide };
})();

var MonthPick = window.MonthPick;
const { initializeApp } = MODS['https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js'];
const {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} = MODS['https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js'];
const {
  getFirestore, collection, doc, writeBatch, deleteField, FieldPath, onSnapshot, serverTimestamp
} = MODS['https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js'];

/* /br — Branch Rep live schedule tool.
   It opens on the rep's own group and its next class day (build/engine.js mirrors app3.js's buildDays(), so overrides,
   cancellations, room moves and every other BR's live changes all show), drawn as blocks (build/dayblocks.js). Tapping a
   class asks one thing, "what about it?": another room, another time, or cancelled, with the free rooms and free times
   already looked up. Free stretches of the day carry their own "Add". What is live now is listed beside the day. Every edit is written to Firestore immediately (live for
   students within seconds) and recorded as an undoable step — Undo/Redo up top, or Ctrl/⌘+Z.

   Firestore doc shape (/scheduleOverlay/{id}) is unchanged from the original wizard, plus three
   optional additions every reader understands: scope {type:'entries', entries[], label, branch?},
   hide.startMin (remove one occurrence, not every one that day), temporal.from (recurring "from
   this date on"). */

const firebaseConfig = {
  projectId: "thirtyatrpr",
  appId: "1:179913818545:web:5b9ac08846032badbafd90",
  storageBucket: "thirtyatrpr.firebasestorage.app",
  apiKey: atob("QUl6YVN5QWhCVHNmdVV6X0htc1FJMGl5blVQRVhhbGdTbEJ0c1p3"),
  authDomain: "thirtyatrpr.firebaseapp.com",
  messagingSenderId: "179913818545"
};
const fbApp = initializeApp(firebaseConfig);
const auth = getAuth(fbApp);
const db = getFirestore(fbApp);

var E = ENGINE;
var DATA = E.DATA;
var esc = E.escapeHtml;
var CREATOR_ENTRY = '2026AIB1099';
E.applyTheme();
E.mountThemeSwitcher(document.getElementById('themeSwitch'));

/* ================= permissions ================= */
// Mirrors merge.py's BATCH_REPS (and firestore.rules' brBranch()).
var BR_BRANCH = {};
(DATA.batchReps || []).forEach(function(r){ r.reps.forEach(function(entry){ BR_BRANCH[entry] = r.branch; }); });
var me = null; // {entry, name, isCreator, branch}
function canWriteScope(scope){
  if(!me || !scope) return false;
  if(me.isCreator) return true;
  return scope.type === 'all' || scope.branch === me.branch;
}

/* ================= scopes ================= */
function allIdxs(){ return E.UNIT_BY_ID['all'].idxs; }
function idxsWhere(fn){ var out = []; E.ROSTER.forEach(function(s, i){ if(fn(s)) out.push(i); }); return out; }
// The tidiest scope that names exactly these students: everyone, a branch, a branch+group, or
// (anything else) an explicit entry list with a human label. A list inside one branch also
// carries `branch`, which is what the Firestore rules check for BRs.
function compileScope(idxs){
  if(idxs.length === E.N) return { type: 'all' };
  var s0 = E.ROSTER[idxs[0]];
  var oneBranch = idxs.every(function(i){ return E.ROSTER[i].branch === s0.branch; });
  if(oneBranch){
    if(E.sameSet(idxs, E.UNIT_BY_ID['br:' + s0.branch].idxs)) return { type: 'branch', branch: s0.branch };
    if(idxs.every(function(i){ return E.ROSTER[i].academicGroup === s0.academicGroup; })){
      var bg = idxsWhere(function(s){ return s.branch === s0.branch && s.academicGroup === s0.academicGroup; });
      if(E.sameSet(idxs, bg)) return { type: 'group', branch: s0.branch, group: s0.academicGroup };
    }
  }
  return { type: 'entries', entries: idxs.map(function(i){ return E.ROSTER[i].entry; }),
    label: E.describe(idxs).join(' + '), branch: oneBranch ? s0.branch : null };
}
function studentsOfScope(scope){ return idxsWhere(function(s){ return E.overlayScopeMatches(scope, s); }); }
function scopeLabel(scope){
  if(!scope) return '?';
  if(scope.type === 'all') return 'everyone';
  if(scope.type === 'branch') return E.bshort(scope.branch);
  if(scope.type === 'group') return E.bshort(scope.branch) + '·' + scope.group;
  return scope.label || (scope.entries ? scope.entries.length + ' students' : '?');
}
function temporalFor(choice, iso){
  if(choice === 'weekly') return { type: 'recurring', weekday: E.weekdayNameOf(iso), from: iso };
  if(choice === 'week'){ var w = E.weekRange(iso); return { type: 'week', start: w.start, end: w.end }; }
  return { type: 'date', date: iso };
}
function temporalChoiceOf(t){ return !t ? 'date' : t.type === 'recurring' ? 'weekly' : t.type === 'week' ? 'week' : 'date'; }
function minToInput(m){ return String(Math.floor(m/60)).padStart(2, '0') + ':' + String(m%60).padStart(2, '0'); }
function inputToMin(v){ if(!v) return null; var p = v.split(':'); return (+p[0])*60 + (+p[1]); }
function people(scope){ var n = studentsOfScope(scope).length; return (scope.type === 'all' ? 'the whole batch' : scopeLabel(scope)) + ' (' + n + (n === 1 ? ' student)' : ' students)'); }
function onDays(t){ return !t ? '' : t.type === 'date' ? 'on ' + E.dateLabel(t.date) : t.type === 'week' ? 'in the week of ' + E.dateLabel(t.start) : 'every ' + t.weekday + (t.from ? ' from ' + E.dateLabel(t.from) : ''); }
function summarizeDoc(d){
  var s = d.show, h = d.hide, b = s || h, tail = ' ' + esc(onDays(b.temporal)), at = function(m){ return m == null ? '' : ' at ' + E.toHHMM(m); };
  if(h && s) return '<b>' + esc(h.subject) + '</b>' + (h.startMin != null && h.startMin !== s.startMin ? ' moves from ' + E.toHHMM(h.startMin) + ' to ' + BLOCKS.span(s.startMin, s.endMin) : at(s.startMin) + ' is changed') + (s.venue ? ', in ' + esc(s.venue) : '') + tail;
  if(h) return '<b>' + esc(h.subject) + '</b>' + at(h.startMin) + ' is cancelled' + tail;
  return '<b>' + esc(s.title || s.subject) + '</b> is added, ' + BLOCKS.span(s.startMin, s.endMin) + (s.venue ? ' in ' + esc(s.venue) : '') + tail;
}

/* ================= live data ================= */
var overlay = [];
var COL = collection(db, 'scheduleOverlay');
// Students read one document, /scheduleNow/now = { docs: { id: change }, last: id }, so an opening costs one read. Each save
// writes the change and its copy there in one batch; firestore.rules refuses a save where the two differ.
var NOW = doc(db, 'scheduleNow', 'now');
function saveChange(ref, data){
  var b = writeBatch(db), at = new FieldPath('docs', ref.id), docs = {};
  if(data) b.set(ref, data); else b.delete(ref);
  docs[ref.id] = data || deleteField();
  b.set(NOW, { docs: docs, last: ref.id }, { mergeFields: [at, 'last'] });
  return b.commit().then(function(){ if(E.nudge) E.nudge(); });
}
onSnapshot(DATA.term ? NOW : COL, { includeMetadataChanges: true }, function(snap){
  if(snap.metadata.fromCache && !overlay.length) return;   // no connection yet: not the same as no changes
  var all = snap.docs ? null : snap.exists() && snap.data().docs || {};
  overlay = (all ? Object.keys(all).map(function(id){ return Object.assign({ id: id }, all[id]); }) : snap.docs.map(function(d){ return Object.assign({ id: d.id }, d.data()); })).filter(E.thisTerm);
  E.setOverlay(overlay);
  if(me) refresh();
}, function(err){ toast('Live data unavailable: ' + (err && err.message ? err.message : err)); });

/* ================= undo / redo =================
   Every user action is a list of primitive Firestore ops, each knowing its own inverse. Undo
   replays the inverses newest-first. Re-created docs are re-stamped with the current BR as
   author (the rules only let you create docs in your own name). */
var past = [], future = [], busy = false;
function stamp(data){
  var out = JSON.parse(JSON.stringify(data, function(k, v){ return k === 'id' || k === 'createdAt' || k === 'updatedAt' ? undefined : v; }));
  out.createdBy = me.entry; out.createdByName = me.name;
  out.createdAt = (data.createdAt && typeof data.createdAt.toDate === 'function') ? data.createdAt : serverTimestamp();
  out.updatedAt = serverTimestamp();
  if(out.note === undefined) out.note = null;
  if(out.hide === undefined) out.hide = null;
  if(out.show === undefined) out.show = null;
  return out;
}
function opCreate(data){
  var ref = doc(COL);
  return { run: function(){ return saveChange(ref, stamp(data)); }, back: function(){ return saveChange(ref, null); } };
}
function opDelete(d){
  var ref = doc(db, 'scheduleOverlay', d.id);
  return { run: function(){ return saveChange(ref, null); }, back: function(){ return saveChange(ref, stamp(d)); } };
}
function opReplace(d, after){
  var ref = doc(db, 'scheduleOverlay', d.id);
  return { run: function(){ return saveChange(ref, stamp(after)); }, back: function(){ return saveChange(ref, stamp(d)); } };
}
function chain(fns){ return fns.reduce(function(p, f){ return p.then(f); }, Promise.resolve()); }
function perform(label, ops){
  if(busy || !ops.length) return Promise.resolve(false);
  if(navigator.onLine === false){ toast('You are offline. Nothing was changed.'); return Promise.resolve(false); }
  busy = true;
  var action = { label: label, ops: ops, iso: state.iso };   // Undo goes back to the day it was done on
  return chain(ops.map(function(o){ return o.run; })).then(function(){
    past.push(action); future = [];
    toast(label, true); return true;
  }).catch(function(err){ toast('It didn\'t save: ' + (err && err.message ? err.message : err)); return false; })
    .finally(function(){ busy = false; paintHistory(); });
}
function undo(){
  if(busy || !past.length) return;
  busy = true;
  var a = past.pop();
  chain(a.ops.slice().reverse().map(function(o){ return o.back; })).then(function(){ future.push(a); goTo(a.iso); toast('Undone: ' + a.label); })
    .catch(function(err){ past.push(a); toast('Undo failed: ' + (err && err.message ? err.message : err)); })
    .finally(function(){ busy = false; paintHistory(); });
}
function redo(){
  if(busy || !future.length) return;
  busy = true;
  var a = future.pop();
  chain(a.ops.map(function(o){ return o.run; })).then(function(){ past.push(a); toast('Redone: ' + a.label); })
    .catch(function(err){ future.push(a); toast('Redo failed: ' + (err && err.message ? err.message : err)); })
    .finally(function(){ busy = false; paintHistory(); });
}
function paintHistory(){
  var u = document.getElementById('undoBtn'), r = document.getElementById('redoBtn');
  u.hidden = !past.length; r.hidden = !future.length;
  u.title = past.length ? 'Undo: ' + past[past.length-1].label.replace(/<[^>]+>/g, '') : 'Nothing to undo';
  r.title = future.length ? 'Redo: ' + future[future.length-1].label.replace(/<[^>]+>/g, '') : 'Nothing to redo';
}
var toastTimer = null;
function toast(msg, withUndo){
  var t = document.getElementById('toast');
  t.innerHTML = '<span>' + msg + '</span>' + (withUndo ? '<button class="btn btn-sm" id="toastUndo">Undo</button>' : '');
  t.classList.add('show');
  if(withUndo) document.getElementById('toastUndo').addEventListener('click', function(){ t.classList.remove('show'); undo(); });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, withUndo ? 6000 : 2600);
}
document.getElementById('undoBtn').addEventListener('click', undo);
document.getElementById('redoBtn').addEventListener('click', redo);
document.addEventListener('keydown', function(e){
  if(!me || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z') return;
  var tag = (e.target && e.target.tagName) || '';
  if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  e.preventDefault();
  if(e.shiftKey) redo(); else undo();
});

/* ================= building the ops for each kind of edit ================= */
// "This live change should no longer apply to these students": shrink its scope, or delete it if
// nobody's left. Returns null if the shrunken scope isn't one this BR may write (e.g. carving
// their branch out of an everyone-wide change) — callers then fall back to an additive doc.
function subtractOps(d, whoIdxs){
  var base = d.show || d.hide;
  var mask = E.maskOf(whoIdxs);
  var remaining = studentsOfScope(base.scope).filter(function(i){ return !mask[i]; });
  if(!remaining.length) return canWriteScope(base.scope) ? [opDelete(d)] : null;
  var scope = compileScope(remaining);
  if(!canWriteScope(scope) || !canWriteScope(base.scope)) return null;
  var after = JSON.parse(JSON.stringify(d));
  if(after.show) after.show.scope = scope;
  if(after.hide) after.hide.scope = scope;
  return [opReplace(d, after)];
}
function showFromItem(it, scope, temporal){
  return { subject: it.subject || it.title, category: it.category || null, title: it.code ? (it.code) : it.title,
    startMin: it.sMin, endMin: it.eMin, venue: it.venue || null, scope: scope, temporal: temporal };
}
function removeOps(row, whoIdxs, temporal, note){
  var it = row.item;
  var scope = compileScope(whoIdxs);
  if(it.source === 'overlay'){
    var d = it.overlay;
    var docIdxs = studentsOfScope(d.show.scope);
    var whoMask = E.maskOf(whoIdxs);
    var coversAll = docIdxs.every(function(i){ return whoMask[i]; });
    if(coversAll && canWriteScope(d.show.scope)){
      // A BR-added item removed for everyone it was added for: drop its add half (keep a "moved
      // from" hide, if it had one, as its own removal so the original doesn't spring back).
      if(d.hide) return [opReplace(d, Object.assign({}, d, { show: null }))];
      return [opDelete(d)];
    }
  }
  return [opCreate({ hide: { subject: it.subject, startMin: temporal.type === 'week' ? null : it.sMin, scope: scope, temporal: temporal }, show: null, note: note || null })];
}
function editOps(row, whoIdxs, fields, temporal, note){
  var it = row.item;
  var scope = compileScope(whoIdxs);
  var show = { subject: fields.subject, category: it.category || null, title: fields.title, startMin: fields.startMin, endMin: fields.endMin, venue: fields.venue || null, scope: scope, temporal: temporal };
  if(it.source === 'overlay'){
    var d = it.overlay;
    var docIdxs = studentsOfScope(d.show.scope);
    var whoMask = E.maskOf(whoIdxs);
    if(docIdxs.every(function(i){ return whoMask[i]; }) && canWriteScope(d.show.scope)){
      var after = JSON.parse(JSON.stringify(d));
      after.show = show;
      if(after.hide){ after.hide.scope = scope; after.hide.temporal = temporal; }
      after.note = note || d.note || null;
      return [opReplace(d, after)];
    }
    // Only part of who it applies to: those students get the edited copy, others keep the original.
    var sub = subtractOps(d, whoIdxs);
    if(sub) return sub.concat([opCreate({ hide: d.hide ? Object.assign({}, d.hide, { scope: scope, temporal: temporal }) : null, show: show, note: note || null })]);
    return [opCreate({ hide: { subject: it.subject, startMin: it.sMin, scope: scope, temporal: temporal }, show: show, note: note || null })];
  }
  return [opCreate({ hide: { subject: it.subject, startMin: it.sMin, scope: scope, temporal: temporal }, show: show, note: note || null })];
}
function addOps(whoIdxs, fields, temporal, note){
  return [opCreate({ hide: null, show: { subject: fields.subject, category: 'Update', title: fields.title, startMin: fields.startMin, endMin: fields.endMin, venue: fields.venue || null, scope: compileScope(whoIdxs), temporal: temporal }, note: note || null })];
}
// Bring back something a live change removed, for these students.
function restoreOps(row, whoIdxs){
  var d = row.item.hiddenBy;
  var docIdxs = studentsOfScope(d.hide.scope);
  var whoMask = E.maskOf(whoIdxs);
  if(docIdxs.every(function(i){ return whoMask[i]; }) && canWriteScope(d.hide.scope)){
    // The removal only ever applied to these students: undo it at the source.
    if(d.show) return [opReplace(d, Object.assign({}, JSON.parse(JSON.stringify(d)), { hide: null }))];
    return [opDelete(d)];
  }
  var sub = d.show ? null : subtractOps(d, whoIdxs);
  if(sub) return sub;
  // Can't narrow someone else's wider change — re-add the item for just these students instead.
  var it = row.item;
  return [opCreate({ hide: null, show: { subject: it.subject, category: it.category || null, title: it.title, startMin: it.sMin, endMin: it.eMin, venue: it.venue || null, scope: compileScope(whoIdxs), temporal: d.hide.temporal }, note: null })];
}

/* ================= the day ================= */
var state = { iso: null, sel: { idxs: [], label: '' }, ed: null, changes: false, old: false };
var picker = null, viewRows = {}, gaps = [], flash = null;
var $ = function(id){ return document.getElementById(id); };
var ROOM = BLOCKS.icon(['.########.', '.########.', '.########.', '.########.', '.######.#.', '.########.', '.########.', '.########.', '.########.', '##########']),
    TIME = BLOCKS.icon(['..######..', '.##....##.', '##..#...##', '#...#....#', '#...#....#', '#...###..#', '#........#', '##......##', '.##....##.', '..######..']),
    STOP = BLOCKS.icon(['##......##', '###....###', '.###..###.', '..######..', '...####...', '...####...', '..######..', '.###..###.', '###....###', '##......##']);
function shortDay(iso){ return iso === E.todayISO() ? 'Today' : iso === E.addDaysISO(E.todayISO(), 1) ? 'Tomorrow' : E.dateLabel(iso); }
function hasChange(iso){ var on = E.dayContext(iso).baseClasses, m = E.maskOf(state.sel.idxs); return overlay.some(function(d){ var b = d.show || d.hide; return b && b.temporal && (on || b.temporal.type === 'date') && E.overlayAppliesOnDate(b.temporal, iso) && studentsOfScope(b.scope).some(function(i){ return m[i]; }); }); }
// The day a rep most likely means: today while something is still to come, otherwise the next day with classes.
function nextDay(idxs){
  var t = E.todayISO(), now = E.nowMinutes();
  for(var i = 0; i < 21; i++){ var iso = E.addDaysISO(t, i); if(idxs.some(function(x){ return E.studentDay(E.ROSTER[x], iso).items.some(function(it){ return it.sMin != null && (i || it.eMin == null || it.eMin > now); }); })) return iso; }
  return t;
}
function refresh(){
  // Someone typing keeps their box: the news from others waits until they are done.
  var f = document.activeElement; if(state.ed && f && f.closest && f.closest('.editor') && /INPUT/.test(f.tagName)) return;
  renderView();
}
function renderView(){
  var box = $('studentView'), idxs = state.sel.idxs, iso = state.iso; $('screen-tt').classList.toggle('nobody', !idxs.length);
  if(!idxs.length){ box.innerHTML = ''; $('changes').innerHTML = ''; return; }
  $('dayDate').innerHTML = esc(E.dateLabel(iso)) + ' <span class="mp-caret">&#9662;</span>'; $('todayBtn').hidden = iso === E.todayISO();
  $('weekStrip').innerHTML = BLOCKS.week(idxs, iso, hasChange);
  var same = E.isHomogeneousDay(idxs, iso), d = E.cohortDay(idxs, iso, { withHidden: true }), ctx = E.dayContext(iso), n = 0, now = iso === E.todayISO() ? E.nowMinutes() : null, ed = state.ed;
  viewRows = {}; gaps = [];
  var reg = function(r){ var k = 'r' + (n++); viewRows[k] = r; return k; }, mine = function(r){ return ed && ed.row && ed.rowUid === r.item.uid && ed.whoKey === r.who.join(','); };
  var notes = d.notes.concat(ctx.examLabel ? [ctx.examLabel] : []);
  var html = notes.map(BLOCKS.note).join('') + (ed && ed.mode === 'add' && ed.gap == null ? editorHtml() : '');
  if(!d.timeline.length && !d.untimed.length) html += '<div class="bk-none"><b>Nothing on this day</b>' + (ed && ed.mode === 'add' ? '' : '<button class="btn btn-primary" data-act="add">Add something</button>') + '</div>' + hiddenOnly();
  else html += BLOCKS.day(d, {
    block: function(r){
      var it = r.item, ov = it.source === 'overlay', open = mine(r), hot = flash && flash.until > Date.now() && it.sMin === flash.s && it.subject === flash.subject;
      return BLOCKS.block(r, { many: !same, now: now, tag: it.subject ? 'button' : 'div', attr: it.subject ? 'data-act="pick" data-row="' + reg(r) + '" aria-expanded="' + !!open + '"' : '', cls: (hot ? 'bk-pop' : '') + (ed && ed.row && !open ? ' dim' : ''),
        extra: (ov ? '<span class="bk-tag">Changed by ' + esc(nameOf(it.contributedBy)) + '</span>' + (it.overlay.note ? '<span class="bk-note">\u201c' + esc(it.overlay.note) + '\u201d</span>' : '') : it.source === 'override' ? '<span class="bk-tag">Only this day</span>' : '') });
    },
    after: function(s){ return s.rows.some(mine) ? editorHtml() : ''; },
    gap: function(w){ var i = gaps.push(w) - 1; return ed && ed.mode === 'add' && ed.gap === i ? editorHtml() : '<div class="bk-gap"><span>Free ' + BLOCKS.span(w[0], w[1]) + '</span><button class="bk-do" data-act="add" data-gap="' + i + '">+ Add here</button></div>'; },
    gone: gone
  });
  if(d.untimed.some(mine)) html += editorHtml();
  function hiddenOnly(){ return d.hidden.map(function(r){ var h = gone(r); return h ? '<div class="bk-slot" style="margin-top:9px">' + (r.item.sMin == null ? '<time></time>' : BLOCKS.clock(r.item.sMin)) + '<div class="bk-lane">' + h + '</div></div>' : ''; }).join(''); }
  function gone(r){
    var it = r.item, by = it.hiddenBy; if(by.show && by.show.startMin === it.sMin) return '';   // the changed class stands in its place and says so
    return '<div class="bk gone" style="--c:' + it.color + '">' + (same ? '' : BLOCKS.who(r.label)) + '<b class="bk-what">' + esc(BLOCKS.named(it)) + '</b><small>' + (by.show ? 'Moved' : 'Cancelled') + ' by ' + esc(nameOf(by.createdBy)) + '</small>' + (by.note ? '<span class="bk-note">\u201c' + esc(by.note) + '\u201d</span>' : '') + '<button class="bk-do" style="margin-top:7px" data-act="restore" data-row="' + reg(r) + '">Bring it back</button></div>';
  }
  box.innerHTML = html;
  if(!ed) BLOCKS.land(box, iso + '|' + idxs.join());
  renderChanges(); say();
}
function nameOf(entry){
  if(!entry) return 'a rep';
  var s = DATA.roster[entry];
  return s ? E.titleCase(s.name).split(' ')[0] : entry;
}

/* ================= changing a class =================
   ed.mode: 'menu' (what about it?), 'room', 'time', 'edit' (everything at once), 'remove', or 'add'.
   ed.day: the day it ends up on, which can be another one than the day it is on now. */
function openEditor(mode, row, gap){
  var it = row ? row.item : null, w = gap == null ? null : gaps[gap], start = w ? Math.min(Math.max(w[0], w[0] < 540 && w[1] >= 590 ? 540 : w[0]), w[1] - 30) : 600;
  state.ed = {
    mode: mode, rowUid: it ? it.uid : null, whoKey: row ? row.who.join(',') : null, row: row, rowWho: row ? row.who : state.sel.idxs, scopeChoice: 'row',
    when: it && it.overlay ? temporalChoiceOf(it.overlay.show && it.overlay.show.temporal) : 'date', gap: gap == null ? null : gap, day: state.iso, fresh: true,
    title: it ? (it.code || it.title) : '', start: it && it.sMin != null ? it.sMin : start, end: it && it.eMin != null ? it.eMin : it && it.sMin != null ? it.sMin + 50 : w ? Math.min(start + 50, w[1]) : start + 50, venue: it ? (it.venue || '') : '', note: ''
  };
  state.ed.was = { start: state.ed.start, end: state.ed.end, venue: state.ed.venue, title: state.ed.title };
  show(true);
}
function setMode(m){ var ed = state.ed, w = ed.was; ed.mode = m; ed.fresh = true; ed.allRooms = false; ed.own = false; ed.start = w.start; ed.end = w.end; ed.venue = w.venue; ed.title = w.title; ed.day = state.iso; show(true); }
function close(){ state.ed = null; renderView(); }
// Draws the day again with the editor grown open, and brings it into sight.
function show(grow){
  renderView(); var el = document.querySelector('.editor'); if(!el) return; if(state.ed) state.ed.fresh = false;
  if(grow && el.animate && !BLOCKS.calm()) el.animate([{ height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }, { height: el.offsetHeight + 'px', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.3,1.2,.5,1)' });
  setTimeout(function(){ if(el.isConnected) el.scrollIntoView({ block: 'nearest', behavior: BLOCKS.calm() ? 'auto' : 'smooth' }); }, grow ? 290 : 0);
}
// "For": the students on that block (or everyone picked, when adding), or the whole batch —
// the one wider scope every BR may write (common-to-everyone changes are collectively managed).
function scopeOptions(){
  var ed = state.ed, who = ed.rowWho, label = E.sameSet(who, state.sel.idxs) ? state.sel.label : E.describe(who).join(' + '), opts = [{ id: 'row', label: label, n: who.length }];
  if(who.length !== E.N) opts.push({ id: 'all', label: 'The whole batch', n: E.N });
  return opts;
}
function whoForChoice(){ return state.ed.scopeChoice === 'all' ? allIdxs() : state.ed.rowWho; }
function freeRooms(iso, s, e){ return E.ALL_VENUES.filter(function(v){ var st = E.venueStatus(v.key, iso, s); return st.free && (st.until == null || st.until >= e); }); }
function near(l, venue){ var b = String(venue || '').split(/[-\s]/)[0].toLowerCase(), f = function(v){ return v.name.toLowerCase().indexOf(b) === 0 ? 0 : 1; }; return b ? l.slice().sort(function(x, y){ return f(x) - f(y); }) : l; }   // the same building first
// Times in the coming week when all of them are free, each with a room that is free too.
function freeTimes(){
  var ed = state.ed, who = whoForChoice(), dur = Math.max(15, ed.was.end - ed.was.start), days = [], today = E.todayISO(), now = E.nowMinutes(), from = state.iso < today ? today : state.iso, key = [who.join(), dur, from, E.overlayVersion()].join('|');
  if(freeTimes.key === key) return freeTimes.l;
  for(var i = 0; i < 7; i++) days.push(E.addDaysISO(from, i));
  var r = E.findSlots(who.map(function(i){ return E.ROSTER[i]; }), days, dur, 540, 1080, 30).filter(function(x){ return x.iso !== today || x.ws > now; });
  r.forEach(function(x){ x.meal = E.mealWindows(x.iso).some(function(w){ return Math.max(w.s, x.ws) < Math.min(w.e, x.we); }) ? 1 : 0; });
  r.sort(function(a, b){ return b.pct - a.pct || a.meal - b.meal || (a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : a.ws - b.ws); });
  var l = E.diversifySlots(r, 8, 2).sort(function(a, b){ return a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : a.ws - b.ws; });
  l.forEach(function(x){ var rooms = near(freeRooms(x.iso, x.ws, x.we), ed.was.venue), k = E.venueKey(ed.was.venue || ''); x.room = !ed.was.venue ? '' : rooms.some(function(v){ return v.key === k; }) ? ed.was.venue : rooms.length ? rooms[0].name : ''; });
  freeTimes.key = key; return freeTimes.l = l;
}
function roomsHtml(){
  var ed = state.ed; if(ed.start == null || ed.end <= ed.start) return '';
  var l = near(freeRooms(ed.day, ed.start, ed.end), ed.was.venue), k = E.venueKey(ed.venue || '');
  if(!l.length) return '<p class="ed-hint">No room is known to be free for all of that time.</p>';
  return '<div class="chips">' + (ed.allRooms ? l : l.slice(0, 9)).map(function(v){ return '<button class="chip' + (v.key === k ? ' on' : '') + '" data-room="' + esc(v.name) + '">' + esc(v.name) + '</button>'; }).join('') + (l.length > 9 && !ed.allRooms ? '<button class="chip ghost" data-act="allrooms">All ' + l.length + ' free rooms</button>' : '') + '</div>';
}
function field(name, body, cls){ return '<div class="ed-field' + (cls ? ' ' + cls : '') + '"><label>' + name + '</label>' + body + '</div>'; }
function editorHtml(){
  var ed = state.ed, it = ed.row && ed.row.item, wd = E.weekdayNameOf(state.iso), h = '', m = ed.mode, own = it && it.source === 'overlay' && canEditDoc(it.overlay);
  var head = function(t){ return '<div class="ed-head"><b>' + t + '</b>' + (it && m !== 'menu' ? '<button class="btn btn-sm" data-act="menu">Back</button>' : '') + '<button class="btn btn-sm" data-act="cancel">Close</button></div>'; };
  if(m === 'menu') return '<div class="editor">' + head('What about this class?') +
    '<div class="ed-ask"><button class="ed-big" style="--c:#1f62b8" data-act="room">' + ROOM + '<span><b>Change room</b><small>See which are free then</small></span></button><button class="ed-big" style="--c:#8a4fd0" data-act="time">' + TIME + '<span><b>Change time</b><small>See when everyone is free</small></span></button><button class="ed-big" style="--c:#cf2b1b" data-act="remove">' + STOP + '<span><b>Cancel it</b><small>Once, or every ' + wd + '</small></span></button></div>' +
    '<div class="ed-foot"><button class="btn btn-sm" data-act="edit">Change its name or everything</button>' + (own ? '<button class="btn btn-sm" data-act="undochange">Take back the change made to it</button>' : '') + '</div></div>';
  h = '<div class="editor">' + head(m === 'room' ? 'Which room?' : m === 'time' ? 'When instead?' : m === 'remove' ? 'Cancel ' + esc(BLOCKS.named(it)) : m === 'add' ? 'Add to ' + esc(shortDay(state.iso)) : 'Change ' + esc(BLOCKS.named(it)));
  var where = field(m === 'room' ? 'Free then' : 'Room', '<div data-free-rooms>' + roomsHtml() + '</div><input class="input" list="venueList" data-f="venue" value="' + esc(ed.venue) + '" placeholder="Or type a room" aria-label="Room">');
  var clock = '<div class="ed-row">' + field('Day', '<input class="input" type="date" data-f="day" value="' + ed.day + '">') + field('Starts', '<input class="input" type="time" data-f="start" value="' + minToInput(ed.start) + '">') + field('Ends', '<input class="input" type="time" data-f="end" value="' + minToInput(ed.end) + '">') + '</div>';
  if(m === 'add' || m === 'edit') h += field('What', '<input class="input" list="subjectList" data-f="title" value="' + esc(ed.title) + '" placeholder="MA102, extra class, quiz">') + clock + where;
  if(m === 'room') h += where;
  if(m === 'time'){
    var l = freeTimes();
    h += field(l.length && l.every(function(x){ return x.free === x.total; }) ? 'When all of them are free' : 'When most of them are free', '<div class="ed-times">' + l.map(function(x, i){ var on = x.iso === ed.day && x.ws === ed.start && !ed.own && ed.picked; return '<button class="ed-time' + (on ? ' on' : '') + '" data-time="' + i + '"><small>' + esc(shortDay(x.iso)) + '</small><b>' + BLOCKS.span(x.ws, x.we) + '</b><small>' + (x.free < x.total ? x.free + ' of ' + x.total + ' free' : x.room ? esc(x.room) + ' is free' : 'All free') + '</small></button>'; }).join('') + '</div>') +
      (ed.own ? clock : '<button class="btn btn-sm" data-act="owntime">Another time</button>') + (ed.picked || ed.own ? where : '');
  }
  var opts = scopeOptions(), moved = ed.day !== state.iso, whens = [['date', 'Only ' + (moved ? 'this once' : E.dateLabel(state.iso))], ['weekly', 'Every ' + wd + ' from now']];
  if(m === 'remove' ? it.source !== 'overlay' : m === 'add' || ed.when === 'week') whens.push(['week', m === 'remove' ? 'Every ' + (it.code || BLOCKS.named(it)) + ' this week' : 'Every day this week']);
  h += field('How often', '<div class="chips">' + whens.map(function(w){ return '<button class="chip' + (ed.when === w[0] ? ' on' : '') + '" data-when="' + w[0] + '">' + esc(w[1]) + '</button>'; }).join('') + '</div>');
  if(opts.length > 1) h += field('Who for', '<div class="chips">' + opts.map(function(o){ return '<button class="chip' + (ed.scopeChoice === o.id ? ' on' : '') + '" data-scope="' + o.id + '">' + esc(o.label) + ' <span class="n">' + o.n + '</span></button>'; }).join('') + '</div>');
  h += field('A note for them, if you like', '<input class="input" data-f="note" maxlength="200" value="' + esc(ed.note) + '" placeholder="The professor is away">');
  return h + '<div class="ed-say" id="edSay"></div><button class="btn ed-save ' + (m === 'remove' ? 'btn-danger' : 'btn-primary') + '" data-act="save">' + (m === 'remove' ? 'Cancel it' : m === 'add' ? 'Add it' : 'Change it') + '</button></div>';
}
// What is about to happen, in one sentence, with whatever would clash. '' while something is still missing.
function plan(){
  var ed = state.ed, m = ed.mode, it = ed.row && ed.row.item, who = whoForChoice(), scope = compileScope(who), name = it ? BLOCKS.named(it) : ed.title.trim(), o = { warn: [], text: '', no: '' }, t = temporalFor(ed.when, state.iso), all = esc(people(scope));
  if(!canWriteScope(scope)) o.no = 'You can change things for ' + E.bshort(me.branch) + ', or for the whole batch.';
  if(m === 'remove'){ o.text = '<b>' + esc(name) + '</b> ' + (ed.when === 'week' ? 'is cancelled all week, from ' + esc(E.dateLabel(t.start)) + ' to ' + esc(E.dateLabel(t.end)) : (it.sMin != null ? 'at ' + E.toHHMM(it.sMin) + ' ' : '') + 'is cancelled ' + esc(onDays(t))) + ', for ' + all + '.'; return o; }
  if(!name && !ed.title.trim()) o.no = o.no || 'Say what it is first.'; if(ed.end <= ed.start) o.no = o.no || 'It has to end after it starts.';
  var room = ed.venue.trim(), w = ed.was, time = ed.start !== w.start || ed.end !== w.end || ed.day !== state.iso, moved = ed.day !== state.iso;
  if(m === 'room' && E.venueKey(room) === E.venueKey(w.venue)) o.no = o.no || 'Pick a room.'; if(m === 'time' && !time) o.no = o.no || 'Pick a time.';
  if(m === 'edit' && !time && room === w.venue && ed.title === w.title && ed.when === 'date') o.no = o.no || 'Nothing is different yet.';
  if(o.no) return o;
  var to = moved ? 'to ' + esc(E.dateLabel(ed.day)) + ', ' + BLOCKS.span(ed.start, ed.end) : BLOCKS.span(ed.start, ed.end);
  o.text = m === 'add' ? '<b>' + esc(name) + '</b> is added, ' + BLOCKS.span(ed.start, ed.end) + (room ? ' in ' + esc(room) : '') + ', ' + esc(onDays(temporalFor(ed.when, ed.day))) + ', for ' + all + '.'
    : '<b>' + esc(name) + '</b> ' + (m === 'edit' && ed.title.trim() && ed.title.trim() !== w.title ? 'becomes <b>' + esc(ed.title.trim()) + '</b>, ' : '') + (moved ? 'moves from ' + esc(E.dateLabel(state.iso)) + ' ' + to : time ? 'moves from ' + E.toHHMM(w.start) + ' to ' + to : 'at ' + E.toHHMM(ed.start)) + (room !== w.venue && room ? (time ? ', in ' : ' is in ') + esc(room) + (w.venue && !time ? ' instead of ' + esc(w.venue) : '') : room && time ? ', in ' + esc(room) : '') + (ed.when === 'date' && moved ? '' : ', ' + esc(onDays(t))) + ', for ' + all + '.';
  if(ed.start != null){
    var busy = {}, n = 0; who.forEach(function(i){ var hit = E.studentDay(E.ROSTER[i], ed.day).items.filter(function(x){ return x.sMin != null && x.sMin < ed.end && (x.eMin == null ? x.sMin + 50 : x.eMin) > ed.start && !(it && x.sMin === it.sMin && x.subject === it.subject && !moved); })[0]; if(hit){ n++; var c = BLOCKS.named(hit); busy[c] = (busy[c] || 0) + 1; } });
    if(n) o.warn.push((n === who.length ? (n === 1 ? 'They have ' : 'All of them have ') : n + ' of them ' + (n === 1 ? 'has ' : 'have ')) + Object.keys(busy).sort(function(a, b){ return busy[b] - busy[a]; }).slice(0, 2).join(' or ') + ' then.');
    if(room){ var b = (E.venueOccupancy(ed.day)[E.venueKey(room)] || []).filter(function(x){ return x.s < ed.end && x.e > ed.start && !(it && !moved && x.s === it.sMin && (x.code === it.subject || x.code === it.code)); })[0]; if(b) o.warn.push(room + ' is taken then by ' + b.code + ' (' + b.who + ').'); }
  }
  return o;
}
function say(){ var el = $('edSay'); if(!el) return; var p = plan(); el.innerHTML = p.no ? '<p class="wait">' + esc(p.no) + '</p>' : '<p>' + p.text + '</p>' + p.warn.map(function(w){ return '<p class="warn">' + esc(w) + '</p>'; }).join(''); var b = document.querySelector('.ed-save'); if(b) b.disabled = !!p.no; }
$('studentView').addEventListener('input', function(e){
  var f = e.target.getAttribute && e.target.getAttribute('data-f'), ed = state.ed; if(!f || !ed) return; var v = e.target.value, box = document.querySelector('.editor');
  if(f === 'start' || f === 'end'){
    v = inputToMin(v); if(v == null) return;
    if(f === 'start'){ var dur = ed.end - ed.start; ed.start = v; if(dur > 0){ ed.end = Math.min(1439, v + dur); box.querySelector('[data-f="end"]').value = minToInput(ed.end); } } else ed.end = v;
  } else if(f === 'day'){ if(!v) return; ed.day = v; }
  else ed[f] = v;
  if(f !== 'note' && f !== 'title'){ var fr = box.querySelector('[data-free-rooms]'); if(fr) fr.innerHTML = roomsHtml(); }
  say();
});
function subjectFromTitle(text){
  var t = text.trim();
  var m = t.match(/^([A-Z]{2,4}\d{3}(?:-[A-Z]+)?)\b/i);
  if(m) return m[1].toUpperCase();
  return t;
}
function save(btn){
  var ed = state.ed, p = plan(); if(p.no || busy) return;
  var who = whoForChoice(), temporal = temporalFor(ed.when, state.iso), it = ed.row && ed.row.item, note = ed.note.trim(), ops, title = ed.title.trim(), subject = subjectFromTitle(title), nice = E.courseName(subject);
  var fields = { subject: subject, title: nice ? subject : title, startMin: ed.start, endMin: ed.end, venue: ed.venue.trim() };
  if(ed.mode === 'remove') ops = removeOps(ed.row, who, temporal, note);
  else if(ed.mode === 'add') ops = addOps(who, fields, temporalFor(ed.when, ed.day), note);
  else if(ed.day === state.iso) ops = editOps(ed.row, who, fields, temporal, note);
  else {   // to another day: it goes from this one and is added there, as one step that one Undo takes back
    ops = removeOps(ed.row, who, temporal, note || 'Moved to ' + E.dateLabel(ed.day) + ', ' + E.toHHMM(ed.start)).concat([opCreate({ hide: null, show: { subject: subject, category: it.category || null, title: fields.title, startMin: ed.start, endMin: ed.end, venue: fields.venue || null, scope: compileScope(who), temporal: temporalFor(ed.when, ed.day) }, note: note || 'Moved from ' + E.dateLabel(state.iso) + ', ' + E.toHHMM(ed.was.start) })]);
  }
  var label = p.text.replace(/<[^>]+>/g, ''); btn.disabled = true; btn.textContent = 'Saving\u2026';
  perform(label, ops).then(function(ok){
    if(!ok){ if(state.ed === ed) renderView(); return; }
    if(state.ed === ed) state.ed = null; if(ed.mode !== 'remove'){ flash = { s: ed.start, subject: subject, until: Date.now() + 1600 }; state.iso = ed.day; } renderView();
  });
}

$('studentView').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return; var act = b.getAttribute('data-act'), ed = state.ed, row = viewRows[b.getAttribute('data-row')];
  if(act === 'pick'){ if(b.getAttribute('aria-expanded') === 'true') close(); else openEditor('menu', row); }
  else if(act === 'add') openEditor('add', null, b.hasAttribute('data-gap') ? +b.getAttribute('data-gap') : null);
  else if(act === 'restore'){
    var sc = compileScope(row.who); if(!canWriteScope(sc)) return toast('That is for students outside your branch.');
    b.disabled = true; perform(esc(BLOCKS.named(row.item)) + ' is back for ' + esc(people(sc)), restoreOps(row, row.who)).then(renderView);
  }
  else if(act === 'undochange'){ var d = ed.row.item.overlay; state.ed = null; perform('Taken back: ' + summarizeDoc(d).replace(/<[^>]+>/g, ''), [opDelete(d)]).then(renderView); }
  else if(act === 'cancel') close();
  else if(act === 'save') save(b);
  else if(act === 'allrooms'){ ed.allRooms = true; show(); }
  else if(act === 'owntime'){ ed.own = true; show(); }
  else if(/^(menu|room|time|edit|remove)$/.test(act)) setMode(act);
  else if(b.hasAttribute('data-scope')){ ed.scopeChoice = b.getAttribute('data-scope'); show(); }
  else if(b.hasAttribute('data-when')){ ed.when = b.getAttribute('data-when'); show(); }
  else if(b.hasAttribute('data-room')){ ed.venue = b.getAttribute('data-room'); show(); }
  else if(b.hasAttribute('data-time')){ var x = freeTimes()[+b.getAttribute('data-time')]; ed.day = x.iso; ed.start = x.ws; ed.end = x.we; if(x.room) ed.venue = x.room; ed.picked = true; ed.own = false; show(); }
});
function goTo(iso){ if(!iso || iso === state.iso && !state.ed) return; state.iso = iso; state.ed = null; renderView(); }
$('screen-tt').querySelector('.daynav').addEventListener('click', function(e){ var b = e.target.closest('[data-day]'), v = b && b.getAttribute('data-day'); if(b) goTo(v === 'today' ? E.todayISO() : E.addDaysISO(state.iso, +v)); });
$('weekStrip').addEventListener('click', function(e){ var b = e.target.closest('[data-pick]'); if(b) goTo(b.getAttribute('data-pick')); });
// Tap the date for a month picker (build/monthpick.js).
MonthPick.attach({ anchor: $('dayDate'), getIso: function(){ return state.iso; }, onPick: goTo });

/* ================= what is live ================= */
function canEditDoc(d){ var base = d.show || d.hide; return !!base && canWriteScope(base.scope); }
function isOver(d){ var t = (d.show || d.hide).temporal, now = E.todayISO(); return !!t && (t.type === 'date' ? t.date < now : t.type === 'week' ? t.end < now : !!t.until && t.until < now); }
function renderChanges(){
  var box = $('changes'), at = function(d){ return d.updatedAt && d.updatedAt.seconds || 0; }, all = overlay.filter(canEditDoc).sort(function(a, b){ return at(b) - at(a); }), now = all.filter(function(d){ return !isOver(d); }), old = all.filter(isOver);
  var line = function(d){
    var when = d.updatedAt && d.updatedAt.toDate ? d.updatedAt.toDate().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }).replace(/ [ap]m$/, function(x){ return x.toUpperCase(); }) : '';
    return '<li style="--c:' + (d.show ? '#1f62b8' : '#cf2b1b') + '"><p>' + summarizeDoc(d) + '</p><small>For ' + esc(people((d.show || d.hide).scope)) + '. ' + esc(d.createdBy === me.entry ? 'You' : nameOf(d.createdBy)) + (when ? ', ' + esc(when) : '') + '</small>' + (d.note ? '<small>\u201c' + esc(d.note) + '\u201d</small>' : '') + '<div class="acts"><button class="btn btn-sm" data-show="' + d.id + '">See that day</button><button class="btn btn-sm btn-danger" data-del="' + d.id + '">Take back</button></div></li>'; };
  box.innerHTML = '<h2>' + (now.length ? 'Live now' : 'No changes are live') + (now.length ? ' <span>' + now.length + '</span>' : '') + '</h2>' + (now.length ? '<ul>' + (state.changes ? now : now.slice(0, 5)).map(line).join('') + '</ul>' : '') + (now.length > 5 && !state.changes ? '<button class="btn btn-sm" data-act="all">Show all ' + now.length + '</button>' : '') +
    (old.length ? '<button class="btn btn-sm" data-act="old">' + (state.old ? 'Hide the ones that are over' : old.length + (old.length === 1 ? ' that is over' : ' that are over')) + '</button>' + (state.old ? '<ul class="old">' + old.slice(0, 40).map(line).join('') + '</ul>' : '') : '');
}
$('changes').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return; var act = b.getAttribute('data-act');
  if(act === 'all' || act === 'old'){ if(act === 'all') state.changes = true; else state.old = !state.old; BLOCKS.morph(this, renderChanges); return; }
  var id = b.getAttribute('data-show') || b.getAttribute('data-del'), d = overlay.find(function(x){ return x.id === id; }); if(!d) return;
  if(b.hasAttribute('data-del')){ b.disabled = true; perform('Taken back: ' + summarizeDoc(d).replace(/<[^>]+>/g, ''), [opDelete(d)]).then(renderView); return; }
  var base = d.show || d.hide, idxs = studentsOfScope(base.scope), t = base.temporal, iso;
  if(me.branch && !me.isCreator) idxs = idxs.filter(function(i){ return E.ROSTER[i].branch === me.branch; });
  if(t.type === 'date') iso = t.date; else if(t.type === 'week') iso = t.start;
  else { iso = t.from && t.from > E.todayISO() ? t.from : E.todayISO(); for(var k = 0; k < 7 && E.weekdayNameOf(iso) !== t.weekday; k++) iso = E.addDaysISO(iso, 1); }
  state.iso = iso; if(d.show) flash = { s: d.show.startMin, subject: d.show.subject, until: Date.now() + 1600 };
  if(E.sameSet(idxs, state.sel.idxs)) goSee(); else { var tmp = 'tmp:' + d.id; E.UNIT_BY_ID[tmp] = { id: tmp, idxs: idxs, mask: E.maskOf(idxs), size: idxs.length, label: scopeLabel(base.scope) }; picker.set([{ op: 'add', id: tmp }]); goSee(); }
});
function goSee(){ state.ed = null; renderView(); $('screen-tt').scrollIntoView({ block: 'start', behavior: BLOCKS.calm() ? 'auto' : 'smooth' }); }
function showScreen(id){ document.querySelectorAll('.screen').forEach(function(s){ s.classList.toggle('active', s.id === id); }); }
// The Timetable's "Change this class": straight to that class. window.__brGo = { iso, s, subject }.
function jump(){
  var g = window.__brGo; if(!g || !me || !picker) return; window.__brGo = null;
  state.iso = g.iso; state.ed = null; var home = myUnit(); if(home) picker.set([{ op: 'add', id: home }]); renderView();
  var k = Object.keys(viewRows).filter(function(k){ var r = viewRows[k], i = E.ROSTER.findIndex(function(s){ return s.entry === me.entry; }); return !r.item.hiddenBy && r.item.sMin === g.s && r.item.subject === g.subject && r.who.indexOf(i) >= 0; })[0];
  if(k) openEditor('menu', viewRows[k]);
}
document.addEventListener('thirty:brgo', jump);

/* ================= datalists ================= */
(function(){
  document.getElementById('venueList').innerHTML = E.ALL_VENUES.map(function(v){ return '<option value="' + esc(v.name) + '">'; }).join('');
  var subs = {};
  Object.keys(DATA.courseNames || {}).forEach(function(c){ subs[c] = c + ' — ' + DATA.courseNames[c]; });
  Object.keys(DATA.timetable).forEach(function(wd){ DATA.timetable[wd].forEach(function(e){ if(!subs[e.subject]) subs[e.subject] = e.subject + (E.courseName(e.subject) ? ' — ' + E.courseName(e.subject) : ''); }); });
  document.getElementById('subjectList').innerHTML = Object.keys(subs).sort().map(function(c){ return '<option value="' + esc(subs[c]) + '">'; }).join('');
})();

/* ================= auth ================= */
var provider = new GoogleAuthProvider();
provider.setCustomParameters({ hd: 'iitrpr.ac.in' });
document.getElementById('googleBtn').addEventListener('click', function(){
  document.getElementById('signinErr').textContent = '';
  signInWithPopup(auth, provider).catch(function(err){
    document.getElementById('signinErr').textContent = 'Sign-in failed: ' + (err && err.message ? err.message : err);
  });
});
document.getElementById('deniedSignOutBtn').addEventListener('click', function(){ signOut(auth); });
document.getElementById('signOutBtn').addEventListener('click', function(){ signOut(auth); });

// Local preview only (python http.server on localhost): ?preview=ENTRY opens the UI as that BR
// without Google sign-in, to try the view and editor. Firestore still rejects every write from an
// unauthenticated page (see firestore.rules), so nothing can reach live data this way.
var PREVIEW_ENTRY = (function(){
  if(!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return null;
  var p = new URLSearchParams(location.search).get('preview');
  return p ? p.toUpperCase() : null;
})();
function myUnit(){ var r = me && DATA.roster[me.entry]; if(!r) return null; var bg = 'bg:' + r.branch + '·' + r.academicGroup; return me.isCreator || !E.UNIT_BY_ID[bg] ? 'grp:' + r.academicGroup : bg; }
onAuthStateChanged(auth, function(user){
  if(!user && PREVIEW_ENTRY) user = { email: PREVIEW_ENTRY + '@iitrpr.ac.in' };
  var signedIn = !!user;
  ['historyBtns', 'signOutBtn', 'announceBtn'].forEach(function(id){ document.getElementById(id).style.display = 'none'; });
  if(!signedIn){ me = null; showScreen('screen-signin'); return; }
  var entry = (user.email || '').split('@')[0].toUpperCase();
  var isCreator = entry === CREATOR_ENTRY;
  if(!isCreator && !BR_BRANCH[entry]){
    document.getElementById('deniedText').textContent = entry + ' isn’t on the Branch Rep list yet. If that’s wrong, ask the creator to add you.';
    showScreen('screen-denied');
    document.getElementById('signOutBtn').style.display = '';
    return;
  }
  var roster = DATA.roster[entry];
  me = { entry: entry, name: roster ? E.titleCase(roster.name) : entry, isCreator: isCreator, branch: isCreator ? null : BR_BRANCH[entry] };
  document.getElementById('historyBtns').style.display = ''; document.getElementById('announceBtn').style.display = '';
  document.getElementById('signOutBtn').style.display = '';
  if(!picker){
    var universe = isCreator ? null : E.UNIT_BY_ID['br:' + me.branch].idxs, home = myUnit();
    state.iso = E.todayISO();
    picker = PICKER.mount($('picker'), {
      query: true,   // sets too; inside a BR's branch (universe), ¬ means "everyone in my branch except"
      universe: universe, ask: 'Whose timetable?',
      initial: home ? [{ op: 'add', id: home }] : [],
      onChange: function(sel){ state.sel = sel; state.ed = null; renderView(); }
    });
    state.sel = picker.get(); state.iso = nextDay(state.sel.idxs);
  }
  paintHistory(); showScreen('screen-tt'); renderView(); jump();
});
// ready: the boot splash (build/splash.html) stays up until Firebase has restored — or ruled out — the Google session, so the
// sign-in screen never stands in for a loader. Firebase calls auth listeners in registration order, so by the time this one
// runs the listener above has already put up the sign-in / denied / BR screen. If Firebase never loads, the splash's own
// 10 s timer lets go.
var bootReleased = false;
onAuthStateChanged(auth, function(){
  if(bootReleased) return;
  bootReleased = true;
  if(typeof window !== 'undefined' && window.__bootDone) window.__bootDone();
});

}
} };
