import { STR, NAME, FI, FI_TITLE, PHONE_DISPLAY, PHONE_TEL, CASE_ID, AMOUNT_LOAN, AMOUNT_OWED, MONTHS, AM_PM } from "./i18n.js";

/* ───────── state ───────── */
const qs = new URLSearchParams(location.search);
const saved = sessionStorage.getItem("fcpc.lang");
let lang = ["en", "km"].includes(qs.get("lang")) ? qs.get("lang") : saved === "km" ? "km" : "en";
const S = {
  phone: "",
  choice: null, // 0 recommended, 1 statement, 2 decline
  plan: null,
  statement: "",
  step: 0,
  revealed: false,
  result: null,
  agree: false,
};
const $screen = document.getElementById("screen");
const $toast = document.getElementById("toast");
let timer = null;

/* ───────── helpers ───────── */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const L = (entry) => (lang === "km" ? entry[1] : entry[0]);
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const cap = (s) => (lang === "km" ? s : s.charAt(0).toUpperCase() + s.slice(1));
function t(key, vars = {}) {
  const e = STR[key];
  if (!e) throw new Error("missing string " + key);
  const v = { name: L(NAME), fi: L(FI), Fi: cap(L(FI)), phone: PHONE_DISPLAY, ...vars };
  return L(e).replace(/\{(\w+)\}/g, (_, k) => (k in v ? v[k] : "{" + k + "}"));
}
const phoneLine = () => '<b>' + PHONE_DISPLAY + "</b>";
function setLang(l) {
  lang = l;
  sessionStorage.setItem("fcpc.lang", l);
  document.documentElement.lang = l === "km" ? "km" : "en";
  document.documentElement.classList.toggle("km", l === "km");
}
function toast(msg) {
  $toast.textContent = msg;
  $toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => $toast.classList.remove("show"), 3600);
}
const go = (route) => {
  if (location.hash === "#/" + route) render();
  else location.hash = "#/" + route;
};
const svgBack = "←";
const plans = () => [
  { label: t("ob.planFull", { amount: money(AMOUNT_OWED) }), kind: "plan" },
  { label: t("ob.planMonths", { amount: money(Math.ceil(AMOUNT_OWED / 6)), months: 6 }), kind: "plan" },
  { label: t("ob.planMonths", { amount: money(Math.ceil(AMOUNT_OWED / 12)), months: 12 }), kind: "plan" },
  { label: t("ob.planOther"), kind: "plan" },
];

