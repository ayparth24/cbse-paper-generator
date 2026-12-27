/* Paper Generator - CBSE Class 12 practice paper builder. Offline, single page. */
(function () {
  "use strict";

  var APP_VERSION = "1.6.1";
  var REPO = "ayparth24/cbse-paper-generator";
  var QB = (typeof window !== "undefined" && window.QB) ? window.QB : [];
  var LS = "qpg.v1";

  var SUBJECTS = { phy: "Physics", chem: "Chemistry", maths: "Maths", bio: "Biology", sci10: "Science", mat10: "Maths", sst10: "Social Science", eng10: "English", hin10: "Hindi" };
  var CLASSES = { c12: { name: "Class 12", label: "Class XII" }, c10: { name: "Class 10", label: "Class X" } };
  var SUBJ_CLASS = { phy: "c12", chem: "c12", maths: "c12", bio: "c12", sci10: "c10", mat10: "c10", sst10: "c10", eng10: "c10", hin10: "c10" };
  function clsOf(subject) { return SUBJ_CLASS[subject] || "c12"; }
  function subjectsFor(klass) {
    return Object.keys(SUBJECTS).filter(function (k) { return clsOf(k) === klass; });
  }
  var MARKS = { A: 1, B: 2, C: 3, D: 4, E: 5 };
  var PATTERNS = {
    full:  { label: "Full paper", sub: "70 marks · 3 ghante", marks: 70, minutes: 180, sec: { A: 16, B: 5, C: 7, D: 2, E: 3 } },
    half:  { label: "Half paper", sub: "35 marks · 90 min",   marks: 35, minutes: 90,  sec: { A: 6,  B: 3, C: 3, D: 1, E: 2 } },
    quick: { label: "Quick test", sub: "20 marks · 30 min",   marks: 20, minutes: 30,  sec: { A: 8,  B: 2, C: 1, D: 0, E: 1 } },
    custom: { label: "Custom test", sub: "apne hisaab se", marks: 0, minutes: 0, sec: {} }
  };
  var MATH_PATTERNS = {
    full:  { label: "Full paper", sub: "80 marks · 3 ghante", marks: 80, minutes: 180, sec: { A: 20, B: 5, C: 6, D: 3, E: 4 } },
    half:  { label: "Half paper", sub: "40 marks · 90 min",   marks: 40, minutes: 90,  sec: { A: 8,  B: 3, C: 4, D: 1, E: 2 } },
    quick: { label: "Quick test", sub: "20 marks · 30 min",   marks: 20, minutes: 30,  sec: { A: 8,  B: 2, C: 1, D: 0, E: 1 } }
  };
  var SCI10_PATTERNS = {
    full:  { label: "Full paper", sub: "80 marks · 3 ghante", marks: 80, minutes: 180, sec: { A: 20, B: 6, C: 7, D: 3, E: 3 } },
    half:  { label: "Half paper", sub: "40 marks · 90 min",   marks: 40, minutes: 90,  sec: { A: 10, B: 2, C: 4, D: 1, E: 2 } },
    quick: { label: "Quick test", sub: "20 marks · 30 min",   marks: 20, minutes: 30,  sec: { A: 8,  B: 2, C: 1, D: 0, E: 1 } }
  };
  var HUM_PATTERNS = {
    full:  { label: "Full paper", sub: "80 marks · 3 ghante", marks: 80, minutes: 180, sec: { A: 20, B: 5, C: 6, D: 3, E: 4 } },
    half:  { label: "Half paper", sub: "40 marks · 90 min",   marks: 40, minutes: 90,  sec: { A: 10, B: 4, C: 4, D: 0, E: 2 } },
    quick: { label: "Quick test", sub: "20 marks · 30 min",   marks: 20, minutes: 30,  sec: { A: 8,  B: 2, C: 1, D: 0, E: 1 } }
  };
  function patsFor(subject) {
    if (subject === "sst10" || subject === "eng10" || subject === "hin10") return HUM_PATTERNS;
    if (subject === "sci10") return SCI10_PATTERNS;
    if (subject === "maths" || subject === "mat10") return MATH_PATTERNS;
    return PATTERNS;
  }

  var SEC_NAMES = { A: "Section A", B: "Section B", C: "Section C", D: "Section D", E: "Section E" };
  var SEC_NOTE = {
    A: "1 mark each · MCQ",
    B: "2 marks each",
    C: "3 marks each",
    D: "4 marks each · case based",
    E: "5 marks each"
  };
  var PAST = {
    c12: [
      { t: "CBSE Class 12 papers, 2023-2026", d: "Board ki official site. Saare subjects, direct PDF download. Ye page sirf 2023, 2024, 2025 aur 2026 ke papers rakhta hai.", u: "https://www.cbse.gov.in/cbsenew/question-paper.html" },
      { t: "CBSE 2020 papers archive (Class 12)", d: "Board ka purana archive page jo abhi bhi khulta hai. 2019, 2018 aur 2017 ke isi URL ke version dead hain - check kiya.", u: "https://www.cbse.gov.in/curric~1/qpms2020/qp12-2020.html" },
      { t: "Official sample papers + marking scheme, Class 12 (2026-27)", d: "CBSE Academics Unit. Saare subjects ke sample paper aur marking scheme, isi saal ke pattern par.", u: "https://cbseacademic.nic.in/SQP_CLASSXII_2026-27.html" },
      { t: "Official syllabus 2026-27", d: "Kis chapter se kitne marks ka sawaal aayega, ye syllabus me hi likha hota hai.", u: "https://cbseacademic.nic.in/curriculum_2027.html" },
      { t: "NCERT textbooks (Class 1-12)", d: "Asli notes yahin se aate hain. Chapter-wise PDF, official NCERT site.", u: "https://ncert.nic.in/textbook.php" }
    ],
    c10: [
      { t: "CBSE Class 10 papers, 2023-2026", d: "Board ki official site. Usi page par Class X ke papers bhi hain - saare subjects, direct PDF.", u: "https://www.cbse.gov.in/cbsenew/question-paper.html" },
      { t: "CBSE 2020 papers archive (Class 10)", d: "Class X board examination 2020 ke papers, official archive page.", u: "https://www.cbse.gov.in/curric~1/qpms2020/qp10-2020.html" },
      { t: "Official sample papers + marking scheme, Class 10 (2026-27)", d: "CBSE Academics Unit. Class X ke sample paper aur marking scheme, saare subjects.", u: "https://cbseacademic.nic.in/SQP_CLASSX_2026-27.html" },
      { t: "Official syllabus 2026-27", d: "Class 10 ka syllabus aur marks distribution, CBSE ki apni site se.", u: "https://cbseacademic.nic.in/curriculum_2027.html" },
      { t: "NCERT textbooks (Class 1-12)", d: "Class 10 ki kitaabein, chapter-wise PDF.", u: "https://ncert.nic.in/textbook.php" }
    ]
  };


  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function load() {
    try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { return {}; }
  }
  function save(db) {
    try { localStorage.setItem(LS, JSON.stringify(db)); } catch (e) {}
  }
  function store(key, val) {
    var db = load(); db[key] = val; save(db);
  }
  function read(key, dflt) {
    var db = load();
    return db[key] === undefined ? dflt : db[key];
  }

  /* ---------- deterministic shuffle ---------- */
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a += 0x6D2B79F5;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffled(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- custom test ---------- */
  var CUSTOM = { n: 15, mix: "mixed" };
  function customSec() {
    var n = CUSTOM.n, c = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    if (CUSTOM.mix === "mcq") c.A = n;
    else if (CUSTOM.mix === "short") { c.B = Math.ceil(n / 2); c.C = n - c.B; }
    else if (CUSTOM.mix === "long") c.E = n;
    else {
      c.A = Math.round(n * 0.4); c.B = Math.round(n * 0.2);
      c.C = Math.round(n * 0.25); c.E = n - c.A - c.B - c.C;
    }
    return c;
  }
  function customMarks(c) {
    return c.A + c.B * 2 + c.C * 3 + c.D * 4 + c.E * 5;
  }

  /* ---------- paper generation ---------- */
  function generatePaper(subject, patternKey, chapterList, seed) {
    var set = patsFor(subject);
    var pat = set[patternKey] || set.full;
    if (patternKey === "custom") {
      var cs = customSec();
      pat = { label: pat.label, marks: customMarks(cs), minutes: Math.max(10, Math.round(customMarks(cs) * 2.5)), sec: cs };
    }
    var rand = rng(seed || Date.now());
    var bank = QB.filter(function (q) { return q.s === subject; });
    var sel = {}; (chapterList || []).forEach(function (c) { sel[c] = 1; });
    var inSel = bank.filter(function (q) { return sel[q.ch]; });
    var outSel = bank.filter(function (q) { return !sel[q.ch]; });
    var used = [], borrowed = 0, sections = [];
    var keys = ["A", "B", "C", "D", "E"];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], want = pat.sec[k] || 0;
      if (!want) continue;
      var m = MARKS[k];
      var mine = shuffled(inSel.filter(function (q) { return q.m === m && used.indexOf(q) < 0; }), rand);
      if (mine.length < want) {
        var extra = shuffled(outSel.filter(function (q) { return q.m === m && used.indexOf(q) < 0; }), rand);
        var add = extra.slice(0, want - mine.length);
        borrowed += add.length;
        mine = mine.concat(add);
      }
      var chosen = mine.slice(0, want);
      chosen.forEach(function (q) { used.push(q); });
      sections.push({ key: k, marks: m, want: want, questions: chosen });
    }
    return {
      id: "p" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36),
      subject: subject, pattern: patternKey, created: Date.now(),
      chapters: chapterList || [], borrowed: borrowed, sections: sections,
      marks: pat.marks, minutes: pat.minutes
    };
  }

  /* ---------- paper rendering ---------- */
  function secCount(paper) {
    var n = 0;
    paper.sections.forEach(function (s) { n += s.questions.length; });
    return n;
  }
  function paperMarks(paper) {
    var m = 0;
    paper.sections.forEach(function (s) { m += s.questions.length * s.marks; });
    return m;
  }
  function renderPaper(paper, showAnswers) {
    var out = [];
    out.push('<div class="phead"><div class="t">' + esc(SUBJECTS[paper.subject]) + " · " + CLASSES[clsOf(paper.subject)].label + "</div>" +
      '<div class="m">Time: ' + Math.round(paper.minutes / 60 * 10) / 10 + " hours &nbsp;·&nbsp; Maximum Marks: " + paperMarks(paper) + "</div></div>");
    out.push('<ol class="inst">' +
      "<li>Saare questions compulsory hain. Question paper me 5 sections hain.</li>" +
      "<li>Section A me " + (paper.sections[0] ? paper.sections[0].questions.length : 0) + " questions hain, har ek 1 mark ka.</li>" +
      "<li>Internal choice wale questions me sirf ek hi attempt karo.</li>" +
      "<li>Calculators ki permission nahi hai. Diagrams zaroor banao jahan poocha gaya ho.</li>" +
      "</ol>");
    var qno = 0;
    paper.sections.forEach(function (s) {
      out.push('<div class="sec"><div class="sechead"><span>' + SEC_NAMES[s.key] + "</span><span class=\"mk\">" + SEC_NOTE[s.key] + "</span></div>");
      s.questions.forEach(function (q) {
        qno++;
        out.push('<div class="q"><div class="n">' + qno + '.</div><div class="body">' + esc(q.q));
        if (Object.prototype.toString.call(q.o) === "[object Array]" && q.o.length) {
          out.push('<ul class="opt">');
          var letters = ["a", "b", "c", "d"];
          q.o.forEach(function (op, i) { out.push("<li>(" + letters[i] + ") " + esc(op) + "</li>"); });
          out.push("</ul>");
        }
        out.push('<div class="tag">' + esc(q.ch) + "</div>");
        if (showAnswers) {
          var ans = typeof q.a === "number" && q.o ? "(" + ["a", "b", "c", "d"][q.a] + ") " + q.o[q.a] : q.a;
          out.push('<div class="ans">' + esc(ans) + "</div>");
        }
        out.push("</div><div class=\"mk\">" + s.marks + "m</div></div>");
      });
      out.push("</div>");
    });
    return out.join("");
  }
  function paperText(paper, withAnswers) {
    var t = [];
    t.push(SUBJECTS[paper.subject] + " - " + CLASSES[clsOf(paper.subject)].label);
    t.push("Time: " + Math.round(paper.minutes / 60 * 10) / 10 + " hours | Maximum Marks: " + paperMarks(paper));
    t.push("");
    var qno = 0;
    paper.sections.forEach(function (s) {
      t.push(SEC_NAMES[s.key] + " (" + SEC_NOTE[s.key] + ")");
      s.questions.forEach(function (q) {
        qno++;
        t.push(qno + ". " + q.q + " [" + s.marks + "m] (" + q.ch + ")");
        if (q.o) {
          var letters = ["a", "b", "c", "d"];
          q.o.forEach(function (op, i) { t.push("   (" + letters[i] + ") " + op); });
        }
        if (withAnswers) {
          var ans = typeof q.a === "number" && q.o ? "(" + ["a", "b", "c", "d"][q.a] + ") " + q.o[q.a] : q.a;
          t.push("   Ans: " + ans);
        }
      });
      t.push("");
    });
    return t.join("\n");
  }

  /* ---------- timer ---------- */
  var timer = { end: 0, left: 0, running: false, tick: null, minutes: 180 };
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function paintTimer() {
    var node = $("timer");
    if (!node) return;
    node.textContent = fmt(timer.left);
  }
  function stopTimer() {
    timer.running = false;
    if (timer.tick) { clearInterval(timer.tick); timer.tick = null; }
    var b = $("start"); if (b) b.textContent = "Start";
  }
  function startTimer() {
    if (timer.running) { stopTimer(); return; }
    if (timer.left <= 0) timer.left = timer.minutes * 60;
    timer.end = Date.now() + timer.left * 1000;
    timer.running = true;
    $("start").textContent = "Pause";
    timer.tick = setInterval(function () {
      timer.left = Math.round((timer.end - Date.now()) / 1000);
      paintTimer();
      if (timer.left <= 0) {
        stopTimer();
        timer.left = 0;
        paintTimer();
        var n = $("paper-note");
        if (n) n.textContent = "Time up. Paper khatam — answer key khol ke check kar lo.";
      }
    }, 500);
  }

  /* ---------- state ---------- */
  var state = {
    pClass: "c12",
    klass: read("klass", "c12"),
    subject: read("subject", "phy"),
    pattern: read("pattern", "full"),
    chapters: null,
    paper: null,
    showAnswers: false,
    pSubject: "phy",
    pCount: 5,
    pSet: null
  };

  function chaptersOf(subject) {
    var seen = {}, list = [];
    QB.forEach(function (q) {
      if (q.s !== subject) return;
      if (!seen[q.ch]) { seen[q.ch] = 1; list.push(q.ch); }
    });
    return list;
  }

  /* ---------- UI: papers ---------- */
  function paintClassChips(boxId, onPick) {
    var box = $(boxId);
    if (!box) return;
    box.innerHTML = "";
    Object.keys(CLASSES).forEach(function (k) {
      var b = el("button", "chip" + (state.klass === k ? " on" : ""), CLASSES[k].name);
      b.onclick = function () {
        if (state.klass === k) return;
        state.klass = k;
        store("klass", k);
        onPick();
      };
      box.appendChild(b);
    });
  }
  function paintSubjects() {
    var box = $("subject-chips");
    box.innerHTML = "";
    var list = subjectsFor(state.klass);
    if (list.indexOf(state.subject) < 0) state.subject = list[0];
    list.forEach(function (k) {
      var b = el("button", "chip" + (state.subject === k ? " on" : ""), SUBJECTS[k]);
      b.onclick = function () {
        state.subject = k;
        state.chapters = chaptersOf(k);
        store("subject", k);
        paintSubjects(); paintPatterns(); paintChapters(); paintHint();
      };
      box.appendChild(b);
    });
    paintClassChips("class-chips", function () {
      var l = subjectsFor(state.klass);
      state.subject = l[0];
      state.chapters = chaptersOf(state.subject);
      store("subject", state.subject);
      paintSubjects(); paintPatterns(); paintCustom(); paintChapters(); paintHint();
    });
  }
  function paintCustom() {
    var box = $("custom-box");
    if (box) box.hidden = state.pattern !== "custom";
    var nb = $("custom-n"), mb = $("custom-mix");
    if (!nb || !mb) return;
    nb.innerHTML = ""; mb.innerHTML = "";
    [10, 15, 20, 30].forEach(function (n) {
      var b = el("button", "chip" + (CUSTOM.n === n ? " on" : ""), n + " questions");
      b.onclick = function () { CUSTOM.n = n; paintCustom(); paintHint(); };
      nb.appendChild(b);
    });
    [["mixed", "Mixed"], ["mcq", "Sirf 1-mark"], ["short", "2 aur 3 mark"], ["long", "Sirf 5-mark"]].forEach(function (m) {
      var b = el("button", "chip" + (CUSTOM.mix === m[0] ? " on" : ""), m[1]);
      b.onclick = function () { CUSTOM.mix = m[0]; paintCustom(); paintHint(); };
      mb.appendChild(b);
    });
  }
  function paintPatterns() {
    var box = $("pattern-chips");
    box.innerHTML = "";
    Object.keys(PATTERNS).forEach(function (k) {
      var p = patsFor(state.subject)[k] || PATTERNS[k];
      var b = el("button", "chip" + (state.pattern === k ? " on" : ""));
      b.innerHTML = "<span>" + p.label + "</span><span style=\"color:var(--dim2);font-size:10.5px\">" + p.sub + "</span>";
      b.onclick = function () { state.pattern = k; store("pattern", k); paintPatterns(); paintCustom(); paintHint(); };
      box.appendChild(b);
    });
  }
  function paintChapters() {
    var box = $("chapters");
    box.innerHTML = "";
    var all = chaptersOf(state.subject);
    if (!state.chapters) state.chapters = all.slice();
    all.forEach(function (c) {
      var on = state.chapters.indexOf(c) >= 0;
      var lab = el("label", "ch" + (on ? " on" : ""));
      var cb = el("input");
      cb.type = "checkbox"; cb.checked = on;
      cb.onchange = function () {
        var i = state.chapters.indexOf(c);
        if (cb.checked && i < 0) state.chapters.push(c);
        if (!cb.checked && i >= 0) state.chapters.splice(i, 1);
        lab.className = "ch" + (cb.checked ? " on" : "");
        paintHint();
      };
      lab.appendChild(cb);
      lab.appendChild(el("span", null, c));
      box.appendChild(lab);
    });
  }
  function paintHint() {
    var n = 0;
    state.chapters.forEach(function (c) {
      QB.forEach(function (q) { if (q.s === state.subject && q.ch === c) n++; });
    });
    var p = patsFor(state.subject)[state.pattern] || PATTERNS[state.pattern];
    var need = 0;
    if (state.pattern === "custom") need = CUSTOM.n;
    else Object.keys(p.sec).forEach(function (k) { need += p.sec[k]; });
    var msg = n + " questions in " + state.chapters.length + " chapters · paper me " + need + " questions aayenge.";
    if (n < need) msg += " Kam questions hain, to kuch questions doosre chapters se le liye jayenge (paper me bata diya jayega).";
    $("setup-hint").textContent = msg;
  }

  function showPaper(paper) {
    state.paper = paper;
    state.showAnswers = false;
    timer.minutes = paper.minutes;
    timer.left = paper.minutes * 60;
    stopTimer(); paintTimer();
    $("paper-card").hidden = false;
    $("paper-meta").textContent = SUBJECTS[paper.subject] + " · " + PATTERNS[paper.pattern].label + " · " + secCount(paper) + " Q";
    $("paper").innerHTML = renderPaper(paper, false);
    var note = "";
    if (paper.borrowed) note = paper.borrowed + " questions chune hue chapters me nahi the, isliye " + SUBJECTS[paper.subject] + " ke doosre chapters se liye gaye.";
    $("paper-note").textContent = note;
    $("key").textContent = "Answer key";
    paintHistory();
    $("paper-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function paintHistory() {
    var list = read("history", []);
    var card = $("history-card"), box = $("history");
    if (!list.length) { card.hidden = true; return; }
    card.hidden = false;
    box.innerHTML = "";
    list.slice(0, 8).forEach(function (h) {
      var row = el("div", "hitem");
      var d = new Date(h.created);
      var txt = el("div", null, SUBJECTS[h.subject] + " · " + PATTERNS[h.pattern].label + " · " + h.count + " questions");
      txt.appendChild(el("div", "kicker", d.toLocaleDateString() + " " + d.toLocaleTimeString().slice(0, 5)));
      var b = el("button", "hb", "Kholo");
      b.onclick = function () {
        var full = (read("papers", {}) || {})[h.id];
        if (full) showPaper(full);
      };
      row.appendChild(txt); row.appendChild(b);
      box.appendChild(row);
    });
  }
  function rememberPaper(paper) {
    var papers = read("papers", {});
    papers[paper.id] = paper;
    var ids = Object.keys(papers);
    if (ids.length > 12) {
      ids.sort(function (a, b) { return (papers[a].created || 0) - (papers[b].created || 0); });
      while (ids.length > 12) { delete papers[ids.shift()]; }
    }
    store("papers", papers);
    var hist = read("history", []);
    hist.unshift({ id: paper.id, subject: paper.subject, pattern: paper.pattern, created: paper.created, count: secCount(paper) });
    store("history", hist.slice(0, 12));
  }

  /* ---------- practice sets ---------- */
  function paintPractice() {
    var box = $("p-subject-chips");
    box.innerHTML = "";
    var plist = subjectsFor(state.klass);
    if (plist.indexOf(state.pSubject) < 0) state.pSubject = plist[0];
    plist.forEach(function (k) {
      var b = el("button", "chip" + (state.pSubject === k ? " on" : ""), SUBJECTS[k]);
      b.onclick = function () { state.pSubject = k; paintPractice(); };
      box.appendChild(b);
    });
    paintClassChips("p-class-chips", function () {
      state.pSubject = subjectsFor(state.klass)[0];
      paintPractice(); paintNotes();
    });
    var sel = $("p-chapter");
    var prev = sel.value;
    sel.innerHTML = "";
    chaptersOf(state.pSubject).forEach(function (c) {
      var o = el("option", null, c); o.value = c; sel.appendChild(o);
    });
    if (prev && chaptersOf(state.pSubject).indexOf(prev) >= 0) sel.value = prev;
    var cb = $("p-count-chips");
    Array.prototype.forEach.call(cb.children, function (b) {
      b.className = "chip" + (+b.getAttribute("data-n") === state.pCount ? " on" : "");
      b.onclick = function () {
        state.pCount = +b.getAttribute("data-n");
        paintPractice();
      };
    });
  }
  function makePractice() {
    var ch = $("p-chapter").value;
    var pool = shuffled(QB.filter(function (q) { return q.s === state.pSubject && q.ch === ch; }), rng(Date.now()));
    var picked = pool.slice(0, state.pCount);
    state.pSet = { subject: state.pSubject, chapter: ch, questions: picked, answers: false };
    var box = $("p-list");
    box.innerHTML = "";
    $("p-title").textContent = SUBJECTS[state.pSubject].toUpperCase() + " · " + ch.toUpperCase();
    if (!picked.length) { box.innerHTML = '<div class="hint">Is chapter me abhi questions nahi hain. Request area me likh do.</div>'; $("p-card").hidden = false; return; }
    picked.forEach(function (q, i) {
      var row = el("div", "q");
      var n = el("div", "n", (i + 1) + ".");
      var body = el("div", "body");
      body.appendChild(el("div", null, q.q));
      if (Object.prototype.toString.call(q.o) === "[object Array]" && q.o.length) {
        var ul = el("ul", "opt");
        var letters = ["a", "b", "c", "d"];
        q.o.forEach(function (op, j) { ul.appendChild(el("li", null, "(" + letters[j] + ") " + op)); });
        body.appendChild(ul);
      }
      var ans = el("div", "ans");
      ans.style.display = "none";
      ans.textContent = (typeof q.a === "number" && q.o) ? "(" + ["a", "b", "c", "d"][q.a] + ") " + q.o[q.a] : q.a;
      body.appendChild(ans);
      row.appendChild(n); row.appendChild(body);
      row.appendChild(el("div", "mk", q.m + "m"));
      box.appendChild(row);
    });
    $("p-answers").textContent = "Answers";
    $("p-card").hidden = false;
    $("p-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- past papers ---------- */
  function paintPast() {
    var chips = $("past-class"), box = $("past-list");
    if (!box) return;
    if (chips) {
      chips.innerHTML = "";
      [["c10", "Class 10"], ["c12", "Class 12"]].forEach(function (c) {
        var b = el("button", "chip" + ((state.pClass || "c12") === c[0] ? " on" : ""), c[1]);
        b.onclick = function () { state.pClass = c[0]; paintPast(); };
        chips.appendChild(b);
      });
    }
    var list = PAST[state.pClass || "c12"] || PAST.c12;
    box.innerHTML = "";
    list.forEach(function (p) {
      var a = el("a", "link");
      a.href = p.u; a.target = "_blank"; a.rel = "noopener";
      a.appendChild(el("div", "lt", p.t));
      a.appendChild(el("div", "ld", p.d));
      a.appendChild(el("div", "lu", p.u));
      box.appendChild(a);
    });
    var note = $("past-note");
    if (note) {
      note.textContent = (state.pClass === "c10")
        ? "Class 10 ke generated papers: Science, Maths, Social Science, English aur Hindi. Upar CBSE ke official papers bhi wahin hain."
        : "Class 12 ke generated papers: Physics, Chemistry, Maths aur Biology. Class 10 ke liye Papers tab me Class 10 switch karo.";
    }
  }

  /* ---------- note files (IndexedDB) ---------- */
  var FDB = null;
  function openFiles() {
    return new Promise(function (res, rej) {
      if (FDB) return res(FDB);
      if (!window.indexedDB) return rej(new Error("no indexedDB"));
      var r = window.indexedDB.open("qpg-files", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("files"); };
      r.onsuccess = function () { FDB = r.result; res(FDB); };
      r.onerror = function () { rej(r.error || new Error("open failed")); };
    });
  }
  function filePut(id, file) {
    return openFiles().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction("files", "readwrite");
        tx.objectStore("files").put(file, id);
        tx.oncomplete = function () { res(id); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function fileGet(id) {
    return openFiles().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction("files", "readonly");
        var q = tx.objectStore("files").get(id);
        q.onsuccess = function () { res(q.result); };
        q.onerror = function () { rej(q.error); };
      });
    });
  }
  function fileDel(id) {
    return openFiles().then(function (db) {
      return new Promise(function (res) {
        var tx = db.transaction("files", "readwrite");
        tx.objectStore("files").delete(id);
        tx.oncomplete = function () { res(true); };
        tx.onerror = function () { res(false); };
      });
    });
  }
  function sizeText(n) {
    if (n > 1048576) return (Math.round(n / 104857.6) / 10) + " MB";
    return Math.max(1, Math.round(n / 1024)) + " KB";
  }

  /* ---------- notes ---------- */
  function paintNotes() {
    var subj = state.nSubject || "phy";
    state.nSubject = subj;
    var chips = $("n-subject-chips");
    chips.innerHTML = "";
    var nlist = subjectsFor(state.klass);
    if (nlist.indexOf(subj) < 0) { subj = nlist[0]; state.nSubject = subj; }
    nlist.forEach(function (k) {
      var b = el("button", "chip" + (subj === k ? " on" : ""), SUBJECTS[k]);
      b.onclick = function () { state.nSubject = k; paintNotes(); };
      chips.appendChild(b);
    });
    paintClassChips("n-class-chips", function () {
      state.nSubject = subjectsFor(state.klass)[0];
      paintNotes(); paintPractice();
    });
    var notes = read("notes", {});
    var box = $("notes-list");
    box.innerHTML = "";
    chaptersOf(subj).forEach(function (c) {
      var key = subj + "|" + c;
      var row = el("div", "nrow");
      var head = el("div", "nh");
      head.appendChild(el("div", "nt", c));
      var a = el("a", "nl", "NCERT");
      a.href = "https://ncert.nic.in/textbook.php";
      a.target = "_blank"; a.rel = "noopener";
      head.appendChild(a);
      row.appendChild(head);
      var ta = el("textarea", "area");
      ta.rows = 2;
      ta.placeholder = "Apna note likho...";
      ta.value = notes[key] || "";
      var t = null;
      ta.oninput = function () {
        if (t) clearTimeout(t);
        t = setTimeout(function () {
          var all = read("notes", {});
          if (ta.value.trim()) all[key] = ta.value; else delete all[key];
          store("notes", all);
        }, 500);
      };
      row.appendChild(ta);

      var atts = read("files", {})[key] || [];
      var attBox = el("div", "attbox");
      function paintAtts() {
        attBox.innerHTML = "";
        atts.forEach(function (f, idx) {
          var line = el("div", "attline");
          var nm = el("div", "attname");
          nm.appendChild(el("span", null, f.name));
          nm.appendChild(el("span", "attsize", sizeText(f.size)));
          line.appendChild(nm);
          var open = el("button", "mini", "Kholo");
          open.onclick = function () {
            fileGet(f.id).then(function (blob) {
              if (!blob) { open.textContent = "Nahi mila"; return; }
              var url = URL.createObjectURL(blob);
              var a = document.createElement("a");
              a.href = url; a.target = "_blank"; a.rel = "noopener"; a.download = f.name;
              document.body.appendChild(a); a.click(); a.remove();
              setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
            }, function () { open.textContent = "Nahi khula"; });
          };
          var rm = el("button", "mini", "Hatao");
          rm.onclick = function () {
            fileDel(f.id);
            atts.splice(idx, 1);
            var all = read("files", {});
            if (atts.length) all[key] = atts; else delete all[key];
            store("files", all);
            paintAtts();
          };
          line.appendChild(open); line.appendChild(rm);
          attBox.appendChild(line);
        });
        if (!atts.length) attBox.appendChild(el("div", "attempty", "Type karo, file jodo, ya dono."));
      }
      paintAtts();
      row.appendChild(attBox);

      var addWrap = el("div", "attadd");
      var pick = el("input");
      pick.type = "file";
      pick.accept = "image/*,application/pdf,.doc,.docx,.txt,.ppt,.pptx";
      pick.style.display = "none";
      var addBtn = el("button", "mini", "+ File jodo");
      addBtn.onclick = function () { pick.click(); };
      pick.onchange = function () {
        var f = pick.files && pick.files[0];
        if (!f) return;
        var id = subj + "-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e4).toString(36);
        filePut(id, f).then(function () {
          atts.push({ id: id, name: f.name, type: f.type || "", size: f.size || 0 });
          var all = read("files", {});
          all[key] = atts;
          store("files", all);
          paintAtts();
        }, function () {
          attBox.appendChild(el("div", "attempty", "File save nahi hui. Chhoti file try karo."));
        });
        pick.value = "";
      };
      addWrap.appendChild(addBtn); addWrap.appendChild(pick);
      row.appendChild(addWrap);
      box.appendChild(row);
    });
  }

  /* ---------- requests ---------- */
  function issueUrl(text, name) {
    var title = "Request: " + text.slice(0, 70);
    var body = text + (name ? "\n\nFrom: " + name : "") + "\n\n(App se bheja gaya)";
    return "https://github.com/" + REPO + "/issues/new?title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
  }
  function paintRequests() {
    var list = read("requests", []);
    var card = $("req-card"), box = $("req-list");
    if (!list.length) { card.hidden = true; return; }
    card.hidden = false;
    box.innerHTML = "";
    list.forEach(function (r) {
      var d = el("div", "req");
      d.appendChild(el("div", null, r.text));
      d.appendChild(el("div", "rm", new Date(r.created).toLocaleString()));
      var a = el("a", "nl", "GitHub par kholo");
      a.href = issueUrl(r.text, r.name);
      a.target = "_blank"; a.rel = "noopener";
      a.style.display = "inline-block"; a.style.marginTop = "6px";
      d.appendChild(a);
      box.appendChild(d);
    });
  }
  function sendRequest() {
    var t = $("req-text").value.trim();
    var name = $("req-name").value.trim();
    if (!t) { $("req-hint").textContent = "Pehle likho ki chahiye kya."; return; }
    var list = read("requests", []);
    list.unshift({ text: t, name: name, created: Date.now() });
    store("requests", list.slice(0, 30));
    $("req-text").value = "";
    $("req-hint").textContent = "Request save ho gayi. GitHub khul raha hai — wahan Send kar dena, tab hi wo padhi jayegi.";
    paintRequests();
    window.open(issueUrl(t, name), "_blank");
  }

  /* ---------- update check ---------- */
  function cmpVer(a, b) {
    var x = String(a).replace(/^v/, "").split(".").map(Number);
    var y = String(b).replace(/^v/, "").split(".").map(Number);
    for (var i = 0; i < 3; i++) {
      var p = x[i] || 0, q = y[i] || 0;
      if (p > q) return 1;
      if (p < q) return -1;
    }
    return 0;
  }
  function paintDownloads(n) {
    var pill = $("dl-pill");
    if (!pill) return;
    pill.textContent = n + " downloads";
    pill.hidden = false;
  }
  function checkDownloads() {
    if (!window.fetch) return;
    var cached = read("dl", null);
    if (cached && cached.at && Date.now() - cached.at < 3600000) { paintDownloads(cached.n); return; }
    fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=100", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.json(); })
      .then(function (list) {
        if (!list || !list.length) return;
        var n = 0;
        list.forEach(function (rel) {
          (rel.assets || []).forEach(function (a) { if (/\.apk$/i.test(a.name)) n += (a.download_count || 0); });
        });
        store("dl", { n: n, at: Date.now() });
        paintDownloads(n);
      })
      .catch(function () {});
  }
  function checkUpdate() {
    if (!window.fetch) return;
    var dismissed = read("dismissedVersion", "");
    fetch("https://api.github.com/repos/" + REPO + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.json(); })
      .then(function (rel) {
        var tag = (rel && rel.tag_name) || "";
        if (!tag) return;
        if (cmpVer(tag, APP_VERSION) <= 0) return;
        if (dismissed === tag) return;
        var apk = null;
        (rel.assets || []).forEach(function (a) { if (/\.apk$/i.test(a.name)) apk = a.browser_download_url; });
        if (!apk) return;
        var bar = el("div", "card");
        bar.style.borderColor = "rgba(74,222,128,.45)";
        var row = el("div", "row");
        var txt = el("div");
        txt.appendChild(el("div", "kicker", "NAYA VERSION"));
        txt.appendChild(el("div", null, "v" + tag.replace(/^v/, "") + " aa gaya hai"));
        var btns = el("div", "row");
        var go = el("a", "btn sm", "Download");
        go.href = apk; go.target = "_blank"; go.rel = "noopener"; go.style.textDecoration = "none";
        var x = el("button", "btn sm ghost", "Baad me");
        x.onclick = function () { store("dismissedVersion", tag); bar.remove(); };
        btns.appendChild(go); btns.appendChild(x);
        row.appendChild(txt); row.appendChild(btns);
        bar.appendChild(row);
        var wrap = document.querySelector(".wrap");
        wrap.insertBefore(bar, wrap.children[1] || null);
      })
      .catch(function () {});
  }

  /* ---------- wiring ---------- */
  function init() {
    $("qcount").textContent = QB.length + " Q";
    if (subjectsFor(state.klass).indexOf(state.subject) < 0) state.subject = subjectsFor(state.klass)[0];
    if (subjectsFor(state.klass).indexOf(state.pSubject) < 0) state.pSubject = subjectsFor(state.klass)[0];
    paintSubjects(); paintPatterns(); paintCustom(); paintChapters(); paintHint();
    paintPractice(); paintPast(); paintNotes(); paintRequests(); paintHistory();

    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (t) {
      t.onclick = function () {
        Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (x) { x.classList.remove("on"); });
        Array.prototype.forEach.call(document.querySelectorAll(".view"), function (v) { v.classList.remove("on"); });
        t.classList.add("on");
        $("view-" + t.getAttribute("data-view")).classList.add("on");
      };
    });

    $("ch-all").onclick = function () { state.chapters = chaptersOf(state.subject); paintChapters(); paintHint(); };
    $("ch-none").onclick = function () { state.chapters = []; paintChapters(); paintHint(); };

    $("generate").onclick = function () {
      if (!state.chapters.length) { $("setup-hint").textContent = "Kam se kam ek chapter chuno."; return; }
      var p = generatePaper(state.subject, state.pattern, state.chapters, Date.now());
      rememberPaper(p);
      showPaper(p);
    };
    $("start").onclick = startTimer;
    $("key").onclick = function () {
      if (!state.paper) return;
      state.showAnswers = !state.showAnswers;
      $("paper").innerHTML = renderPaper(state.paper, state.showAnswers);
      $("key").textContent = state.showAnswers ? "Key band karo" : "Answer key";
    };
    $("print").onclick = function () { window.print(); };
    $("regen").onclick = function () {
      var p = generatePaper(state.subject, state.pattern, state.chapters, Date.now());
      rememberPaper(p);
      showPaper(p);
    };
    $("copy").onclick = function () {
      if (!state.paper) return;
      var txt = paperText(state.paper, state.showAnswers);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          $("paper-note").textContent = "Paper copy ho gaya. Kisi bhi app me paste kar do.";
        }, function () { $("paper-note").textContent = "Copy nahi hua. Print se PDF bana lo."; });
      } else {
        $("paper-note").textContent = "Is phone par copy nahi hota. Print se PDF bana lo.";
      }
    };

    $("p-make").onclick = makePractice;
    $("p-again").onclick = makePractice;
    $("p-answers").onclick = function () {
      var on = $("p-answers").textContent === "Answers";
      Array.prototype.forEach.call($("p-list").querySelectorAll(".ans"), function (a) {
        a.style.display = on ? "block" : "none";
      });
      $("p-answers").textContent = on ? "Answers band" : "Answers";
    };
    $("req-send").onclick = sendRequest;

    paintTimer();
    checkUpdate();
    checkDownloads();
  }

  if (typeof document !== "undefined" && document.getElementById("generate")) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { generatePaper: generatePaper, PATTERNS: PATTERNS, paperMarks: paperMarks, secCount: secCount };
  }
})();
