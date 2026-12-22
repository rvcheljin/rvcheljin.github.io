/* 版面和互動。要改文字請改 content.js，不用改這裡。 */
(function () {
  var S = window.SITE;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var titles = { zh: document.title, en: document.body.dataset.titleEn };

  function stored() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  var asked = new URLSearchParams(location.search).get("lang");
  var lang = (asked || stored()) === "en" ? "en" : "zh";

  function t(x) { return typeof x === "string" ? x : x[lang]; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function tx(x) { return esc(t(x)); }
  /* 內文：帳號名稱和這幾個詞不拆開兩行 */
  function px(x) { return tx(x).replace(/Rachel日記|拍攝到剪接|AI 影像合作/g, '<span class="nw">$&</span>'); }

  /* 中文只在逗號或破折號後換行，不會拆開一個詞 */
  function phrases(l) {
    return lang === "zh" ? l.match(/[^，—]+(，|——)?/g).map(function (p) { return "<b>" + esc(p) + "</b>"; }).join("") : esc(l);
  }

  function arrow(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.6v14.8c0 .8.9 1.3 1.6.8l11-7.4c.6-.4.6-1.2 0-1.6l-11-7.4c-.7-.5-1.6 0-1.6.8z"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    left: arrow("M15 5l-7 7 7 7"),
    right: arrow("M9 5l7 7-7 7"),
    close: arrow("M6 6l12 12M18 6L6 18"),
    zoom: arrow("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5")
  };

  function make(kind) {
    if (kind === "todo") return '<span class="make">' + tx(S.makes.todo) + "</span>";
    return '<span class="make"><span class="chip chip-' + kind + '" aria-hidden="true">' + (kind !== "ai" ? '<i class="gel gel-pink"></i>' : "") + (kind !== "human" ? '<i class="gel gel-blue"></i>' : "") + "</span>" + tx(S.makes[kind]) + "</span>";
  }

  /* 粗線體：字已轉成外框圖形（words.js），純裝飾 */
  function lineWord(word, cls) {
    var w = window.WORDS[word];
    return w ? '<svg class="line-word ' + cls + '" viewBox="' + w.box.join(" ") + '" aria-hidden="true" focusable="false"><path d="' + w.d + '"/></svg>' : "";
  }

  /* ---------- 首頁 ---------- */
  function folder() {
    var f = S.folder, mid = (f.cards.length - 1) / 2;
    var cards = f.cards.map(function (c, i) {
      return '<li style="--i:' + (i - mid) + ";--n:" + i + ";--c:" + (i % 3 - 1) + ";--r:" + (i < 3 ? 1 : 0) + '"><a class="card" href="#' + c.go + '"><img src="' + c.image + '" alt="" width="800" height="800"><span class="card-title">' + tx(c.title) + (c.sub ? " <span>" + tx(c.sub) + "</span>" : "") + "</span></a></li>";
    }).join("");
    return '<div class="folder" id="folder"><i class="folder-hit"></i>' +
      '<i class="folder-shadow"></i><svg class="folder-back" viewBox="0 0 300 236" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#5CBDE9"/><stop offset="1" stop-color="#2FA5DD"/></linearGradient></defs>' +
      '<path fill="url(#sky)" d="M0 26Q0 0 26 0H92Q112 0 120 17L128 34Q135 48 152 48H274Q300 48 300 74V210Q300 236 274 236H26Q0 236 0 210Z"/></svg>' +
      '<ul class="cards" id="cards">' + cards + "</ul>" +
      '<button class="folder-front" type="button" aria-controls="cards"><span>' + lineWord(S.name, "line-name") + "<small>" + tx(f.count) + '</small></span><span class="folder-go">' + ICON.up + "</span></button></div>";
  }

  function header() {
    return '<a class="skip" href="#main">' + tx(S.ui.skip) + "</a>" +
      '<header class="top" id="top"><a class="top-name" href="#top">' + esc(S.navName) + '</a><nav class="top-nav">' +
      '<a href="#' + S.panels[0].id + '">' + tx(S.nav.work) + '</a><a href="#profile">' + tx(S.nav.about) + '</a><a href="#contact">' + tx(S.nav.contact) + "</a>" +
      '<button type="button" data-lang lang="' + (lang === "zh" ? "en" : "zh-HK") + '" aria-label="' + (lang === "zh" ? "Switch to English" : "切換到中文") + '">' + (lang === "zh" ? "EN" : "中文") + "</button>" +
      "</nav></header>";
  }

  function hero() {
    var h = S.hero;
    return '<section class="hero"><div class="hero-text"><div><h1>' +
      t(h.title).map(function (l) { return "<span>" + phrases(l) + "</span>"; }).join(" ") + '</h1><p class="hero-sub">' + phrases(t(h.sub)) + "</p></div>" +
      '<div class="hero-side"><p>' + phrases(t(h.now)) + '</p><div class="buttons"><a class="btn" href="#' + S.panels[0].id + '">' + tx(h.seeWork) + "</a>" +
      '<a class="btn btn-line" href="' + S.cvFile + '" download>' + tx(h.cv) + "</a></div></div></div>" +
      '<div class="desk"><img class="glass-word" src="images/glass-portfolio.webp" alt="" width="2261" height="883">' + folder() + "</div></section>";
  }

  /* ---------- 版面 ---------- */
  function panelTitle(p, n) {
    var name = lang === "en" && p.titleEn ? p.titleEn : p.title;
    return '<div class="panel-title"><p>' + (S.numbers ? "<i>(" + (n < 10 ? "0" : "") + n + ")</i>" : "") + "<span>" + tx(p.kind) + "</span></p><h2" + (/[\u4e00-\u9fff]/.test(name) ? ' class="has-zh"' : "") + ">" + esc(name) + "</h2></div>";
  }

  function points(list, cls) {
    return '<dl class="points ' + (cls || "") + '">' + list.map(function (p) { return "<div><dt>" + tx(p.label) + "</dt><dd>" + px(p.text) + "</dd></div>"; }).join("") + "</dl>";
  }

  function stats(list) {
    return '<p class="stats">' + list.map(function (s) { return "<span><strong>" + tx(s.n) + "</strong> " + tx(s.label) + "</span>"; }).join(" ") + "</p>";
  }

  function frame(f) {
    var name = f.id ? t(S.ui.play) + " " + t(f.title) + ", " + f.length : t(S.ui.enlarge) + " " + t(f.title);
    return '<div class="frame' + (f.id && f.image ? " has-cover" : "") + '"' + (f.id ? ' data-film="' + f.id + '"' : "") + '><img src="' + (f.image || "images/" + f.id + ".webp") + '" alt="" loading="lazy" draggable="false" width="' + (f.w || 720) + '" height="' + (f.h || 1280) + '">' +
      '<button class="hit" type="button" aria-label="' + esc(name) + '">' + (f.id ? '<span class="cap">' + ICON.play + tx(f.title) + '</span><span class="badge">' + ICON.play + tx(S.ui.play) + " " + f.length + "</span>" : "") + "</button></div>";
  }

  function label(f) {
    return '<div class="label"><h3>' + tx(f.title) + "</h3>" +
      (f.make || f.role ? "<p>" + (f.make ? make(f.make) : "") + (f.role ? "<span>" + tx(f.role) + "</span>" : "") + "</p>" : "") +
      (f.id ? "" : '<button class="more" type="button" data-zoom>' + ICON.zoom + tx(S.ui.enlarge) + "</button>") +
      (f.note ? '<p class="fine">' + tx(f.note) + "</p>" : "") +
      (f.link ? '<a class="more" href="' + f.link + '" target="_blank" rel="noopener">' + tx(S.ui.full) + "</a>" : f.linkNote ? '<p class="fine">' + tx(f.linkNote) + "</p>" : "") + "</div>";
  }

  function panel(p, n) {
    var items = p.films || p.images, ratio = p.ratio || 0.5625, stage;
    if (p.wide) {
      stage = '<ul class="duo">' + items.map(function (f) { return "<li>" + frame({ id: f.id, title: f.title, length: f.length, w: 1280, h: 720 }) + label(f) + "</li>"; }).join("") + "</ul>" +
        '<div class="foot"><p class="tags">' + tx(p.tags) + "</p></div>";
    } else {
      stage = '<div class="flow" data-flow="' + p.id + '" role="group" aria-label="' + tx(p.kind) + '"><ul>' + items.map(function (f) {
        var own = p.images ? f.w / f.h : ratio;
        return "<li" + (Math.abs(own - ratio) > 0.02 ? ' class="short"' : "") + ' style="--own:' + own + '">' + frame(f) + label(f) + "</li>";
      }).join("") + "</ul></div>" +
        '<div class="foot"><div class="flow-nav"><button type="button" data-move="-1" aria-label="' + tx(S.ui.prev) + '">' + ICON.left + '</button><output aria-live="polite"></output><button type="button" data-move="1" aria-label="' + tx(S.ui.next) + '">' + ICON.right + '</button></div><p class="tags">' + tx(p.tags) + "</p></div>";
    }
    return '<section class="panel' + (p.wide ? " panel-wide" : "") + '" id="' + p.id + '" style="--ar:' + ratio + '"><div class="stage">' + panelTitle(p, n) + stage + "</div>" +
      (p.points ? points(p.points) : "") +
      (p.process ? '<h3 class="sub-title">' + tx(S.ui.process) + '</h3><ol class="process">' + p.process.map(function (s) { return "<li><h4>" + tx(s.step) + "</h4><b>" + esc(s.tool) + "</b><p>" + tx(s.text) + "</p></li>"; }).join("") + "</ol>" : "") +
      (p.numbers ? '<div class="story numbers"><h3 class="sub-title">' + tx(p.numbers.title) + "</h3>" + stats(p.numbers.stats) + "</div>" : "") +
      (p.note ? '<p class="panel-note">' + tx(p.note) + "</p>" : "") + "</section>";
  }

  function profile() {
    var p = S.profile;
    return '<section class="panel panel-plain" id="profile"><div class="about"><dl class="facts">' +
      p.lists.map(function (l) {
        return "<div><dt>" + tx(l.label) + "</dt><dd><ul>" + l.rows.map(function (r) { return "<li><span>" + tx(r) + "</span><small>" + tx(r.when) + "</small></li>"; }).join("") + "</ul></dd></div>";
      }).join("") +
      "<div><dt>" + tx(p.toolsLabel) + '</dt><dd><ul class="tools">' + p.tools.map(function (g) {
        return "<li><small>" + tx(g.use) + "</small><span>" + g.names.map(function (n) { return "<b>" + esc(n) + "</b>"; }).join(" ") + "</span></li>";
      }).join("") + "</ul></dd></div></dl>" +
      '<div class="about-text"><img src="' + p.photo + '" alt="Rachel Jin" width="640" height="640" loading="lazy"><p class="pills">' + p.pills.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join(" ") + '</p><p class="lead">' + px(p.lead) + "</p>" +
      p.text.map(function (x) { return "<p>" + px(x) + "</p>"; }).join("") + '</div></div><div class="stage-foot">' + panelTitle(p, 1) + '<p class="tags">' + tx(p.tags) + "</p></div></section>";
  }

  function contact(n) {
    var c = S.contact;
    return '<section class="panel panel-plain panel-sky" id="contact"><div class="contact"><div><p class="lead">' + px(c.lead) + '</p><a class="mail" href="mailto:' + S.email + '">' + S.email + '</a><p class="contact-links"><a class="btn" href="' + S.cvFile + '" download>' + tx(S.hero.cv) + '</a><a class="btn btn-line" href="' + S.xiaohongshu + '" target="_blank" rel="noopener">' + tx(c.xhs) + "</a></p></div>" + lineWord(t(c.word), "line-contact") +
      '</div><div class="stage-foot">' + panelTitle(c, n) + '<p class="tags"><a href="#top">' + tx(c.top) + "</a></p></div></section>";
  }

  /* 首頁資料夾：滑鼠移入、按一下或用鍵盤都可以打開 */
  var opened = false;
  function startFolder() {
    var box = document.getElementById("folder");
    var cards = document.getElementById("cards"), btn = box.querySelector(".folder-front");
    var pinned = false, timer;
    function set(on) {
      clearTimeout(timer);
      box.classList.toggle("is-open", on);
      cards.inert = !on;
      btn.setAttribute("aria-expanded", String(on));
      btn.setAttribute("aria-label", S.name + ", " + t(S.folder.count) + ", " + t(on ? S.folder.close : S.folder.open));
      if (!on) pinned = false;
    }
    box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") set(true); });
    box.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "mouse" && !pinned) { clearTimeout(timer); timer = setTimeout(function () { set(false); }, 260); }
    });
    btn.addEventListener("click", function () {
      if (pinned) set(false); else { set(true); pinned = true; }
    });
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); btn.focus(); } });
    set(false);
    /* 觸控螢幕沒有滑鼠移入，所以看到資料夾時自動打開一次 */
    if (window.matchMedia("(hover: none)").matches) {
      if (opened) { set(true); pinned = true; return; }
      new IntersectionObserver(function (e, o) {
        if (!e[0].isIntersecting) return;
        o.disconnect();
        setTimeout(function () { opened = true; if (!pinned) { set(true); pinned = true; } }, calm ? 0 : 1300);
      }, { threshold: 0.5 }).observe(box);
    }
  }

  /* ---------- 影片：在卡片上原地播放，有聲音，同一時間只播一條 ---------- */
  function load(box) {
    var v = box.querySelector("video");
    if (v) return v;
    v = document.createElement("video");
    v.hidden = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.src = "media/" + box.dataset.film + ".mp4";
    v.addEventListener("error", function () {
      if (v.hidden) return;
      stop(box);
      if (box.querySelector(".frame-error")) return;
      var p = document.createElement("p");
      p.className = "frame-error";
      p.innerHTML = '<a href="' + v.src + '">' + tx(S.ui.videoError) + "</a>";
      box.appendChild(p);
    });
    v.addEventListener("ended", function () { if (!document.fullscreenElement) stop(box); });
    box.insertBefore(v, box.querySelector(".hit"));
    return v;
  }
  function stop(box) {
    var v = box.querySelector("video"), btn = box.querySelector(".hit");
    if (!v || v.hidden) return;
    var had = document.activeElement === v;
    v.pause();
    try { v.currentTime = 0; } catch (e) {}
    v.hidden = true;
    btn.hidden = false;
    if (had) btn.focus({ preventScroll: true });
  }
  function play(box) {
    document.querySelectorAll("[data-film]").forEach(function (o) { if (o !== box) stop(o); });
    var v = load(box), btn = box.querySelector(".hit");
    v.hidden = false;
    v.controls = true;
    v.setAttribute("aria-label", btn.getAttribute("aria-label"));
    btn.hidden = true;
    v.focus({ preventScroll: true });
    v.play().catch(function () {});
  }

  /* 左右滑動 */
  function swipe(el, move) {
    var x, y, id = null, swiped = false, rest = 0;
    el.addEventListener("pointerdown", function (e) {
      swiped = false;
      if (e.target.tagName !== "VIDEO") { x = e.clientX; y = e.clientY; id = e.pointerId; }
    });
    window.addEventListener("pointerup", function (e) {
      if (e.pointerId !== id || !el.isConnected) return;
      id = null;
      var dx = e.clientX - x;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - y)) { swiped = true; move(dx < 0 ? 1 : -1); }
    });
    el.addEventListener("click", function (e) { if (swiped) { e.stopPropagation(); e.preventDefault(); swiped = false; } }, true);
    el.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 8) return;
      e.preventDefault();
      if (e.timeStamp - rest > 420) { rest = e.timeStamp; move(e.deltaX > 0 ? 1 : -1); }
    }, { passive: false });
  }

  /* ---------- 卡片橫排：中間最大，兩邊漸細 ---------- */
  function startFlow(flow, viewer) {
    var data = S.panels.filter(function (p) { return p.id === flow.dataset.flow; })[0];
    var items = data.films || data.images, li = [].slice.call(flow.querySelectorAll("li")), n = li.length, at = 0, seen = false;
    var foot = flow.parentNode.querySelector(".foot"), count = foot.querySelector("output");

    function draw() {
      li.forEach(function (el, i) {
        var d = (i - at + n) % n;
        if (d > n / 2) d -= n;
        el.dataset.d = d < -3 ? -4 : d > 3 ? 4 : d;
        el.querySelector(".label").inert = d !== 0;
        if (d !== 0 && items[i].id) stop(el.querySelector(".frame"));
      });
      count.textContent = at + 1 + " / " + n;
      if (seen && items[at].id) load(li[at].querySelector(".frame"));
    }
    function go(i) { at = (i + n) % n; draw(); }
    function move(s) { go(at + s); }

    li.forEach(function (el, i) {
      el.querySelector(".hit").addEventListener("click", function () {
        var side = at !== i;
        if (side) go(i);
        if (items[i].id) play(el.querySelector(".frame"));
        else if (!side) viewer.open(items, i, go);
      });
      var zoom = el.querySelector("[data-zoom]");
      if (zoom) zoom.addEventListener("click", function () { viewer.open(items, i, go); });
    });
    foot.querySelectorAll("[data-move]").forEach(function (b) { b.addEventListener("click", function () { move(+b.dataset.move); }); });
    flow.addEventListener("keydown", function (e) {
      if (e.target.tagName === "VIDEO" || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
      li[at].querySelector(".hit").focus({ preventScroll: true });
    });
    swipe(flow, move);
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); seen = true; draw(); } }, { rootMargin: "300px" }).observe(flow);

    /* 影片下面的文字有長有短，預留最高那張的位置 */
    function fit() {
      flow.style.setProperty("--lh", Math.max.apply(null, li.map(function (el) { return el.querySelector(".label").offsetHeight; })) + "px");
    }
    draw();
    fit();
    new ResizeObserver(fit).observe(li[0]);
    if (document.fonts) document.fonts.ready.then(fit);
  }

  /* 圖片放大 */
  function viewerBox() {
    return '<dialog id="viewer" aria-label="' + tx(S.ui.enlarge) + '"><img alt="" draggable="false"><div class="viewer-bar"><button type="button" data-step="-1" aria-label="' + tx(S.ui.prev) + '">' + ICON.left + '</button><p aria-live="polite"></p><button type="button" data-step="1" aria-label="' + tx(S.ui.next) + '">' + ICON.right + '</button><button type="button" data-close aria-label="' + tx(S.ui.close) + '">' + ICON.close + "</button></div></dialog>";
  }
  function startViewer() {
    var box = document.getElementById("viewer"), img = box.querySelector("img"), cap = box.querySelector("p"), list, at, back;
    function show(i) {
      at = (i + list.length) % list.length;
      img.src = list[at].image;
      img.width = list[at].w;
      img.height = list[at].h;
      img.alt = t(list[at].title);
      cap.textContent = t(list[at].title) + (list.length > 1 ? "  " + (at + 1) + " / " + list.length : "");
      box.classList.toggle("is-single", list.length < 2);
    }
    box.querySelectorAll("[data-step]").forEach(function (b) { b.addEventListener("click", function () { show(at + +b.dataset.step); }); });
    box.querySelector("[data-close]").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") show(at + 1); if (e.key === "ArrowLeft") show(at - 1); });
    box.addEventListener("close", function () { back(at); });
    swipe(img, function (s) { show(at + s); });
    return {
      open: function (all, i, done) {
        list = all.filter(function (f) { return !f.id; });
        back = function (k) { done(all.indexOf(list[k])); };
        show(list.indexOf(all[i]));
        box.showModal();
      }
    };
  }

  function render() {
    document.documentElement.lang = lang === "zh" ? "zh-HK" : "en";
    document.title = titles[lang];
    document.getElementById("app").innerHTML = header() + '<main id="main">' + hero() + profile() + S.panels.map(function (p, i) { return panel(p, i + 2); }).join("") + contact(S.panels.length + 2) + "</main>" + viewerBox();
    document.querySelector("[data-lang]").addEventListener("click", function () {
      lang = lang === "zh" ? "en" : "zh";
      try { localStorage.setItem("lang", lang); } catch (e) {}
      if (asked) { asked = null; history.replaceState(null, "", location.pathname + location.hash); }
      render();
      document.querySelector("[data-lang]").focus();
    });
    startFolder();
    var viewer = startViewer();
    document.querySelectorAll("[data-flow]").forEach(function (f) { startFlow(f, viewer); });
    document.querySelectorAll(".duo .frame").forEach(function (box) { box.querySelector(".hit").addEventListener("click", function () { play(box); }); });
  }

  render();
  if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView(); }
})();
