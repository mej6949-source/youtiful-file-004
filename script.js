/* =====================================================================
   FILE 004 — YOUTIFUL · script.js
   ★ EDIT ONLY THE THREE SECTIONS MARKED ★  (1) AUDIO  (2) FILE 005  (3) MESSAGES
   ===================================================================== */

/* ★ 1. AUDIO SOURCE — use an authorised source only. Pick ONE. ★
   AUDIO_SRC   : link/path to an audio file you have the rights to use, e.g. "audio/youtiful.mp3"
   YOUTUBE_ID  : the part after "v=" in the YouTube link, e.g. "dQw4w9WgXcQ"
   Leave both empty ("") and the site runs in PREVIEW MODE (silent, simulated timeline). */
const AUDIO_SRC  = "";
const YOUTUBE_ID = "RrFn_KJn7Rk";
const PREVIEW_DURATION = 200;   // seconds — only used in preview mode

/* ★ 2. FILE 005 LINK (Google Drive collage) ★ */
const FILE_005_URL = "https://canva.link/meyjm236lmb3i1z";

/* ★ 3. MESSAGES — timestamp = seconds into the song (e.g. 1:05 = 65). Keep in ascending order. ★
   Each message stays on screen until the next timestamp. */
const MESSAGES = [
  { timestamp: 5,   heading: "THE WAY I SEE YOU",  message: "I wish you could borrow my eyes for a little while. Perhaps then you'd understand how much there is to admire about you." },
  { timestamp: 30,  heading: "YOUR PRESENCE",      message: "You have this extraordinary way of making ordinary days feel a little less ordinary. Sometimes, simply having you around is enough." },
  { timestamp: 60,  heading: "A LITTLE REMINDER",  message: "On the days when you forget how wonderful you are, I hope you remember that someone out there is endlessly grateful that you exist." },
  { timestamp: 90,  heading: "THE SMALL THINGS",   message: "It's the little things I keep: the way you laugh, the way you listen, the way you make room for people without ever asking for credit." },
  { timestamp: 120, heading: "WHEN IT GETS HEAVY", message: "You don't have to carry everything quietly. I'm here, and I'm not going anywhere." },
  { timestamp: 150, heading: "WHAT I WISH FOR YOU", message: "I hope this year is gentle with you. I hope it gives you back every bit of the kindness you've given away." },
  { timestamp: 175, heading: "THE FEELING",        message: "Whatever this song is, it's the feeling that stays when it ends. That feeling is you." }
];

/* =====================  CODE BELOW — no need to edit  ===================== */
const $ = id => document.getElementById(id);
const fmt = s => (!isFinite(s) || s < 0) ? "--:--" : Math.floor(s/60) + ":" + String(Math.floor(s%60)).padStart(2,"0");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Screens ---------- */
let current = "s-intro";
function show(id){
  const from = $(current), to = $(id);
  if (from === to) return;
  document.body.dataset.scene = id;   // changes the scenery behind each screen
  from.classList.add("leaving"); from.classList.remove("active");
  setTimeout(() => { from.classList.remove("leaving"); to.classList.add("active"); current = id; }, 700);
}
document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => show(b.dataset.go)));

/* ---------- Player engines (all share: play, pause, seek, time, duration, playing) ---------- */
let engine, mode, ytReady = false, ytQueuedPlay = false, ended = false;

function makePreview(){
  let base = 0, startedAt = null;
  return {
    kind: "preview",
    play(){ if (startedAt === null) startedAt = performance.now(); },
    pause(){ base = this.time(); startedAt = null; },
    seek(t){ base = t; if (startedAt !== null) startedAt = performance.now(); },
    time(){ return startedAt === null ? base : base + (performance.now() - startedAt)/1000; },
    duration(){ return PREVIEW_DURATION; },
    playing(){ return startedAt !== null; }
  };
}
function makeAudio(){
  const a = new Audio(AUDIO_SRC); a.preload = "metadata";
  a.addEventListener("ended", finish);
  return { kind:"audio",
    play(){ a.play().catch(() => showNotice("Couldn't start the audio. Check the AUDIO_SRC path in script.js.")); },
    pause(){ a.pause(); }, seek(t){ a.currentTime = t; },
    time(){ return a.currentTime; }, duration(){ return a.duration; }, playing(){ return !a.paused && !a.ended; } };
}
function makeYouTube(){
  let p;
  $("yt-box").hidden = false;
  const boot = () => { p = new YT.Player("yt-mount", {
    videoId: YOUTUBE_ID, width:"100%", height:"100%",
    playerVars:{ playsinline:1, rel:0, modestbranding:1, controls:0, disablekb:1 },
    events:{ onReady(){ ytReady = true; if (ytQueuedPlay) p.playVideo(); },
             onStateChange(e){ if (e.data === YT.PlayerState.ENDED) finish(); } } }); };
  if (window.YT && YT.Player) boot();
  else { window.onYouTubeIframeAPIReady = boot; const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s); }
  return { kind:"youtube",
    play(){ if (ytReady) p.playVideo(); else ytQueuedPlay = true; },
    pause(){ ytQueuedPlay = false; if (ytReady) p.pauseVideo(); },
    seek(t){ if (ytReady) p.seekTo(t, true); },
    time(){ return ytReady ? p.getCurrentTime() : 0; },
    duration(){ return ytReady ? p.getDuration() : NaN; },
    playing(){ return ytReady && p.getPlayerState() === YT.PlayerState.PLAYING; } };
}

if (AUDIO_SRC){ engine = makeAudio(); mode = "audio"; }
else if (YOUTUBE_ID){ engine = makeYouTube(); mode = "youtube"; }
else { engine = makePreview(); mode = "preview"; }

