"use strict";
/* StatsWall — real portfolio counts as of project #97 (30 Dec 2026).
   Category totals include StatsWall itself in Learn & Create. Sum = 97. */
var CATEGORIES = [
  { id:"learn",   name:"Learn & Create",  count:28, color:"#1d4e89",
    blurb:"The biggest wall section — studios, labs and learning tools, from PyForge's real in-browser Python to today's finale tiles.",
    examples:"PyForge · JourneyMap · StatsWall · IconForge · FontPair" },
  { id:"tools",   name:"Everyday Tools",  count:22, color:"#2e7d5b",
    blurb:"Small tools people actually reopen: trackers, converters, planners and timers, each with saved state on the device.",
    examples:"SmartNotes · TaskBoard · HydroTrack · SleepTrack · PlantPulse" },
  { id:"saas",    name:"Business & SaaS", count:15, color:"#c7512c",
    blurb:"Products with a business shape — dashboards, forms, invoices and workflow tools a shop or team could run on.",
    examples:"FormCraft · CareerTrack · Invoice Generator · PDFForge" },
  { id:"ai",      name:"AI Products",     count:12, color:"#7a3b5e",
    blurb:"Agent systems and honest in-browser ML: models that show their working instead of pretending to be magic.",
    examples:"ApexOS · NEXUS AI · InkMind · MoodText · SmartSort" },
  { id:"games",   name:"Games & Fun",     count:11, color:"#e9a13b",
    blurb:"Playable things with real rules — a chess engine that thinks, a first-person raycast maze, a wok you stir yourself.",
    examples:"Knightline · Labyrinth3D · Wok & Flame · Snake Arcade" },
  { id:"money",   name:"Money & Finance", count:9,  color:"#177e7a",
    blurb:"Indian money maths done carefully — EMI, SIP, tax regimes and split bills, with formulas shown, not hidden.",
    examples:"TaxWise · WealthSIP · EMI Planner · SplitBill · Renewly" }
];
var TOTAL_LIVE = 97, GOAL = 100;

var ERAS = [
  { when:"17–22 DEC", name:"Foundations", range:"#1–52", color:"#2e7d5b",
    text:"Tools, trackers and games at five, then ten a day — project #50 landed on 22 December." },
  { when:"23–25 DEC", name:"Thinking machines", range:"#53–70", color:"#7a3b5e",
    text:"A chess engine that searches, a tuner that hears the microphone, a palette lab that reads photo pixels." },
  { when:"26 DEC", name:"Sensors", range:"#71–76", color:"#c7512c",
    text:"The phone became the instrument: spirit level, pedometer, barcode scanner, shake physics — and GymFlow's WhatsApp bot." },
  { when:"27 DEC", name:"3D & spatial", range:"#77–83", color:"#1d4e89",
    text:"Generated terrain, an editable 3D room, a living globe, a raycast maze — all hand-built, no WebGL shortcuts." },
  { when:"28 DEC", name:"Browser ML", range:"#84–89", color:"#177e7a",
    text:"Models that learn from you and grade themselves: handwriting, mood, taste, next-move prediction, clustering." },
  { when:"29 DEC", name:"Pro offline tools", range:"#90–95", color:"#e9a13b",
    text:"Real files, zero upload: CSV analysis, verified PDF pressing, sandboxed regex, live API assertions." },
  { when:"30 DEC", name:"The finale", range:"#96–100", color:"#c7512c",
    text:"JourneyMap opened the day, this wall is #97 — Century closes it at exactly #100. No #101." }
];

