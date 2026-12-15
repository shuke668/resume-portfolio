/* 作品集站点交互脚本（原生 JS，无依赖） */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function extLink(link, text) {
    return '<a class="btn btn--link" href="' + link + '" target="_blank" rel="noopener noreferrer">' + text + " ↗</a>";
  }

  /* ---------- 卡片：带封面的作品卡 ---------- */
  function workCard(item) {
    var card = el("article", "work-card");
    var body = el("div", "work-card__body");
    if (item.cover) {
      var coverCls = "work-card__cover" + (item.coverTall ? " work-card__cover--tall" : "");
      var cover = el("figure", coverCls);
      cover.innerHTML = '<img src="' + item.cover + '" alt="' + item.title + '" loading="lazy" />';
      cover.addEventListener("click", function () { openImageLightbox(item.cover); });
      card.appendChild(cover);
    }
    var tags = '<span class="tag tag--brand">' + item.type + "</span>";
    if (item.role) tags += '<span class="tag">' + item.role + "</span>";
    body.innerHTML =
      '<h3 class="work-card__title">' + item.title + "</h3>" +
      '<div class="tag-row">' + tags + "</div>" +
      (item.summary ? '<p class="work-card__summary">' + item.summary + "</p>" : "");

    var actions = el("div", "work-card__actions");
    if (item.link) actions.innerHTML += extLink(item.link, item.cta || "查看推送");
    if (item.docKey) {
      var docBtn = el("button", "btn btn--link");
      docBtn.textContent = item.docLabel || "查看全文";
      docBtn.addEventListener("click", function () { openDocByKey(item.docKey); });
      actions.appendChild(docBtn);
    }
    if (actions.children.length) body.appendChild(actions);
    card.appendChild(body);
    return card;
  }

  /* ---------- 合集折叠列表 ---------- */
  function moreList(items, firstOut) {
    var rest = firstOut ? items.slice(1) : items;
    if (!rest.length) return null;
    var wrap = el("div", "more-list");
    var toggle = el("button", "more-list__toggle");
    toggle.innerHTML = '<span>更多推送（' + rest.length + "）</span><span class='more-list__arrow'>▾</span>";
    var body = el("div", "more-list__body");
    rest.forEach(function (it) {
      var row = el("div", "more-item");
      row.innerHTML =
        '<span class="more-item__title">' + it.title + "</span>" +
        '<a class="more-item__link" href="' + it.link + '" target="_blank" rel="noopener noreferrer">查看 ↗</a>';
      body.appendChild(row);
    });
    toggle.addEventListener("click", function () {
      wrap.classList.toggle("open");
    });
    wrap.appendChild(toggle);
    wrap.appendChild(body);
    return wrap;
  }

  /* ---------- 分组：撰稿/排版（代表卡 + 合集折叠） ---------- */
  function linkGroup(group, wrap) {
    var sub = el("div", "subhead");
    sub.innerHTML = "<h3>" + group.heading + "</h3><p>" + group.intro + "</p>";
    wrap.appendChild(sub);
    var grid = el("div", "card-grid card-grid--single");
    var first = group.items[0];
    var card = workCard({
      title: first.title,
      type: group.type,
      summary: group.intro,
      cover: group.cover,
      coverTall: group.coverTall,
      link: first.link,
      cta: "查看推送"
    });
    grid.appendChild(card);
    wrap.appendChild(grid);
    var list = moreList(group.items, true);
    if (list) wrap.appendChild(list);
  }

  function buildSportsPages() {
    var pages = [];
    for (var i = 0; i < SPORTS_COPY.length; i += 2) {
      var subset = SPORTS_COPY.slice(i, i + 2);
      var html = subset.map(function (g) {
        var lines = g.lines.map(function (l) { return "<li>" + l + "</li>"; }).join("");
        return '<div class="copy-group"><h4>' + g.name + "</h4><ul>" + lines + "</ul></div>";
      }).join("");
      pages.push(html);
    }
    return pages;
  }

  function buildSakuraPages() {
    var pages = [];
    var per = 8;
    for (var i = 0; i < SAKURA_COPY.lines.length; i += per) {
      var chunk = SAKURA_COPY.lines.slice(i, i + per);
      pages.push('<ul class="copy-lines">' + chunk.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ul>");
    }
    pages.push('<ul class="copy-quotes">' + SAKURA_COPY.quotes.map(function (q) { return "<li>" + q + "</li>"; }).join("") + "</ul>");
    pages.push('<ul class="copy-ending">' + SAKURA_COPY.ending.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ul>");
    return pages;
  }

  function bindCopyCard(card, c) {
    var body = card.querySelector(".work-card__body");
    var btn = el("button", "btn btn--link copy-toggle");
    btn.textContent = "查看全文";
    var pages = c.detail === "sakura" ? buildSakuraPages() : buildSportsPages();
    btn.addEventListener("click", function () { openDocModal(c.title, pages); });
    body.appendChild(btn);
  }

  /* ---------- 校园板块 ---------- */
  function renderCampus() {
    var wrap = document.getElementById("campusWrap");
    if (!wrap) return;
    linkGroup(CAMPUS.writes, wrap);
    linkGroup(CAMPUS.layouts, wrap);

    var copies = el("div", "subhead");
    copies.innerHTML = "<h3>主题文案作品</h3><p>点击卡片查看推文文案全文。</p>";
    wrap.appendChild(copies);
    var copyGrid = el("div", "card-grid");
    CAMPUS.copies.forEach(function (c) {
      var card = workCard(c);
      bindCopyCard(card, c);
      copyGrid.appendChild(card);
    });
    wrap.appendChild(copyGrid);

    var covers = el("div", "subhead");
    covers.innerHTML = "<h3>公众号封面设计</h3><p>学校官微推送封面视觉。</p>";
    wrap.appendChild(covers);
    var coverGrid = el("div", "card-grid");
    CAMPUS.covers.forEach(function (c) { coverGrid.appendChild(workCard(c)); });
    wrap.appendChild(coverGrid);

    var minis = el("div", "subhead");
    minis.innerHTML = "<h3>公众号小图设计</h3><p>推送内文配图与贴纸小图。</p>";
    wrap.appendChild(minis);
    var miniGrid = el("div", "card-grid");
    CAMPUS.minis.forEach(function (c) { miniGrid.appendChild(workCard(c)); });
    wrap.appendChild(miniGrid);

    var info = el("div", "subhead");
    info.innerHTML = "<h3>信息可视化设计</h3><p>展板图解，使用稿定设计 / 豆包 / 堆友等工具。</p>";
    wrap.appendChild(info);
    var infoGrid = el("div", "card-grid");
    CAMPUS.infovis.forEach(function (c) { infoGrid.appendChild(workCard(c)); });
    wrap.appendChild(infoGrid);
  }

  /* ---------- 实习产出板块 ---------- */
  function renderInternship() {
    var wrap = document.getElementById("internshipWrap");
    if (!wrap) return;
    linkGroup(INTERNSHIP.writes, wrap);

    var sub = el("div", "subhead");
    sub.innerHTML = "<h3>" + INTERNSHIP.layouts.heading + "</h3><p>" + INTERNSHIP.layouts.intro + "</p>";
    wrap.appendChild(sub);

    var layoutGrid = el("div", "card-grid card-grid--single");
    layoutGrid.appendChild(workCard({
      title: INTERNSHIP.layouts.feature.title,
      type: INTERNSHIP.layouts.type,
      summary: "代表排版篇目，点击查看推送原文。",
      cover: INTERNSHIP.layouts.feature.cover,
      coverTall: INTERNSHIP.layouts.feature.coverTall,
      link: INTERNSHIP.layouts.feature.link,
      cta: "查看推送"
    }));
    wrap.appendChild(layoutGrid);
    var list = moreList(INTERNSHIP.layouts.items, false);
    if (list) wrap.appendChild(list);

    var iv = el("div", "subhead");
    iv.innerHTML = "<h3>采访提纲</h3><p>商业采访提纲设计，附完整提纲文档。</p>";
    wrap.appendChild(iv);
    var ivGrid = el("div", "card-grid");
    INTERNSHIP.interviews.forEach(function (c) { ivGrid.appendChild(workCard(c)); });
    wrap.appendChild(ivGrid);

    var planSub = el("div", "subhead");
    planSub.innerHTML = "<h3>策划案与 SOP 撰写</h3><p>商业策划案与公众号推送标准化流程文档，点击查看全文。</p>";
    wrap.appendChild(planSub);
    var planGrid = el("div", "card-grid");
    INTERNSHIP.plans.forEach(function (c) { planGrid.appendChild(workCard(c)); });
    wrap.appendChild(planGrid);
  }

  /* ---------- 数智板块 ---------- */
  function renderDigital() {
    var grid = document.getElementById("digitalGrid");
    if (!grid) return;
    DIGITAL.forEach(function (d) { grid.appendChild(workCard(d)); });
  }

  /* ---------- 总览 ---------- */
  function renderOverview() {
    var grid = document.getElementById("overviewGrid");
    if (!grid) return;
    OVERVIEW.forEach(function (o) {
      var card = el("a", "overview-card");
      card.href = o.target;
      card.innerHTML =
        '<span class="overview-card__num">' + o.num + "</span>" +
        '<h3 class="overview-card__title">' + o.title + "</h3>" +
        '<p class="overview-card__desc">' + o.desc + "</p>" +
        '<span class="overview-card__link">查看板块 →</span>';
      grid.appendChild(card);
    });
  }

  /* ---------- 面包屑 & 底部导航 ---------- */
  function renderNav() {
    document.querySelectorAll(".crumb").forEach(function (node) {
      var key = node.getAttribute("data-crumb");
      node.innerHTML = '<a href="#works">作品</a> / <span class="crumb__cur">' + CRUMB_LABEL[key] + "</span>";
    });
    document.querySelectorAll(".navrail").forEach(function (node) {
      var active = node.getAttribute("data-navrail");
      var rail = el("nav", "navrail__inner");
      var homeGroup = el("div", "navrail__group navrail__group--home");
      var bodyGroup = el("div", "navrail__group");
      NAV_RAIL.forEach(function (item) {
        var btn = el("a", "btn btn--rail" + (item.id === active ? " active" : ""));
        btn.href = item.target;
        btn.textContent = item.label;
        if (item.id === active) btn.setAttribute("aria-current", "page");
        if (item.id === "home") homeGroup.appendChild(btn);
        else bodyGroup.appendChild(btn);
      });
      rail.appendChild(homeGroup);
      rail.appendChild(bodyGroup);
      node.appendChild(rail);
    });
  }

  /* ---------- 胶卷 & 灯箱 ---------- */
  var lbIndex = 0;
  var lbMode = "photo";
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");

  var filmDrag = { moved: false };

  function renderFilm() {
    var strip = document.getElementById("filmStrip");
    if (!strip) return;
    var track = el("div", "film__track");
    // 两份重复，保证无缝循环
    [0, 1].forEach(function (copy) {
      PHOTOS.forEach(function (src, i) {
        var frame = el("button", "film-frame");
        frame.setAttribute("aria-label", "查看第 " + (i + 1) + " 张摄影");
        frame.innerHTML = '<img src="' + src + '" alt="摄影作品" loading="lazy" />';
        frame.addEventListener("click", function () {
          if (filmDrag.moved) return;
          openLightbox(i);
        });
        track.appendChild(frame);
      });
    });
    strip.appendChild(track);
    bindFilmDrag(strip, track);
  }

  function bindFilmDrag(strip, track) {
    var offset = 0, half = 0;
    var dragging = false, hover = false, startMoved = false;
    var startX = 0, startY = 0, startOffset = 0;
    var speed = reduceMotion ? 0 : 0.55;

    function measure() { half = track.scrollWidth / 2; }
    function wrap() {
      if (half <= 0) return;
      if (offset <= -half) offset += half;
      else if (offset > 0) offset -= half;
    }
    function apply() { track.style.transform = "translateX(" + offset + "px)"; }

    function loop() {
      if (!dragging && !hover && speed > 0) { offset -= speed; wrap(); }
      apply();
      requestAnimationFrame(loop);
    }

    function onDown(e) {
      dragging = true;
      startMoved = false;
      filmDrag.moved = false;
      startX = e.clientX;
      startY = e.clientY;
      startOffset = offset;
      strip.classList.add("dragging");
    }
    function onMove(e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (!startMoved && Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      startMoved = true;
      filmDrag.moved = true;
      offset = startOffset + dx;
      wrap();
      apply();
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      strip.classList.remove("dragging");
      setTimeout(function () { filmDrag.moved = false; }, 120);
    }

    strip.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    strip.addEventListener("mouseenter", function () { hover = true; });
    strip.addEventListener("mouseleave", function () { hover = false; });

    window.addEventListener("resize", measure);
    if (window.ResizeObserver) {
      new ResizeObserver(measure).observe(track);
    }
    measure();
    track.querySelectorAll("img").forEach(function (img) {
      if (img.complete) return;
      img.addEventListener("load", measure);
    });
    requestAnimationFrame(loop);
  }

  function openBox() {
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function openLightbox(i) {
    lbMode = "photo";
    lbIndex = i;
    showPhoto();
    openBox();
  }
  function openImageLightbox(src) {
    lbMode = "image";
    lbImg.src = src;
    openBox();
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lbMode = "photo";
  }
  function showPhoto() {
    lbImg.src = PHOTOS[lbIndex];
  }
  function step(dir) {
    if (lbMode !== "photo") return;
    lbIndex = (lbIndex + dir + PHOTOS.length) % PHOTOS.length;
    showPhoto();
  }

  function bindLightbox() {
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", function () { step(-1); });
    document.getElementById("lbNext").addEventListener("click", function () { step(1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- 文档弹窗阅读器 ---------- */
  var docModal = document.getElementById("docModal");
  var dmTitle = document.getElementById("dmTitle");
  var dmTrack = document.getElementById("dmTrack");
  var dmPager = document.getElementById("dmPager");
  var dmPrev = document.getElementById("dmPrev");
  var dmNext = document.getElementById("dmNext");
  var dmPages = [];
  var dmCur = 0;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }
  function paraHTML(p) {
    var t = escapeHtml(p);
    if (/^第[一二三四五六七八九十]+章/.test(p) || /^引言/.test(p)) return '<h4 class="dm-h2">' + t + "</h4>";
    if (/^第[一二三]部分/.test(p) || /^\d+\.\d+/.test(p)) return '<h5 class="dm-h3">' + t + "</h5>";
    return '<p class="dm-p">' + t + "</p>";
  }
  function sliceParas(paras, per) {
    per = per || 6;
    var pages = [];
    for (var i = 0; i < paras.length; i += per) {
      pages.push(paras.slice(i, i + per).map(paraHTML).join(""));
    }
    return pages;
  }
  function openDocByKey(key) {
    var d = (typeof DOCS_TEXT !== "undefined") && DOCS_TEXT[key];
    if (!d) return;
    openDocModal(d.title, sliceParas(d.paras));
  }
  function renderDM() {
    dmTrack.style.transform = "translateX(" + (-100 * dmCur) + "%)";
    dmPager.textContent = (dmCur + 1) + " / " + dmPages.length;
    dmPrev.disabled = dmCur === 0;
    dmNext.disabled = dmCur === dmPages.length - 1;
  }
  function openDocModal(title, pages) {
    dmPages = pages;
    dmCur = 0;
    dmTitle.textContent = title;
    dmTrack.innerHTML = "";
    pages.forEach(function (p) {
      var page = el("div", "docmodal__page");
      page.innerHTML = '<div class="docmodal__page-inner">' + p + "</div>";
      dmTrack.appendChild(page);
    });
    renderDM();
    docModal.classList.add("open");
    docModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDocModal() {
    docModal.classList.remove("open");
    docModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function dmStep(dir) {
    var n = dmCur + dir;
    if (n < 0 || n > dmPages.length - 1) return;
    dmCur = n;
    renderDM();
  }
  function bindDocModal() {
    document.getElementById("dmClose").addEventListener("click", closeDocModal);
    dmPrev.addEventListener("click", function () { dmStep(-1); });
    dmNext.addEventListener("click", function () { dmStep(1); });
    docModal.addEventListener("click", function (e) {
      if (e.target === docModal) closeDocModal();
    });
    document.addEventListener("keydown", function (e) {
      if (!docModal.classList.contains("open")) return;
      if (e.key === "Escape") closeDocModal();
      if (e.key === "ArrowLeft") dmStep(-1);
      if (e.key === "ArrowRight") dmStep(1);
    });

    // 左右滑动翻页
    var startX = 0, dragging = false;
    dmTrack.addEventListener("pointerdown", function (e) {
      dragging = true; startX = e.clientX;
      dmTrack.classList.add("dragging");
    });
    function dmEnd(e) {
      if (!dragging) return;
      dragging = false;
      dmTrack.classList.remove("dragging");
      var dx = e.clientX - startX;
      if (dx < -40) dmStep(1);
      else if (dx > 40) dmStep(-1);
    }
    dmTrack.addEventListener("pointerup", dmEnd);
    dmTrack.addEventListener("pointercancel", dmEnd);
  }

  /* ---------- 汉堡菜单 ---------- */
  function bindBurger() {
    var burger = document.getElementById("burger");
    var links = document.getElementById("topnavLinks");
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("open");
    });
  }

  /* ---------- 滚动入场 & 导航高亮 ---------- */
  function bindReveal() {
    var nodes = document.querySelectorAll(".panel, .work-card, .overview-card, .section-head");
    nodes.forEach(function (n) { n.classList.add("reveal"); });
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function bindNavHighlight() {
    var map = {
      home: "home", about: "about", works: "works",
      photography: "photography", digital: "digital", contact: "contact"
    };
    var links = document.querySelectorAll(".topnav__links a[href^='#']");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { threshold: 0.35 });
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  }

  /* ---------- 启动 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderOverview();
    renderCampus();
    renderInternship();
    renderDigital();
    renderNav();
    renderFilm();
    bindLightbox();
    bindDocModal();
    bindBurger();
    bindReveal();
    bindNavHighlight();
  });
})();
