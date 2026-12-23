const FIREBASE_DB_URL = ["https://coastillion-484e8-default-rtdb", "firebaseio.com"].join(".");
const WORDS_1 = ["Airtime","Ride","Coaster","Hyperia","Nemesis","Smiler","Stealth","Swarm","Oblivion","Wicker","Icon","Valhalla","Maverick","Steel","Iron","VelociCoaster","Hagrid","Taron","Voltron","Silver","BlueFire","Wodan","Helix","Kondaa","Zadra","Untamed","Hakugei","Fury","Millennium","Orion","Leviathan","ElToro","Voyage","Phoenix","Banshee","Montu","Raptor","Alpengeist","Cheetah","Pantheon","Toutatis","Intamin","Vekoma","Mack","Gerstlauer","Arrow","Schwarzkopf","Zamperla","Premier","Maurer","Zierer","Gravity","Wooden","Hybrid","Inverted","Flying","Wing","Dive","Launch","Strata","Giga","Hyper","Mega","Kiddie","Looping","Vertical","Ejector","Floater","Laterals","Helix","Cobra","Corkscrew","ZeroG","Immelmann","TopHat","DropTrack","LiftHill","ChainLift","Rollback","Station","Dispatch","FrontRow","BackRow","NightRide","Credit","Marathon","FastTrack","QueueLine","BlockZone","TrimBrake","LapBar","Restraint","Thorpe","Alton","Europa","Efteling","Disney","Universal","Cedar","Busch","SixFlags","Blackpool","Paultons","Drayton","Chessington","Phantasialand","PortAventura","Liseberg","Tivoli","Energylandia","Walibi","Hershey","Dollywood","Knotts","Holiday","Lagoon","Knoebels","Kennywood"];
const WORDS_2 = ["Guy","Person","Monster","Lover","Fanatic","Enthusiast","Rider","Hunter","Legend","King","Queen","Maniac","Freak","Addict","Chaser","Master","Pro","Boss","Wizard","Nerd","Geek","Explorer","Tourist","Operator","Host","Mechanic","Engineer","Designer","Builder","Architect","Captain","Chief","Pilot","Driver","Astronaut","Ninja","Knight","Viking","Pirate","Ghost","Phantom","Demon","Dragon","Beast","Titan","Giant","Colossus","Hawk","Falcon","Viper","Cobra","Python","Scorpion","Mamba","Tiger","Panther","Wolf","Fox","Bear","Shark","Kraken","Yeti","Sasquatch","Champion","Hero","Star","Icon","Ace","Duke","Baron","Lord","Major","General","Commander","Professor","Doctor","Judge","Sheriff","Ranger","Scout","Nomad","Voyager","Traveler","Wanderer","Dreamer","Seeker","Collector","Counter","Tracker","Spotter","Critic","Reviewer","Vlogger","Creator","Streamer","Gamer","Player","Winner","Victor","Racer","Sprinter","Flyer","Diver","Climber","Dropper","Launcher","Spinner","Twister","Screamer","ThrillSeeker","Daredevil","Junkie","Buff","Nut","Fiend","Guru","Sage","Oracle","Phenom","Prodigy","Maverick","Rebel","Outlaw","Bandit","Rogue","Warrior","Gladiator","Samurai","Spartan","Trooper","Guardian","Sentinel"];
const MILESTONES = [[11,"Wacky Worm","various parks"],[21,"Octonauts","Alton Towers"],[36,"Runaway Mine Train","Alton Towers"],[48,"Dragon's Fury","Chessington"],[56,"Vampire","Chessington"],[66,"TH13TEEN","Alton Towers"],[72,"Galactica","Alton Towers"],[82,"Nemesis Reborn","Alton Towers"],[92,"Wicker Man","Alton Towers"],[100,"Saw - The Ride","Thorpe Park"],[115,"The Smiler","Alton Towers"],[127,"The Swarm","Thorpe Park"],[131,"Icon","Blackpool Pleasure Beach"],[141,"Taron","Phantasialand"],[155,"VelociCoaster","Islands of Adventure"],[164,"Colossos","Heide Park"],[170,"Banshee","Kings Island"],[181,"El Toro","Six Flags Great Adventure"],[190,"Wildfire","Kolmården"],[205,"Stealth","Thorpe Park"],[213,"The Big One","Blackpool Pleasure Beach"],[220,"Steel Curtain","Kennywood"],[236,"Hyperia","Thorpe Park"],[249,"Shambhala","PortAventura"],[253,"Hyperion","Energylandia"],[262,"Thunder Dolphin","Tokyo Dome City"],[287,"Orion","Kings Island"],[305,"Pantherian","Kings Dominion"],[310,"Millennium Force","Cedar Point"],[325,"Fury 325","Carowinds"],[367,"Red Force","Ferrari Land"],[377,"Tower of Terror II","Dreamworld"],[382,"Bakunawa","Six Flags Great Adventure"],[415,"Superman: Escape from Krypton","Six Flags Magic Mountain"],[420,"Top Thrill 2","Cedar Point"],[456,"Kingda Ka","Six Flags Great Adventure"],[535,"Falcons Flight","Six Flags Qiddiya City"]];