function $(id){ return document.getElementById(id); }
function toast(msg){
  var t = $("toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(t._h); t._h = setTimeout(function(){ t.hidden = true; }, 3200);
}

/* ---- tile sequence: category blocks + 3 ghost tiles ---- */
function tileSequence(){
  var seq = [];
  CATEGORIES.forEach(function(c){ for (var i=0;i<c.count;i++) seq.push(c); });
  return seq; // 97 entries
}

function buildMiniWall(){
  var seq = tileSequence(), html = "";
  seq.forEach(function(c){ html += '<i style="background:'+c.color+'"></i>'; });
  for (var g=TOTAL_LIVE+1; g<=GOAL; g++) html += '<i class="ghost"></i>';
  $("miniWall").innerHTML = html;
}

var activeCat = null;
function buildWall(){
  var seq = tileSequence(), html = "";
  seq.forEach(function(c, i){
    html += '<div class="tile" data-cat="'+c.id+'" title="Project tile '+(i+1)+' — '+c.name+'" style="background:'+c.color+'"></div>';
  });
  [98,99,100].forEach(function(n){
    html += '<div class="tile ghost'+(n===100?' century':'')+'" data-cat="ghost" title="'+(n===100?'Century — project #100, later today':'Project #'+n+', still to build today')+'">'+n+'</div>';
  });
  $("wallGrid").innerHTML = html;
}

function buildCatRow(){
  var html = '<button class="cat-btn" type="button" data-cat="all" aria-pressed="true">Whole wall · 97</button>';
  CATEGORIES.forEach(function(c){
    html += '<button class="cat-btn" type="button" data-cat="'+c.id+'" aria-pressed="false"><i style="background:'+c.color+'"></i>'+c.name+' · '+c.count+'</button>';
  });
  $("catRow").innerHTML = html;
  Array.prototype.forEach.call($("catRow").querySelectorAll(".cat-btn"), function(btn){
    btn.addEventListener("click", function(){ selectCategory(btn.getAttribute("data-cat")); });
  });
}

function selectCategory(id){
  activeCat = (id === "all") ? null : id;
  Array.prototype.forEach.call($("catRow").querySelectorAll(".cat-btn"), function(btn){
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-cat") === id));
  });
  Array.prototype.forEach.call($("wallGrid").querySelectorAll(".tile"), function(tile){
    var match = !activeCat || tile.getAttribute("data-cat") === activeCat;
    tile.classList.toggle("dim", !match);
  });
  renderReadout(id);
}

function renderReadout(id){
  var box = $("readout");
  if (id === "all"){
    box.innerHTML = "<h3>The whole wall</h3>" +
      '<div class="share">97 OF 100 TILES GROUTED · 97%</div>' +
      '<div class="share-bar"><i style="width:97%;background:#22201b"></i></div>' +
      "<p>Six categories, fourteen days, one rule: every tile must be live and clickable. The three dashed tiles are today's remaining builds.</p>" +
      '<p class="examples">Tap a category above to light up just its tiles.</p>';
    return;
  }
  var c = CATEGORIES.filter(function(x){ return x.id === id; })[0];
  var pct = Math.round(c.count / TOTAL_LIVE * 1000) / 10;
  box.innerHTML = "<h3>"+c.name+"</h3>" +
    '<div class="share">'+c.count+" OF 97 PROJECTS · "+pct+"% OF THE WALL</div>" +
    '<div class="share-bar"><i style="width:'+pct+"%;background:"+c.color+'"></i></div>' +
    "<p>"+c.blurb+"</p>" +
    '<p class="examples">'+c.examples+"</p>";
}

function buildEras(){
  $("eraList").innerHTML = ERAS.map(function(e){
    return '<li class="era"><span class="when">'+e.when+'</span>' +
      '<div><h3><span class="dot" style="background:'+e.color+'"></span>'+e.name+'</h3><p>'+e.text+"</p></div>" +
      '<span class="range">'+e.range+"</span></li>";
  }).join("");
}

/* ---- pace lab ---- */
function fmtDate(d){
  return d.toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" });
}
function renderPace(){
  var target = +$("targetRange").value, rate = +$("rateRange").value;
  $("targetOut").textContent = target;
  $("rateOut").textContent = rate;
  var remaining = Math.max(0, target - TOTAL_LIVE);
  var days = Math.ceil(remaining / rate);
  var finish = new Date(); finish.setDate(finish.getDate() + days);
  var weeks = Math.max(1, Math.ceil(days / 7));
  $("paceVerdict").innerHTML = remaining === 0
    ? "<b>Already there.</b> 97 live today — that target is inside the wall."
    : "<b>"+remaining+" more projects</b> at "+rate+"/day = <b>"+days+" days</b> ("+weeks+" week"+(weeks>1?"s":"")+").<br>Finish line: <b>"+fmtDate(finish)+"</b>. Steady beats heroic: the December run averaged about 7 a day at its peak.";
  /* weekly cumulative bars (cap columns for readability) */
  var cols = Math.min(weeks, 16), html = "";
  for (var w=1; w<=cols; w++){
    var cum = Math.min(target, TOTAL_LIVE + rate * 7 * w);
    var h = Math.max(6, Math.round(cum / target * 100));
    html += '<div class="pace-col"><i style="height:'+h+'%" title="Week '+w+': '+cum+' projects"></i><span>W'+w+"</span></div>";
  }
  $("paceChart").innerHTML = html;
}

/* ---- copy stats ---- */
function copyStats(){
  var lines = ["StatsWall — 97 live projects, counted in tiles (30 Dec 2026)"];
  CATEGORIES.forEach(function(c){ lines.push(c.name+": "+c.count); });
  lines.push("3 ghost tiles to go — Century at exactly #100 today.");
  lines.push("https://siddhesh3586.github.io/statswall-data-wall/");
  var text = lines.join("\n");
  function done(){ toast("Stats copied — paste it anywhere."); }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ toast(text); });
  } else { toast(text); }
}

/* ---- count-up (respecting reduced motion) ---- */
function countUps(){
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  Array.prototype.forEach.call(document.querySelectorAll("[data-count]"), function(el){
    var end = +el.getAttribute("data-count");
    if (reduced){ el.textContent = end; return; }
    var start = null;
    function step(ts){
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / 900);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

buildMiniWall();
buildWall();
buildCatRow();
renderReadout("all");
buildEras();
renderPace();
countUps();
$("targetRange").addEventListener("input", renderPace);
$("rateRange").addEventListener("input", renderPace);
$("copyBtn").addEventListener("click", copyStats);

/* sanity: category sum must equal live total */
if (typeof console !== "undefined"){
  var sum = CATEGORIES.reduce(function(a,c){ return a + c.count; }, 0);
  console.assert(sum === TOTAL_LIVE, "StatsWall category sum "+sum+" !== "+TOTAL_LIVE);
}