function showNotice(t){ const n = $("notice"); n.textContent = t; n.hidden = false; }
if (mode === "preview") showNotice("Preview mode: no audio source is configured yet, so this plays silently. Add one in script.js (see README).");

/* ---------- UI sync ---------- */
const seek = $("seek"); let dragging = false, shownIdx = -2;

function messageIndexAt(t){ let idx = -1; for (let i = 0; i < MESSAGES.length; i++) if (t >= MESSAGES[i].timestamp) idx = i; return idx; }
function renderMessage(idx){
  if (idx === shownIdx) return; shownIdx = idx;
  const el = $("msg"); el.classList.remove("show"); void el.offsetWidth;   // restart animation
  if (idx < 0){ el.style.opacity = 0; return; }
  $("msg-head").textContent = MESSAGES[idx].heading;
  $("msg-body").textContent = MESSAGES[idx].message;
  el.style.opacity = ""; el.classList.add("show");
}
function setToggle(playing){
  $("ic-play").hidden = playing; $("ic-pause").hidden = !playing;
  $("btn-toggle").setAttribute("aria-label", playing ? "Pause" : "Play");
  $("viz").classList.toggle("on", playing && !reduced);
}
function tick(){
  if (current !== "s-player" && !$("s-player").classList.contains("leaving")) return;
  const t = engine.time(), d = engine.duration();
  $("t-cur").textContent = fmt(t); $("t-dur").textContent = fmt(d);
  if (!dragging && isFinite(d) && d > 0){ seek.value = Math.min(1000, t/d*1000); seek.style.setProperty("--p", (t/d*100) + "%"); }
  renderMessage(messageIndexAt(dragging && isFinite(d) ? seek.value/1000*d : t));
  setToggle(engine.playing());
  if (mode === "preview" && t >= d && !ended) finish();
}
setInterval(tick, 250);

function toggle(){ engine.playing() ? engine.pause() : engine.play(); setTimeout(tick, 50); }
$("btn-toggle").addEventListener("click", toggle);

seek.addEventListener("input", () => {            // live preview while dragging
  dragging = true; const d = engine.duration();
  if (isFinite(d)){ seek.style.setProperty("--p", seek.value/10 + "%"); renderMessage(messageIndexAt(seek.value/1000*d)); $("t-cur").textContent = fmt(seek.value/1000*d); }
});
seek.addEventListener("change", () => {           // commit seek on release
  const d = engine.duration(); if (isFinite(d)) engine.seek(seek.value/1000*d); dragging = false; ended = false;
});

/* ---------- Start / finish / replay ---------- */
$("btn-play-start").addEventListener("click", () => {
  ended = false; show("s-player"); engine.play();   // direct user gesture → audio allowed
});
function finish(){
  if (ended) return; ended = true; engine.pause();
  setTimeout(() => show("s-final"), 1200);
}
$("btn-replay").addEventListener("click", () => {
  ended = false; shownIdx = -2; engine.seek(0); show("s-player"); engine.play();
});

/* ---------- FILE 005 ---------- */
$("btn-next").addEventListener("click", () => {
  if (!FILE_005_URL || FILE_005_URL.includes("PASTE_FILE_005")) { $("next-notice").hidden = false; return; }
  window.open(FILE_005_URL, "_blank", "noopener");
});

/* ---------- Heart constellation dots ---------- */
const pts = [[10,32],[34,8],[60,24],[86,8],[110,32],[92,64],[60,96],[28,64]];
$("heart-dots").innerHTML = pts.map((p,i) => `<circle cx="${p[0]}" cy="${p[1]}" r="1.6" style="animation-delay:${i*.4}s"/>`).join("");

/* ---------- Starfield + shooting stars ---------- */
const cv = $("sky"), cx = cv.getContext("2d"); let W, H, stars = [], shoots = [];
function resize(){
  const r = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W*r; cv.height = H*r; cx.setTransform(r,0,0,r,0,0);
  stars = Array.from({length: Math.min(60, Math.round(W*H/9000))}, () => ({
    x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.8+.8, a:Math.random()*6.28, s:Math.random()*.02+.005,
    c: ["255,255,255","255,214,226","255,236,190"][Math.floor(Math.random()*3)] }));
}
addEventListener("resize", resize); resize();
let fadeIn = 0;
function draw(){
  cx.clearRect(0,0,W,H); fadeIn = Math.min(1, fadeIn + .004);
  for (const s of stars){ s.a += reduced ? 0 : s.s; const o = (.25 + .6*(Math.sin(s.a)*.5+.5)) * fadeIn;
    cx.fillStyle = `rgba(${s.c},${o})`; cx.beginPath(); cx.arc(s.x,s.y,s.r,0,6.28); cx.fill(); }
  shoots = shoots.filter(m => m.life > 0);
  for (const m of shoots){
    m.x += m.vx; m.y += m.vy; m.life -= .012;
    const g = cx.createLinearGradient(m.x, m.y, m.x - m.vx*14, m.y - m.vy*14);
    g.addColorStop(0, `rgba(255,255,255,${m.life})`); g.addColorStop(1, "rgba(255,220,235,0)");
    cx.strokeStyle = g; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(m.x,m.y); cx.lineTo(m.x - m.vx*14, m.y - m.vy*14); cx.stroke();
  }
  requestAnimationFrame(draw);
}
function spawnShoot(){
  if (!reduced && !document.hidden) shoots.push({ x:Math.random()*W*.8, y:Math.random()*H*.35, vx:5+Math.random()*3, vy:2+Math.random()*2, life:1 });
  setTimeout(spawnShoot, 7000 + Math.random()*9000);
}
draw(); setTimeout(spawnShoot, 5000);