let p1 = WORDS_1[0], p2 = WORDS_2[0], p3 = "01";
function randItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randNum() { return String(Math.floor(Math.random() * 100)).padStart(2, "0"); }
function updatePreview() { document.getElementById("namePreviewBox").textContent = `${p1} ${p2} ${p3}`; }
function rollPart(n) {
  if (n === 1) p1 = randItem(WORDS_1);
  if (n === 2) p2 = randItem(WORDS_2);
  if (n === 3) p3 = randNum();
  document.getElementById("nameErrorMsg").textContent = "";
  updatePreview();
}
function rollAllParts() { p1 = randItem(WORDS_1); p2 = randItem(WORDS_2); p3 = randNum(); document.getElementById("nameErrorMsg").textContent = ""; updatePreview(); }

function getMilestoneMessage(s) {
  let b = null;
  for (const m of MILESTONES) if (s >= m[0]) b = m;
  return b ? `Your score is higher than ${b[1]} at ${b[2]} (${b[0]} ft)!` : "Keep climbing to beat Wacky Worm (11 ft)!";
}

function applySavedTheme() {
  const d = (localStorage.getItem("airtime_theme") || "dark") === "dark";
  document.body.classList.toggle("dark", d);
  document.getElementById("themeBtn").textContent = d ? "☀️ Light" : "🌙 Dark";
}
function toggleTheme() { localStorage.setItem("airtime_theme", document.body.classList.contains("dark") ? "light" : "dark"); applySavedTheme(); }
applySavedTheme();

let deviceId = localStorage.getItem("coastillion_device_id");
if (!deviceId) { deviceId = "dev_" + Math.random().toString(36).slice(2) + Date.now(); localStorage.setItem("coastillion_device_id", deviceId); }
let playerUsername = localStorage.getItem("coastillion_username") || "";
let playerProgress = JSON.parse(localStorage.getItem("coastillion_progress_v1") || "{}");

function updateUsernameBadge() { document.getElementById("userBadgeBtn").textContent = playerUsername ? `👤 ${playerUsername}` : "👤 Roll Name"; }
function openUsernameModal() {
  document.getElementById("nameErrorMsg").textContent = "";
  if (playerUsername) {
    const parts = playerUsername.split(" ");
    if (parts.length === 3) { p1 = parts[0]; p2 = parts[1]; p3 = parts[2]; updatePreview(); }
    else rollAllParts();
  } else rollAllParts();
  document.getElementById("usernameModal").classList.add("open");
}
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