/* ───────── icons ───────── */
const ic = {
  scale: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#174ca1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/></svg>',
  doc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#174ca1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M8 13h8M8 17h5"/></svg>',
  bank: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#174ca1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 10h16M12 3l9 6H3zM6 10v8M10 10v8M14 10v8M18 10v8"/></svg>',
  check: (c = "#174ca1", s = 30) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="' + c + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bell: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#174ca1" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  folder: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  help: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/></svg>',
  tick: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const brand = () => '<div class="brand"><img src="assets/img/fcpc-logo.png" alt=""><span>FCPC</span></div>';

/* ───────── screens ───────── */
function sms() {
  return '<section class="screen sms">' +
    '<div class="status"><span>9:32</span><span>●●●</span></div>' +
    '<div class="who"><div class="av"><img src="assets/img/fcpc-logo.png" alt=""></div><div><b>' + t("sms.sender") + "</b><span>" + t("sms.senderSub") + "</span></div></div>" +
    '<div class="bubble">' +
    "<p>" + t("sms.p1") + "</p>" +
    "<p>" + t("sms.p2") + '<br><a data-go="language">respond.example/XB2K9</a></p>' +
    "<p>" + t("sms.p3") + " " + phoneLine() + "</p>" +
    '<p class="sig">' + t("sms.sig") + "</p></div>" +
    '<div class="time">' + t("sms.time") + "</div></section>";
}

function language() {
  const row = (code, native, label) =>
    '<button class="lang-row' + (lang === code ? " sel" : "") + '" data-lang="' + code + '"><span><span class="n">' + native + "</span>" + (label ? "<small>" + label + "</small>" : "") + '</span><span class="radio"></span></button>';
  return '<section class="screen lang">' +
    '<div class="top">' + brand() + "</div>" +
    "<h1>" + t("lang.heading") + "</h1>" +
    '<div class="list">' + row("en", "English", "") + row("km", "ខ្មែរ", "Khmer") + "</div>" +
    '<div class="foot"><button class="pill" data-go="intro/1">' + t("common.continue") + "</button></div></section>";
}

function trustTitle() {
  const s = t("intro.trustTitle");
  if (lang !== "km") return s;
  const w = s.split(" ");
  return w.slice(0, 2).join(" ") + "<br>" + w.slice(2).join(" ");
}
function trustValues() {
  const it = t("intro.trustValues").split(" · ");
  return [it.slice(0, 2), it.slice(2, 4), it.slice(4)].map((x) => x.join(" · ")).join("<br>");
}
function intro(n) {
  const back = '<button class="back" data-go="' + (n === 1 ? "language" : "intro/" + (n - 1)) + '" aria-label="' + t("common.back") + '">' + svgBack + "</button>";
  const logo = '<div class="logo-top"><img src="assets/img/fcpc-logo.png" alt=""><span>FCPC</span></div>';
  const next = (white) => '<div class="cta"><button class="pill' + (white ? " white" : "") + '" data-go="' + (n === 4 ? "login/1" : "intro/" + (n + 1)) + '">' + t("intro.next") + "</button></div>";
  if (n === 1)
    return '<section class="screen slide">' + back + logo + "<h1>" + t("intro.hello") + '</h1><p class="body">' + t("intro.helloBody") + '</p><div class="photo" style="background-image:url(assets/img/01-welcome-tinted.jpg)"></div>' + next() + "</section>";
  if (n === 2)
    return '<section class="screen slide">' + back + logo + "<h1>" + t("intro.helpTitle") + '</h1><p class="body">' + t("intro.helpBody") + '</p><div class="photo" style="background-image:url(assets/img/02-how-fcpc-helps-tinted.jpg)"></div>' + next() + "</section>";
  if (n === 3)
    return '<section class="screen slide trust-s">' + back + '<div class="full" style="background-image:url(assets/img/03-trust-tinted.jpg)"></div>' +
      '<div class="trust"><img src="assets/img/fcpc-logo.png" alt=""><div class="kicker">' + (lang === "km" ? t("org.name") : "Financial Consumer<br>Protection Center") + "</div><h2>" + trustTitle() + '</h2><div class="vals">' + trustValues() + "</div></div>" +
      '<div class="card"><p>' + t("intro.trustCard") + '</p><div class="org">' + t("org.city") + "</div></div>" + next(true) + "</section>";
  const steps = [["scale", 1], ["doc", 2], ["bank", 3]].map(([i, k]) => '<div class="step"><div class="ic">' + ic[i] + "</div><div><b>" + t("intro.step" + k + "a") + "</b><span>" + t("intro.step" + k + "b") + "</span></div></div>").join("");
  return '<section class="screen slide">' + back + logo + "<h1>" + t("intro.stepsTitle") + '</h1><div class="steps">' + steps + '</div><div class="photo" style="height:45cqh;background-image:url(assets/img/04-next-steps-tinted.jpg)"></div>' + next() + "</section>";
}

function loginTop(n, backTo) {
  return '<div class="topbar"><button class="bk" data-go="' + backTo + '" aria-label="' + t("common.back") + '">' + svgBack + "</button><span>" + t("login.step", { n }) + '</span></div><div class="bar"><i style="width:' + (n * 100) / 3 + '%"></i></div>';
}
const helpFoot = () => '<div class="helpline">' + t("common.help") + ' <a href="tel:' + PHONE_TEL + '"><b>' + PHONE_DISPLAY + "</b></a></div>";

function login1() {
  return '<section class="screen login">' + loginTop(1, "intro/4") +
    '<div class="logo"><img src="assets/img/fcpc-logo.png" alt=""><span>' + t("org.name") + "</span></div>" +
    '<div class="note"><h2>🔔 ' + t("login.title") + "</h2><p>" + t("login.sub") + "</p></div>" +
    "<label for=\"phone\">" + t("login.label") + "</label>" +
    '<div class="field"><input id="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+855 XX XXX XXX" value="' + esc(S.phone) + '"></div><div class="err" id="err"></div>' +
    '<div class="act" style="bottom:184px"><button class="pill" id="go1">' + t("common.continue") + "</button></div>" + helpFoot() + "</section>";
}
function maskPhone() {
  const d = S.phone.replace(/\D/g, "");
  return "+855 XX XXX " + d.slice(-3).padStart(3, "X");
}
function login2() {
  const boxes = Array.from({ length: 6 }, (_, i) => '<input inputmode="numeric" maxlength="1" autocomplete="' + (i === 0 ? "one-time-code" : "off") + '" aria-label="' + (i + 1) + '">').join("");
  return '<section class="screen login">' + loginTop(2, "login/1") +
    "<h1>" + t("otp.title") + '</h1><p class="lead">' + t("otp.sent", { mask: '<span dir="ltr" style="white-space:nowrap">' + maskPhone() + "</span>" }) + "</p>" +
    '<div class="otp">' + boxes + '</div><div class="err" id="err" style="text-align:center"></div>' +
    '<div class="otp-help"><div>' + t("otp.noCode") + ' <button class="lnk" id="resend" disabled>' + t("otp.resend") + '</button> <span id="cd"></span></div><a class="alt">' + t("otp.alt") + "</a></div>" +
    '<div class="act" style="bottom:184px"><button class="pill" id="go2">' + t("otp.verify") + "</button></div>" + helpFoot() + "</section>";
}
function login3() {
  const check = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return '<section class="screen login">' + loginTop(3, "login/2") +
    '<h1 style="margin-top:26px">' + t("terms.title") + "</h1>" +
    '<div class="terms-box" id="terms"><p>' + t("terms.p1a") + "<b>" + t("terms.p1b") + "</b></p><p>" + t("terms.p2") + "</p><p>" + t("terms.p3") + "</p></div>" +
    '<label class="agree" style="margin-bottom:0"><input type="checkbox" id="agree"' + (S.agree ? " checked" : "") + '><span class="box">' + check + "</span><span>" + t("terms.agree1") + '<a href="https://fcpcam.org/' + (lang === "km" ? "km/" : "en/") + 'privacy/" target="_blank" rel="noopener">' + t("terms.agreeTos") + "</a>" + t("terms.agreeAnd") + '<a href="https://fcpcam.org/' + (lang === "km" ? "km/" : "en/") + 'privacy/" target="_blank" rel="noopener">' + t("terms.agreePp") + "</a></span></label>" +
    '<div class="err" id="err"></div>' +
    '<div class="act" style="bottom:calc(92px + env(safe-area-inset-bottom))"><button class="pill" id="go3">' + t("terms.accept") + "</button></div>" + helpFoot() + "</section>";
}

/* onboarding story */
const TAPE = 6;
const tapeHtml = (step, all) => '<div class="tape">' + Array.from({ length: TAPE }, (_, i) => '<i class="' + (all || i <= step ? "on" : "") + (!all && i === step ? " cur" : "") + '"></i>').join("") + "</div>";
function storyHtml() {
  const a = (s) => '<span class="acc">' + s + "</span>";
  const amountLoan = money(AMOUNT_LOAN), amountOwed = money(AMOUNT_OWED);
  switch (S.step) {
    case 0:
      return '<div class="story"><p>' + a(t("ob.greeting1")) + "<br>" + t("ob.greeting2") + "</p></div>";
    case 1:
      return '<div class="story"><p>' + t("ob.caseLine", { amount: a(amountLoan) }) + "</p>" + (S.revealed ? "<p>" + t("ob.caseAmount", { amount: a(amountOwed) }) + "</p>" : "") + "</div>";
    case 2:
      return '<div class="story"><p>' + t("ob.invite1") + a(t("ob.invite2")) + t("ob.invite3") + "</p></div>";
    case 3:
      return '<div class="story"><p>' + t("ob.empathy1") + a(t("ob.empathy2")) + t("ob.empathy3") + "</p></div>";
    case 4:
      return '<div class="story"><h3 class="big">' + t("ob.decision") + '</h3><div class="choices">' +
        [0, 1, 2].map((i) => '<button class="choice' + (S.choice === i ? " sel" : "") + '" data-choice="' + i + '"><span>' + t("ob.opt" + i) + '</span><span class="radio"></span></button>').join("") + "</div></div>";
    default:
      if (S.choice === 0)
        return '<div class="story"><h3 class="big">' + t("ob.recoHeading") + '</h3><div class="choices">' +
          plans().map((p, i) => '<button class="choice' + (S.plan === i ? " sel" : "") + '" data-plan="' + i + '"><span>' + esc(p.label) + '</span><span class="radio"></span></button>').join("") + "</div></div>";
      if (S.choice === 1)
        return '<div class="story"><h3>' + t("ob.stmtHeading") + '</h3><textarea class="stmt" id="stmt" rows="5" maxlength="1000" placeholder="' + esc(t("ob.stmtPlaceholder")) + '">' + esc(S.statement) + '</textarea><div class="counter"><div class="tr"><i id="trk"></i></div><span id="cnt"></span></div></div>';
      return '<div class="story"><p>' + t("ob.declineWarn1") + a(t("ob.declineWarn2")) + t("ob.declineWarn3") + "</p></div>";
  }
}
function obButtons() {
  const decline = S.step === 5 && S.choice === 2;
  const backLabel = decline ? t("ob.goBack") : t("common.back");
  const nextLabel = S.step === 5 ? (decline ? t("ob.confirm") : t("ob.submit")) : t("common.next");
  const disabled = (S.step === 4 && S.choice === null) || (S.step === 5 && ((S.choice === 0 && S.plan === null) || (S.choice === 1 && !S.statement.trim())));
  return (S.step !== 0 ? '<button class="pill" id="ob-back">' + backLabel + "</button>" : "") + '<button class="pill" id="ob-next"' + (disabled ? " disabled" : "") + ">" + nextLabel + "</button>";
}
function onboard() {
  return '<section class="screen" id="ob"><div class="ob-top">' + brand() + '</div><div class="ob-stage" id="ob-stage">' + storyHtml() + '</div><div class="ob-actions"><div class="btns" id="ob-btns">' + obButtons() + "</div><div id=\"ob-tape\">" + tapeHtml(S.step) + "</div></div></section>";
}
function obRefresh(full = true) {
  const stage = document.getElementById("ob-stage");
  if (full) stage.innerHTML = storyHtml();
  document.getElementById("ob-btns").innerHTML = obButtons();
  document.getElementById("ob-tape").innerHTML = tapeHtml(S.step);
  bindOb();
}
function counter() {
  const el = document.getElementById("cnt");
  if (!el) return;
  const used = S.statement.length / 1000;
  const color = used >= 1 ? "#c0392b" : used >= 0.8 ? "#b26b00" : "#939598";
  el.textContent = S.statement.length + "/1000 " + t("ob.chars");
  el.style.color = color;
  const trk = document.getElementById("trk");
  trk.style.width = used * 100 + "%";
  trk.style.background = color;
}
function bindOb() {
  const stage = document.getElementById("ob-stage");
  stage.querySelectorAll("[data-choice]").forEach((b) => (b.onclick = () => {
    const i = +b.dataset.choice;
    if (S.choice !== i) { S.plan = null; S.statement = ""; }
    S.choice = i;
    obRefresh(false);
    stage.querySelectorAll("[data-choice]").forEach((x) => x.classList.toggle("sel", +x.dataset.choice === i));
  }));
  stage.querySelectorAll("[data-plan]").forEach((b) => (b.onclick = () => {
    S.plan = +b.dataset.plan;
    stage.querySelectorAll("[data-plan]").forEach((x) => x.classList.toggle("sel", +x.dataset.plan === S.plan));
    obRefresh(false);
  }));
  const ta = document.getElementById("stmt");
  if (ta) {
    ta.oninput = () => { S.statement = ta.value.slice(0, 1000); counter(); document.getElementById("ob-btns").innerHTML = obButtons(); bindOb(); };
    counter();
  }
  const nx = document.getElementById("ob-next"), bk = document.getElementById("ob-back");
  if (nx) nx.onclick = obNext;
  if (bk) bk.onclick = obBack;
}
function obNext() {
  if (S.step === 1 && !S.revealed) { S.revealed = true; obRefresh(); return; }
  if (S.step < 4) { S.step++; obRefresh(); return; }
  if (S.step === 4) { if (S.choice === null) return; S.step = 5; obRefresh(); return; }
  // submit
  if (S.choice === 0) S.result = { kind: "settle", label: plans()[S.plan].label };
  else if (S.choice === 1) S.result = { kind: "stmt", text: S.statement.trim() };
  else S.result = { kind: "decline" };
  go("done");
}
function obBack() {
  if (S.step === 1 && S.revealed) S.revealed = false;
  if (S.step > 0) S.step--;
  obRefresh();
}
function done() {
  const r = S.result || { kind: "settle" };
  const k = r.kind;
  const h = k === "settle" ? t("done.settleH") : k === "stmt" ? t("done.stmtH") : t("done.declineH");
  const b = k === "settle" ? t("done.settleB") : k === "stmt" ? t("done.stmtB") : t("done.declineB");
  const cta = k === "decline" ? t("done.viewDetails") : t("done.viewCase");
  return '<section class="screen done"><div class="ob-top">' + brand() + '</div><div class="mid pop"><div class="ring">' + ic.check() + "</div><h1>" + h + "</h1><p>" + b + '</p></div><div class="ob-actions"><div class="btns"><button class="pill" data-go="home">' + cta + " →</button></div>" + tapeHtml(5, true) + "</div></section>";
}

/* home / updates / messages */
function langToggle() {
  return '<div class="langtog"><button data-setlang="en" class="' + (lang === "en" ? "on" : "") + '">EN</button><button data-setlang="km" class="' + (lang === "km" ? "on" : "") + '">ខ្មែរ</button></div>';
}
function navBar(active) {
  const it = (id, label, icon, route) => '<button class="' + (active === id ? "on" : "") + '" data-nav="' + route + '">' + ic[icon] + "<span>" + label + "</span></button>";
  return '<nav class="navb">' + it("home", t("nav.cases"), "folder", "home") + (active === "updates" ? it("updates", t("nav.updates"), "bell2", "updates") : it("messages", t("nav.messages"), "chat", "messages")) + it("help", t("nav.help"), "help", "help") + "</nav>";
}
ic.bell2 = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>';
function appHeader() {
  return '<div class="hdr">' + brand() + '<div class="hdr-r">' + langToggle() + '<button class="bell" data-go="updates" aria-label="' + t("nav.updates") + '">' + ic.bell + "<b>1</b></button></div></div>";
}
function home() {
  return '<section class="screen app">' + appHeader() + '<div class="body-c"><div class="label-caps">' + t("home.label") + '</div><div class="case"><div class="h"><div>' +
    t("home.title", { fi: L(FI_TITLE) }) + "</div><small>" + t("home.caseId", { id: CASE_ID }) + '</small></div><div class="a"><button class="p" data-toast="1">' + t("home.open") + '</button><button data-toast="1">' + t("home.read") + "</button></div></div></div>" + navBar("home") + "</section>";
}
function stamp() {
  const d = new Date();
  let h = d.getHours();
  const ap = AM_PM[lang][h >= 12 ? 1 : 0];
  h = h % 12 || 12;
  return d.getDate() + " " + MONTHS[lang][d.getMonth()] + " " + d.getFullYear() + " • " + String(h).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0") + " " + ap;
}
function updates() {
  const r = S.result || { kind: "settle", label: plans()[0].label };
  let title, body, tag;
  if (r.kind === "settle") { title = t("upd.settleTitle"); body = t("upd.settleBody", { label: r.label }); tag = t("upd.settleTag"); }
  else if (r.kind === "stmt") { title = t("upd.stmtTitle"); body = esc(r.text) || t("upd.stmtEmpty"); tag = t("upd.stmtTag"); }
  else { title = t("upd.declineTitle"); body = t("upd.declineBody"); tag = t("upd.declineTag"); }
  return '<section class="screen app">' + appHeader() + '<div class="body-c upd"><h1>' + t("upd.heading") + '</h1><div class="chips"><span class="on">' + t("upd.fAll") + "</span><span>" + t("upd.fCases") + "</span><span>" + t("upd.fMsgs") + '</span></div>' +
    '<div class="item"><div class="ck">' + ic.check("#174ca1", 18) + '</div><div><h4>' + title + '</h4><div class="meta">' + t("upd.meta") + " &nbsp;•&nbsp; " + stamp() + '</div><div class="txt">' + body + '</div><div class="row"><button data-toast="1">' + t("upd.viewCase") + "</button><span>" + tag + "</span></div></div></div></div>" + navBar("updates") + "</section>";
}
function messages() {
  return '<section class="screen app">' + appHeader() + '<div class="empty">' + t("msgs.empty") + "</div>" + navBar("messages") + "</section>";
}
function helpSheet() {
  const host = document.getElementById("frame");
  const wrap = document.createElement("div");
  wrap.id = "sheetwrap";
  wrap.innerHTML = '<div class="scrim"></div><div class="sheet" role="dialog"><h3>' + t("helpSheet.title") + '</h3><div class="org">' + t("org.name") + "</div><dl><dt>" + t("helpSheet.phone") + '</dt><dd><a href="tel:' + PHONE_TEL + '">' + PHONE_DISPLAY + "</a></dd><dt>" + t("helpSheet.email") + '</dt><dd><a href="mailto:hotline@fcpc.org.kh">hotline@fcpc.org.kh</a></dd><dt></dt><dd>' + esc(t("helpSheet.address")) + '</dd></dl><div class="safe">' + t("helpSheet.safety") + '</div><button class="pill" id="sheet-close">' + t("common.close") + "</button></div>";
  host.appendChild(wrap);
  const close = () => wrap.remove();
  wrap.querySelector(".scrim").onclick = close;
  wrap.querySelector("#sheet-close").onclick = close;
}

/* ───────── router ───────── */
const ROUTES = {
  sms, language,
  "intro/1": () => intro(1), "intro/2": () => intro(2), "intro/3": () => intro(3), "intro/4": () => intro(4),
  "login/1": login1, "login/2": login2, "login/3": login3,
  onboard, done, home, updates, messages,
};
let current = "";
function render() {
  clearInterval(timer);
  document.getElementById("sheetwrap")?.remove();
  let route = location.hash.replace(/^#\//, "") || "sms";
  if (!ROUTES[route]) route = "sms";
  if (route === "onboard" && current !== "onboard") { S.step = 0; S.revealed = false; S.choice = null; S.plan = null; S.statement = ""; }
  current = route;
  setLang(lang);
  $screen.innerHTML = ROUTES[route]();
  document.title = "FCPC – " + t("org.name");
  bind(route);
}
function bind(route) {
  $screen.querySelectorAll("[data-go]").forEach((el) => (el.onclick = () => go(el.dataset.go)));
  $screen.querySelectorAll("[data-setlang]").forEach((el) => (el.onclick = () => { setLang(el.dataset.setlang); render(); }));
  $screen.querySelectorAll("[data-toast]").forEach((el) => (el.onclick = () => toast(t("home.toast"))));
  $screen.querySelectorAll("[data-nav]").forEach((el) => (el.onclick = () => (el.dataset.nav === "help" ? helpSheet() : go(el.dataset.nav))));
  if (route === "language") {
    $screen.querySelectorAll("[data-lang]").forEach((el) => (el.onclick = () => { setLang(el.dataset.lang); render(); }));
  }
  if (route === "login/1") {
    const inp = $screen.querySelector("#phone"), err = $screen.querySelector("#err");
    const submit = () => {
      // Prototype: no phone number needed, Continue always moves on.
      S.phone = inp.value; go("login/2");
    };
    $screen.querySelector("#go1").onclick = submit;
    inp.onkeydown = (e) => e.key === "Enter" && submit();
    inp.oninput = () => (err.textContent = "");
  }
  if (route === "login/2") {
    const boxes = [...$screen.querySelectorAll(".otp input")], err = $screen.querySelector("#err");
    boxes[0].focus();
    boxes.forEach((b, i) => {
      b.oninput = () => { b.value = b.value.replace(/\D/g, "").slice(-1); err.textContent = ""; if (b.value && boxes[i + 1]) boxes[i + 1].focus(); };
      b.onkeydown = (e) => { if (e.key === "Backspace" && !b.value && boxes[i - 1]) boxes[i - 1].focus(); if (e.key === "Enter") verify(); };
      b.onpaste = (e) => { const d = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6); if (!d) return; e.preventDefault(); [...d].forEach((c, j) => boxes[j] && (boxes[j].value = c)); boxes[Math.min(d.length, 5)].focus(); };
    });
    const verify = () => { go("login/3"); }; // prototype: no OTP needed
    $screen.querySelector("#go2").onclick = verify;
    let left = 42;
    const cd = $screen.querySelector("#cd"), rs = $screen.querySelector("#resend");
    const tick = () => { cd.textContent = left > 0 ? t("otp.in", { t: "0:" + String(left).padStart(2, "0") }) : ""; rs.disabled = left > 0; };
    tick();
    timer = setInterval(() => { if (left > 0) left--; tick(); }, 1000);
    rs.onclick = () => { left = 42; tick(); };
  }
  if (route === "login/3") {
    const ag = $screen.querySelector("#agree"), err = $screen.querySelector("#err");
    ag.onchange = () => { S.agree = ag.checked; if (ag.checked) err.textContent = ""; };
    $screen.querySelector("#go3").onclick = () => { if (!ag.checked) { err.textContent = t("terms.error"); return; } go("onboard"); };
  }
  if (route === "onboard") bindOb();
}
window.addEventListener("hashchange", render);
setLang(lang);
render();