async function saveUsername() {
  const candidate = `${p1} ${p2} ${p3}`;
  const norm = candidate.toLowerCase().replace(/[^a-z0-9]/g, "");
  const errEl = document.getElementById("nameErrorMsg");
  errEl.textContent = "Checking availability...";

  try {
    const res = await fetch(`${FIREBASE_DB_URL}/usernames/${norm}.json`);
    const owner = await res.json();
    if (owner && owner !== deviceId) { errEl.textContent = "Someone already claimed that exact combo! Reroll one part."; return; }
    await fetch(`${FIREBASE_DB_URL}/usernames/${norm}.json`, { method: "PUT", body: JSON.stringify(deviceId) });
  } catch (e) {}

  playerUsername = candidate;
  localStorage.setItem("coastillion_username", playerUsername);
  updateUsernameBadge();
  closeModal("usernameModal");

  const day = AVAILABLE_DAYS[currentDayIdx];
  const prog = day ? (playerProgress[day.date] || {}) : {};
  if (day && Object.keys(prog).length === day.questions.length) {
    let tot = 0; Object.values(prog).forEach(e => tot += e.height);
    syncLeaderboardScore(getActiveDateLabel(), tot);
  }
}
updateUsernameBadge();
if (!playerUsername) openUsernameModal();

function saveProgressToDisk() { localStorage.setItem("coastillion_progress_v1", JSON.stringify(playerProgress)); }

async function fetchGlobalRounds() {
  let rounds = Number(localStorage.getItem("coastillion_local_rounds") || "0");
  try {
    const v = await (await fetch(`${FIREBASE_DB_URL}/globalRounds.json`)).json();
    if (typeof v === "number") rounds = Math.max(rounds, v);
  } catch (e) {}
  document.getElementById("globalRoundsBadge").textContent = `🌍 Rounds Played: ${rounds.toLocaleString()}`;
}

async function syncLeaderboardScore(dateKey, totalScore) {
  const cleanKey = dateKey.replace(/\//g, "-");
  const name = playerUsername || "Guest-" + deviceId.slice(-4);
  const lbKey = `coastillion_lb_${cleanKey}`;
  const list = JSON.parse(localStorage.getItem(lbKey) || "[]").filter(x => x.id !== deviceId);
  list.push({ id: deviceId, name, score: totalScore, ts: Date.now() });
  localStorage.setItem(lbKey, JSON.stringify(list));

  const subKey = `coastillion_submitted_${cleanKey}`;
  const isFirstSubmit = !localStorage.getItem(subKey);
  if (isFirstSubmit) {
    localStorage.setItem(subKey, "true");
    localStorage.setItem("coastillion_local_rounds", String(Number(localStorage.getItem("coastillion_local_rounds") || "0") + 1));
  }

  try {
    await fetch(`${FIREBASE_DB_URL}/leaderboards/${cleanKey}/${deviceId}.json`, { method: "PUT", body: JSON.stringify({ id: deviceId, name, score: totalScore, ts: Date.now() }) });
    if (isFirstSubmit) {
      const cur = (await (await fetch(`${FIREBASE_DB_URL}/globalRounds.json`)).json()) || 0;
      await fetch(`${FIREBASE_DB_URL}/globalRounds.json`, { method: "PUT", body: JSON.stringify(cur + 1) });
    }
  } catch (e) {}
  fetchGlobalRounds();
}

async function openLeaderboardModal() {
  const dateKey = getActiveDateLabel();
  const cleanKey = dateKey.replace(/\//g, "-");
  document.getElementById("lbModalTitle").textContent = `🏆 Top 25 - ${dateKey}`;
  const box = document.getElementById("lbListContainer");
  box.innerHTML = `<div style="text-align:center;padding:1rem;color:var(--muted);">Loading scores...</div>`;
  document.getElementById("leaderboardModal").classList.add("open");

  let entries = JSON.parse(localStorage.getItem(`coastillion_lb_${cleanKey}`) || "[]");
  try {
    const data = await (await fetch(`${FIREBASE_DB_URL}/leaderboards/${cleanKey}.json`)).json();
    if (data) entries = Object.values(data);
  } catch (e) {}
  entries.sort((a, b) => b.score - a.score || a.ts - b.ts);
  const top25 = entries.slice(0, 25);
  if (!top25.length) { box.innerHTML = `<div style="text-align:center;padding:1.2rem;color:var(--muted);">No completed runs for ${dateKey} yet - finish all 10 questions to claim #1!</div>`; return; }

  box.innerHTML = top25.map((it, i) => {
    const m = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`;
    const isMe = it.id === deviceId || (playerUsername && it.name.toLowerCase() === playerUsername.toLowerCase());
    return `<div class="lb-row ${isMe ? "me" : ""}"><span class="lb-rank">${m}</span><span class="lb-name">${it.name}</span><span class="lb-score">${it.score} ft</span></div>`;
  }).join("");
}

function parseUKDate(s) { const [d, m, y] = s.split("/").map(Number); return new Date(2000 + y, m - 1, d); }
function formatTodayUK() { const n = new Date(); return `${String(n.getDate()).padStart(2,"0")}/${String(n.getMonth()+1).padStart(2,"0")}/${String(n.getFullYear()).slice(-2)}`; }
function cleanText(s) { return s.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim(); }

const todayMidnight = new Date(); todayMidnight.setHours(0, 0, 0, 0);
const todayFormatted = formatTodayUK();
const AVAILABLE_DAYS = (typeof RAW_DAYS !== "undefined" ? RAW_DAYS : []).filter(d => parseUKDate(d.date) <= todayMidnight);
if (!AVAILABLE_DAYS.length && typeof RAW_DAYS !== "undefined") AVAILABLE_DAYS.push(RAW_DAYS[0]);

let currentDayIdx = Math.max(0, AVAILABLE_DAYS.length - 1);
let currentQIdx = 0, activeAnimId = null, autoAdvanceTimer = null, questionTimerInterval = null, timeRemaining = 50;

function syncStartingQuestionForDay() {
  const day = AVAILABLE_DAYS[currentDayIdx];
  if (!day) return;
  const saved = playerProgress[day.date] || {};
  const firstOpen = day.questions.findIndex((_, idx) => !saved[idx]);
  currentQIdx = firstOpen === -1 ? day.questions.length - 1 : firstOpen;
}

function playChainLiftSound(h) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const n = Math.max(6, Math.floor(h / 5)), dur = h >= 100 ? 1.4 : 1.3;
    for (let i = 0; i < n; i++) {
      const t = ctx.currentTime + (i / n) * dur, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(115 + i * 3.5, t); o.frequency.exponentialRampToValueAtTime(55, t + .04);
      g.gain.setValueAtTime(.22, t); g.gain.exponentialRampToValueAtTime(.001, t + .045);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + .05);
    }
    if (h > 0) {
      const t2 = ctx.currentTime + (h >= 100 ? 1.45 : 1.75), o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(h >= 100 ? 340 : 220, t2); o.frequency.exponentialRampToValueAtTime(75, t2 + .8);
      g.gain.setValueAtTime(.22, t2); g.gain.exponentialRampToValueAtTime(.001, t2 + .85);
      o.connect(g); g.connect(ctx.destination); o.start(t2); o.stop(t2 + .9);
    }
  } catch (e) {}
}

function setTrainOnPath(pathEl, p) {
  const len = pathEl.getTotalLength(), d = Math.min(Math.max(p, 0), 1) * len;
  const pt = pathEl.getPointAtLength(d), a = pathEl.getPointAtLength(Math.min(d + 2, len)), b = pathEl.getPointAtLength(Math.max(d - 2, 0));
  const deg = Math.atan2(a.y - b.y, a.x - b.x) * (180 / Math.PI);
  document.getElementById("coasterTrain").setAttribute("transform", `translate(${pt.x},${pt.y}) rotate(${deg})`);
}
function getLiftProg(h) { return h <= 0 ? 0 : 0.095 + (h / 100) * 0.905; }

function animateCoaster(targetH, instant = false) {
  if (activeAnimId) cancelAnimationFrame(activeAnimId);
  const lift = document.getElementById("liftGuidePath"), drop = document.getElementById("dropGuidePath"), out = document.getElementById("heightReadout");
  const c = Math.min(Math.max(targetH, 0), 100);
  out.classList.toggle("krillion-banner", c >= 100);
  const day = AVAILABLE_DAYS[currentDayIdx], saved = day && playerProgress[day.date]?.[currentQIdx];

  if (instant) {
    if (c >= 100) { setTrainOnPath(drop, 1); out.textContent = "🏆 100 ft - COASTILLION!"; }
    else if (c === 0) {
      setTrainOnPath(lift, 0); out.textContent = "0 ft / 100 ft";
      if (!saved) {
        const s = performance.now();
        (function roll(now) { const t = Math.min((now - s) / 450, 1); setTrainOnPath(lift, (1 - Math.pow(1 - t, 2)) * 0.095); if (t < 1) activeAnimId = requestAnimationFrame(roll); })(s);
      }
    } else { setTrainOnPath(lift, 0); out.textContent = `${c} ft / 100 ft`; }
    return;
  }
  if (c === 0) {
    const s = performance.now();
    (function back(now) { const t = Math.min((now - s) / 500, 1); setTrainOnPath(lift, 0.095 * (1 - t * t)); out.textContent = "0 ft / 100 ft"; if (t < 1) activeAnimId = requestAnimationFrame(back); })(s);
    return;
  }
  const s = performance.now(), tp = getLiftProg(c);
  (function step(now) {
    const el = now - s;
    if (el <= 1350) { const t = el / 1350, e = 1 - Math.pow(1 - t, 2); setTrainOnPath(lift, 0.095 + (tp - 0.095) * e); out.textContent = `${Math.round(c * e)} ft / 100 ft`; activeAnimId = requestAnimationFrame(step); }
    else if (c >= 100) { const de = el - 1350; if (de <= 1050) { const td = de / 1050; setTrainOnPath(drop, td * td); out.textContent = "🏆 100 ft - COASTILLION!"; activeAnimId = requestAnimationFrame(step); } else { setTrainOnPath(drop, 1); out.textContent = "🏆 100 ft - COASTILLION!"; } }
    else { const al = el - 1350; if (al <= 350) { setTrainOnPath(lift, tp); out.textContent = `${c} ft / 100 ft`; activeAnimId = requestAnimationFrame(step); } else if (al <= 1150) { const tb = (al - 350) / 800; setTrainOnPath(lift, tp * (1 - tb * tb)); out.textContent = `${c} ft / 100 ft`; activeAnimId = requestAnimationFrame(step); } else { setTrainOnPath(lift, 0); out.textContent = `${c} ft / 100 ft`; } }
  })(s);
}

function stopTimer() { if (questionTimerInterval) { clearInterval(questionTimerInterval); questionTimerInterval = null; } }
function updateTimerBadge(s, done = false) {
  const b = document.getElementById("timerBadge"); b.classList.remove("warn", "danger");
  if (done) { b.textContent = "⏱️ Done"; return; }
  b.textContent = `⏱️ ${s}s`; if (s <= 5) b.classList.add("danger"); else if (s <= 15) b.classList.add("warn");
}
function startTimer() {
  stopTimer(); timeRemaining = 50; updateTimerBadge(50, false);
  questionTimerInterval = setInterval(() => { timeRemaining--; updateTimerBadge(timeRemaining, false); if (timeRemaining <= 0) { stopTimer(); handleTimeOut(); } }, 1000);
}
function handleTimeOut() {
  const day = AVAILABLE_DAYS[currentDayIdx];
  if (playerProgress[day.date]?.[currentQIdx]) return;
  if (!playerProgress[day.date]) playerProgress[day.date] = {};
  playerProgress[day.date][currentQIdx] = { answer: "Time's Up!", height: 0, timedOut: true };
  saveProgressToDisk(); animateCoaster(0, false); renderScreen(false);
  if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
  if (currentQIdx < day.questions.length - 1) autoAdvanceTimer = setTimeout(() => { currentQIdx++; renderScreen(true); }, 1500);
}
function giveUpQuestion() {
  const day = AVAILABLE_DAYS[currentDayIdx], q = day.questions[currentQIdx];
  if (playerProgress[day.date]?.[currentQIdx]) return;
  stopTimer();
  const best = [...q.items].sort((a, b) => b[1] - a[1])[0];
  if (!playerProgress[day.date]) playerProgress[day.date] = {};
  playerProgress[day.date][currentQIdx] = { answer: "Gave Up", height: 0, gaveUp: true, revealed: best ? `${best[0]} (${best[1]} ft)` : "None" };
  saveProgressToDisk(); animateCoaster(0, false); renderScreen(false);
  if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
  if (currentQIdx < day.questions.length - 1) autoAdvanceTimer = setTimeout(() => { currentQIdx++; renderScreen(true); }, 2100);
}
function getActiveDateLabel() {
  const day = AVAILABLE_DAYS[currentDayIdx];
  return (currentDayIdx === AVAILABLE_DAYS.length - 1 && parseUKDate(day.date) < todayMidnight) ? todayFormatted : day.date;
}
async function updateSummaryCard() {
  const day = AVAILABLE_DAYS[currentDayIdx], prog = playerProgress[day.date] || {}, card = document.getElementById("summaryCard");
  if (Object.keys(prog).length === day.questions.length) {
    let tot = 0, peaks = 0, html = "";
    day.questions.forEach((_, idx) => {
      const e = prog[idx]; tot += e.height; if (e.height >= 100) peaks++;
      const ic = e.height >= 100 ? "🏆" : e.height >= 70 ? "🔥" : e.gaveUp ? "🏳️" : e.height === 0 ? "⏱️" : "🎢";
      html += `<div class="summary-row"><span>Q${idx + 1}:</span><strong>${ic} ${e.height} ft</strong></div>`;
    });
    await syncLeaderboardScore(getActiveDateLabel(), tot);
    if (currentQIdx === day.questions.length - 1) {
      document.getElementById("summaryTotalBadge").textContent = `${tot} / ${day.questions.length * 100} ft`;
      document.getElementById("heightMilestoneBox").textContent = `🎢 ${getMilestoneMessage(tot)}`;
      document.getElementById("summarySubtext").textContent = `Daily attempt locked in! You hit ${peaks} One-in-a-Coastillion peak${peaks === 1 ? "" : "s"}. Come back tomorrow!`;
      document.getElementById("summaryBreakdown").innerHTML = html;
      card.classList.add("visible");
    } else card.classList.remove("visible");
  } else card.classList.remove("visible");
}
function shareToWhatsApp() {
  const day = AVAILABLE_DAYS[currentDayIdx], prog = playerProgress[day.date] || {};
  let tot = 0, lines = [];
  day.questions.forEach((_, idx) => { const e = prog[idx]; if (e) { tot += e.height; const ic = e.height >= 100 ? "🏆" : e.height >= 70 ? "🔥" : e.gaveUp ? "🏳️" : e.height === 0 ? "⏱️" : "🎢"; lines.push(`Q${idx + 1}: ${ic} ${e.height} ft`); } });
  const msg = `🎢 Coastillion (${getActiveDateLabel()})\nScore: ${tot} / ${day.questions.length * 100} ft\n${getMilestoneMessage(tot)}\n\n${lines.join("\n")}\n\nPlay at: ${window.location.href}`;
  window.open(["https:/", "whatsapp.com", "send?text="].join("/") + encodeURIComponent(msg), "_blank");
}
function renderScreen(instantCar = true) {
  const day = AVAILABLE_DAYS[currentDayIdx];
  if (!day) { document.getElementById("promptText").textContent = "Error: questions.js not loaded!"; return; }
  const q = day.questions[currentQIdx], saved = playerProgress[day.date]?.[currentQIdx];
  document.getElementById("dayTitle").textContent = getActiveDateLabel();
  document.getElementById("qCounter").textContent = `Question ${currentQIdx + 1} of ${day.questions.length}`;
  document.getElementById("promptText").textContent = q.prompt;
  document.getElementById("prevDayBtn").disabled = currentDayIdx === 0;
  document.getElementById("nextDayBtn").disabled = currentDayIdx >= AVAILABLE_DAYS.length - 1;
  document.getElementById("prevQBtn").disabled = currentQIdx === 0;
  document.getElementById("nextQBtn").disabled = currentQIdx >= day.questions.length - 1;
  let tot = 0; if (playerProgress[day.date]) Object.values(playerProgress[day.date]).forEach(e => tot += e.height);
  document.getElementById("dayScore").textContent = `Total: ${tot} / ${day.questions.length * 100} ft`;
  const inp = document.getElementById("guessInput"), cb = document.getElementById("climbBtn"), gb = document.getElementById("giveUpBtn");
  if (saved) {
    stopTimer(); updateTimerBadge(0, true);
    inp.value = (saved.timedOut || saved.gaveUp) ? "" : saved.answer; inp.disabled = true; cb.disabled = true; gb.disabled = true;
    if (saved.gaveUp) document.getElementById("resultText").innerHTML = `🏳️ <strong>Gave up!</strong> 0 ft scored. Top niche answer: <strong>${saved.revealed}</strong>`;
    else if (saved.timedOut) document.getElementById("resultText").innerHTML = `⏱️ <strong>Time's up!</strong> 0 ft scored for this question.`;
    else document.getElementById("resultText").innerHTML = `✅ Locked in: <strong>${saved.answer}</strong> - ${saved.height >= 100 ? "🏆 ONE IN A COASTILLION! Over the top!" : `Climbed to <strong>${saved.height} ft</strong> and rolled back!`}`;
    if (instantCar) animateCoaster(saved.height, true);
  } else {
    inp.value = ""; inp.disabled = false; cb.disabled = false; gb.disabled = false;
    document.getElementById("resultText").textContent = "Enter a valid answer before the 50s timer runs out!";
    animateCoaster(0, true); startTimer(); if (playerUsername) inp.focus();
  }
  updateSummaryCard();
}
function submitGuess() {
  const inp = document.getElementById("guessInput"), cb = document.getElementById("climbBtn");
  if (cb.disabled) return;
  const cg = cleanText(inp.value); if (!cg) return;
  const day = AVAILABLE_DAYS[currentDayIdx], q = day.questions[currentQIdx];
  if (playerProgress[day.date]?.[currentQIdx]) return;
  const match = q.items.find(it => [it[0], ...it.slice(2)].map(cleanText).includes(cg));
  if (!match) { document.getElementById("resultText").innerHTML = `❌ <strong>"${inp.value}"</strong> isn't on our list - keep trying before time runs out!`; return; }
  stopTimer(); cb.disabled = true; document.getElementById("giveUpBtn").disabled = true; inp.disabled = true;
  if (!playerProgress[day.date]) playerProgress[day.date] = {};
  playerProgress[day.date][currentQIdx] = { answer: match[0], height: match[1] };
  saveProgressToDisk(); playChainLiftSound(match[1]); animateCoaster(match[1], false); renderScreen(false);
  if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
  if (currentQIdx < day.questions.length - 1) autoAdvanceTimer = setTimeout(() => { currentQIdx++; renderScreen(true); }, 2750);
}
function changeQuestion(d) { if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer); const n = currentQIdx + d; if (n >= 0 && n < AVAILABLE_DAYS[currentDayIdx].questions.length) { currentQIdx = n; renderScreen(true); } }
function changeDay(d) { if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer); const n = currentDayIdx + d; if (n >= 0 && n < AVAILABLE_DAYS.length) { currentDayIdx = n; syncStartingQuestionForDay(); renderScreen(true); } }

fetchGlobalRounds();
syncStartingQuestionForDay();
renderScreen(true);
