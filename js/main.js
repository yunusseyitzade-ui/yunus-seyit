/* YUNUS SEYİT — Portfolio
 * Bölümler: i18n · ikonlar · sosyal/iletişim · yetenekler · projeler · navigasyon · efektler · form
 * Sıradan <script> olarak çalışır; dosyayı çift tıklayıp açsan bile çalışır (modül/sunucu gerekmez).
 */
(function () {
  "use strict";

  var CFG = window.YS_CONFIG || {};
  var DATA = window.YS_DATA;
  var DICT = window.YS_I18N;
  var DEFAULT_LANG = "tr";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var lang = DEFAULT_LANG;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function t(key) {
    return (DICT[lang] && DICT[lang][key]) || (DICT[DEFAULT_LANG] && DICT[DEFAULT_LANG][key]) || key;
  }

  var SOCIAL = window.YS_SOCIAL;
  var icon = SOCIAL.icon;
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Kanallar ---------- */
  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }
  var EMAIL = (CFG.email || "").trim();
  var WHATSAPP = SOCIAL.phone(CFG.whatsapp);
  var ENDPOINT = safeUrl(CFG.formEndpoint);
  function socialLinks() {
    var cfg = CFG.social || {};
    var list = SOCIAL.PLATFORMS.map(function (p) { return { id: p[0], name: p[1], url: SOCIAL.url(cfg[p[0]]) }; });
    (CFG.otherSocial || []).forEach(function (o) { list.push({ id: "link", name: String(o.name || "Web"), url: SOCIAL.url(o.url) }); });
    if (WHATSAPP) list.push({ id: "whatsapp", name: "WhatsApp", url: "https://wa.me/" + WHATSAPP });
    return list.filter(function (s) { return s.url; });
  }
  var EXT = ' target="_blank" rel="noopener noreferrer"';
  function renderChannels() {
    var links = socialLinks();
    var html = "";
    if (EMAIL) {
      html += '<a class="channel" href="mailto:' + esc(EMAIL) + '">' + icon("mail") + "<span><b>Gmail</b><small>" + esc(EMAIL) + "</small></span></a>" +
        '<a class="btn btn--primary wide" href="mailto:' + esc(EMAIL) + '">' + esc(t("contact.sendEmail")) + "</a>";
    }
    if (WHATSAPP) html += '<a class="btn wide btn--wa" href="https://wa.me/' + WHATSAPP + '"' + EXT + ">" + icon("whatsapp") + esc(t("contact.whatsapp")) + "</a>";
    if (links.length) {
      html += "<h4>" + esc(t("contact.follow")) + '</h4><ul class="socials">' + links.map(function (s) {
        return '<li><a class="social" href="' + esc(s.url) + '" aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '"' + EXT + ">" + icon(s.id) + "</a></li>";
      }).join("") + "</ul>";
    }
    $("#channelsList").innerHTML = html;
  }

  /* ---------- İçerik ---------- */
  function items(a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); }
  function renderContent() {
    $("#servicesGrid").innerHTML = t("services.list").map(function (s, i) {
      return '<li class="card glass reveal"><span class="num">0' + (i + 1) + "</span><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></li>";
    }).join("");
    $("#skillsRoot").innerHTML = DATA.SKILLS.map(function (s) {
      return '<li class="reveal"><button type="button" class="skill glass" data-skill="' + esc(s.name) + '" aria-haspopup="dialog"><span class="badge" aria-hidden="true">' +
        esc(s.badge) + "</span><b>" + esc(s.name) + "</b><small>" + esc(t("level." + (s.level || "none"))) + "</small></button></li>";
    }).join("");
    $("#learning").textContent = t("skills.learning") + " " + DATA.LEARNING.join(", ");
    function box(key) {
      var a = DATA.CYBER[key];
      return '<div class="card glass reveal"><h3>' + esc(t("cyber." + key)) + "</h3>" + (a.length ? "<ul class=\"ticks\">" + items(a) + "</ul>" : "<p>" + esc(t("cyber.soon")) + "</p>") + "</div>";
    }
    function side(k, extra) {
      return '<div class="card glass reveal cyber--' + k + '"><span class="tag">' + esc(t("cyber." + k + ".tag")) + "</span><h3>" + esc(t("cyber." + k + ".title")) +
        "</h3><p>" + esc(t("cyber." + k + ".desc")) + "</p>" + extra + "</div>";
    }
    $("#softwareGrid").innerHTML = t("software.list").map(function (s) {
      return '<li class="card glass reveal"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></li>";
    }).join("");
    $("#cyberRoot").innerHTML = '<h3 class="sub">' + esc(t("cyber.areas")) + '</h3><ul class="chips">' + items(t("cyber.areas.list")) + "</ul>" +
      '<div class="two">' + side("lab", "") + side("client", '<ul class="ticks">' + items(t("cyber.client.list")) + "</ul>") + "</div>" +
      '<div class="three">' + box("tools") + box("labs") + box("projects") + "</div>";
    $("#projectsGrid").innerHTML = DATA.PROJECTS.map(function (p) {
      return '<article class="project glass reveal"><img src="' + esc(p.image) + '" alt="" width="800" height="500" loading="lazy"><div><h3>' + esc(p.name) +
        "</h3><p>" + esc(t("project." + p.id).tag) + '</p><button type="button" class="btn" data-project="' + esc(p.id) + '" aria-haspopup="dialog">' + esc(t("projects.details")) +
        '<span class="sr"> — ' + esc(p.name) + "</span></button></div></article>";
    }).join("");
    observeReveals(document);
  }

  /* ---------- Detay paneli (beceri ve proje) ---------- */
  var panel = $("#panel"), current = null, closeTimer = null, opener = null;
  function block(title, html) { return "<h4>" + esc(title) + "</h4>" + html; }
  function para(x) { return "<p>" + esc(x) + "</p>"; }
  function fillPanel() {
    var html = "";
    if (current.type === "skill") {
      var d = t("skill." + current.id);
      var rel = DATA.PROJECTS.filter(function (p) { return p.tech.indexOf(current.id) > -1; });
      html = '<h3 id="panelTitle">' + esc(current.id) + "</h3>" + block(t("panel.what"), para(d[0])) + block(t("panel.build"), para(d[1])) +
        block(t("panel.use"), para(d[2])) + block(t("panel.related"), rel.length ? '<div class="actions">' + rel.map(function (p) {
          return '<button type="button" class="btn" data-project="' + esc(p.id) + '">' + esc(p.name) + "</button>";
        }).join("") + "</div>" : para(t("panel.none")));
    } else {
      var p = DATA.PROJECTS.filter(function (x) { return x.id === current.id; })[0];
      var info = t("project." + p.id);
      var links = [[p.github, "projects.github"], [p.demo, "projects.demo"]].filter(function (l) { return safeUrl(l[0]); }).map(function (l) {
        return '<a class="btn" target="_blank" rel="noopener noreferrer" href="' + esc(l[0]) + '">' + esc(t(l[1])) + "</a>";
      }).join("");
      html = '<img class="panel__img" src="' + esc(p.image) + '" alt=""><h3 id="panelTitle">' + esc(p.name) + "</h3>" + para(info.tag) +
        block(t("projects.purpose"), para(info.purpose)) + block(t("projects.features"), '<ul class="ticks">' + items(info.features) + "</ul>") +
        block(t("projects.tech"), p.tech.length ? '<ul class="chips">' + items(p.tech) + "</ul>" : para(t("projects.noTech"))) +
        block(t("projects.shots"), p.screenshots.length ? p.screenshots.map(function (src) { return '<img class="panel__img" loading="lazy" alt="' + esc(p.name) + '" src="' + esc(src) + '">'; }).join("") : para(t("projects.noShots"))) +
        '<div class="actions">' + links + "</div>";
    }
    $("#panelBody").innerHTML = html;
  }
  function openPanel(type, id, from) {
    clearTimeout(closeTimer);
    panel.classList.remove("is-closing");
    current = { type: type, id: id };
    fillPanel();
    if (!panel.open) { opener = from; panel.showModal(); }
    $(".panel__inner").scrollTop = 0;
    $("#panelClose").focus();
    document.documentElement.classList.add("no-scroll");
  }
  function closePanel() {
    if (!panel.open) return;
    panel.classList.add("is-closing");
    closeTimer = setTimeout(function () {
      panel.close(); panel.classList.remove("is-closing");
    }, reduceMotion ? 0 : 280);
  }
  panel.addEventListener("close", function () {
    current = null;
    document.documentElement.classList.remove("no-scroll");
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  });
  panel.addEventListener("cancel", function (e) { e.preventDefault(); closePanel(); });
  panel.addEventListener("click", function (e) { if (e.target === panel) closePanel(); });
  $("#panelClose").addEventListener("click", closePanel);
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-skill], [data-project]");
    if (!b) return;
    var skill = b.getAttribute("data-skill");
    openPanel(skill ? "skill" : "project", skill || b.getAttribute("data-project"), b);
  });

  /* ---------- Fotoğraf ---------- */
  function setupPhoto() {
    var src = (CFG.profilePhoto || "").trim();
    if (!src) return;
    var img = new Image();
    img.className = "photo";
    img.alt = t("about.photoAlt");
    img.onload = function () {
      var old = $("#photoFrame img.photo"); if (old) old.remove();
      $("#photoFrame").appendChild(img);
      $("#photoPlaceholder").hidden = true;
    };
    img.src = src; // yüklenemezse yer tutucu kalır
  }

  /* ---------- i18n ---------- */
  function applyI18n() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    document.title = t("meta.title");
    $("#metaDesc").setAttribute("content", t("meta.description"));
    $("#ogTitle").setAttribute("content", t("meta.title"));
    $("#ogDesc").setAttribute("content", t("meta.description"));
    $$(".lang__btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    var photo = $("#photoFrame img.photo"); if (photo) photo.alt = t("about.photoAlt");
    renderChannels(); renderMethods(); renderContent();
    if (current) fillPanel();
    revalidateErrors(); renderStatus();
  }
  function setLang(l) {
    if (!DICT[l]) return;
    lang = l;
    try { localStorage.setItem("ys-lang", l); } catch (e) { /* özel mod */ }
    applyI18n();
  }
  $$(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ---------- SEO: canonical + JSON-LD ---------- */
  function setupSeo() {
    var site = safeUrl(CFG.siteUrl);
    if (site) {
      $("#canonical").setAttribute("href", site);
      var og = document.createElement("meta"); og.setAttribute("property", "og:url"); og.setAttribute("content", site); document.head.appendChild(og);
    } else {
      var c = $("#canonical"); c.parentNode.removeChild(c);
    }
    var ld = $('script[type="application/ld+json"]');
    try {
      var j = JSON.parse(ld.textContent);
      if (site) j.url = site;
      var same = socialLinks().filter(function (s) { return s.id !== "whatsapp"; }).map(function (s) { return s.url; });
      if (same.length) j.sameAs = same;
      ld.textContent = JSON.stringify(j);
    } catch (e) { /* yoksay */ }
  }

  /* ---------- Navigasyon ---------- */
  var sidebar = $("#menu"), burger = $("#burger"), backdrop = $("#backdrop");
  function setMenu(open) {
    sidebar.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    backdrop.hidden = !open;
    document.documentElement.classList.toggle("no-scroll", open);
  }
  burger.addEventListener("click", function () { setMenu(!sidebar.classList.contains("is-open")); });
  backdrop.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1000) setMenu(false); });

  // Tüm iç bağlantılar için akıcı geçiş + menüyü kapat
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    if (a.hasAttribute("data-focus-form")) {
      setTimeout(function () { var n = $("#f-name"); if (n) n.focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
    } else {
      target.setAttribute("tabindex", "-1");
      setTimeout(function () { target.focus({ preventScroll: true }); }, reduceMotion ? 0 : 600);
    }
  });

  function setupScrollSpy() {
    var links = $$("#nav a");
    var sections = links.map(function (a) { return document.getElementById(a.getAttribute("data-section")); });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("data-section") === en.target.id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) io.observe(s); });
  }

  /* ---------- Scroll animasyonları ---------- */
  var revealIO = null;
  function observeReveals(root, immediateStagger) {
    var els = $$(".reveal:not(.is-in)", root || document);
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    els.forEach(function (e) { revealIO.observe(e); });
  }

  /* ---------- Mouse ışığı ---------- */
  function setupGlow() {
    var glow = $("#cursorGlow");
    if (reduceMotion || !window.matchMedia("(hover: hover)").matches) return;
    var x = 0, y = 0, ticking = false;
    window.addEventListener("pointermove", function (e) {
      x = e.clientX; y = e.clientY;
      glow.classList.add("is-on");
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () { glow.style.transform = "translate3d(" + x + "px," + y + "px,0)"; ticking = false; });
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () { glow.classList.remove("is-on"); });
  }

  /* ---------- İletişim formu ---------- */
  var form = $("#contactForm");
  var FIELDS = ["name", "email", "subject", "message"];
  var errorKeys = {};          // alan -> çeviri anahtarı
  var statusState = null;      // { key, cls, link }
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function showFieldError(f, key) {
    errorKeys[f] = key || null;
    var wrap = $("#f-" + f).closest(".field");
    wrap.classList.toggle("has-error", !!key);
    $("#e-" + f).textContent = key ? t(key) : "";
    if (key) $("#f-" + f).setAttribute("aria-invalid", "true"); else $("#f-" + f).removeAttribute("aria-invalid");
  }
  function check(f) {
    var v = $("#f-" + f).value.trim();
    if (!v) return "contact.required";
    if (f === "email" && !EMAIL_RE.test(v)) return "contact.invalidEmail";
    return null;
  }
  function revalidateErrors() {
    FIELDS.forEach(function (f) { if (errorKeys[f]) showFieldError(f, errorKeys[f]); });
  }
  FIELDS.forEach(function (f) {
    var el = $("#f-" + f);
    el.addEventListener("blur", function () { if (el.value || errorKeys[f]) showFieldError(f, check(f)); });
    el.addEventListener("input", function () { if (errorKeys[f]) showFieldError(f, check(f)); });
  });

  /* Ziyaretçinin seçebileceği yöntemler: yalnızca gerçekten çalışanlar listelenir */
  var METHODS = [ENDPOINT && "form", EMAIL && "mail", WHATSAPP && "whatsapp"].filter(Boolean);
  var method = METHODS[0] || "";
  var sending = false;
  function renderMethods() {
    $("#methods").hidden = !METHODS.length;
    $("#methodList").innerHTML = METHODS.map(function (k) {
      return '<label class="method"><input type="radio" name="_method" value="' + k + '"' + (k === method ? " checked" : "") + "><span>" + esc(t("method." + k)) + "</span></label>";
    }).join("");
    renderSubmit();
  }
  function renderSubmit() {
    var btn = $("#submitBtn");
    btn.disabled = sending || !method;
    btn.textContent = t(sending ? "contact.sending" : "submit." + (method || "form"));
  }
  $("#methodList").addEventListener("change", function (e) { method = e.target.value; setStatus(null); renderSubmit(); });

  function setStatus(key, cls, link) { statusState = key ? { key: key, cls: cls, link: link || null } : null; renderStatus(); }
  function renderStatus() {
    var el = $("#formStatus");
    el.className = "form__status" + (statusState ? " " + statusState.cls : "");
    if (!statusState) { el.textContent = ""; return; }
    el.textContent = t(statusState.key);
    if (statusState.cls === "is-ok") {
      el.insertAdjacentHTML("afterbegin", '<svg class="check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 15-17"/></svg>');
    }
    if (statusState.link) {
      el.appendChild(document.createTextNode(" "));
      var a = document.createElement("a");
      a.href = statusState.link.href;
      if (/^https/.test(a.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      a.textContent = t(statusState.link.label);
      el.appendChild(a);
    }
  }
  function body(d) { return d.message + "\n\n— " + d.name + " (" + d.email + ")"; }
  function mailLink(d) {
    return EMAIL ? { href: "mailto:" + EMAIL + "?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(body(d)), label: "contact.useMailto" } : null;
  }
  function waLink(d) {
    return { href: "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(d.subject + "\n\n" + body(d)), label: "contact.openWa" };
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending || !method) return;
    var firstBad = null;
    FIELDS.forEach(function (f) { var k = check(f); showFieldError(f, k); if (k && !firstBad) firstBad = f; });
    if (firstBad) { $("#f-" + firstBad).focus(); setStatus(null); return; }

    var data = {};
    FIELDS.forEach(function (f) { data[f] = $("#f-" + f).value.trim(); });

    // Uygulama açan yöntemlerde mesaj henüz gönderilmiş sayılmaz; form silinmez
    if (method === "mail") {
      var m = mailLink(data);
      setStatus("contact.mailOpened", "is-info", m);
      window.location.href = m.href;
      return;
    }
    if (method === "whatsapp") {
      var w = waLink(data);
      setStatus("contact.waOpened", "is-info", w);
      window.open(w.href, "_blank", "noopener");
      return;
    }

    // Bot tuzağı doluysa sessizce başarılı gibi davran (bota bilgi verme)
    if (form.elements._gotcha && form.elements._gotcha.value) { form.reset(); setStatus("contact.ok", "is-ok"); return; }

    sending = true;
    renderSubmit();
    setStatus(null);

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(Object.assign({ _subject: data.subject }, data))
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json().catch(function () { return {}; });
    }).then(function (json) {
      // Bazı servisler hatayı 200 yanıtı içinde bildirir
      if (String(json.success) === "false" || json.ok === false) throw new Error("rejected");
      form.reset();
      FIELDS.forEach(function (f) { showFieldError(f, null); });
      setStatus("contact.ok", "is-ok");
    }).catch(function () {
      setStatus("contact.err", "is-error", mailLink(data));
    }).then(function () {
      sending = false;
      renderMethods();
    });
  });

  /* ---------- Açılış ---------- */
  function init() {
    var saved = null;
    try { saved = localStorage.getItem("ys-lang"); } catch (e) { /* yoksay */ }
    if (saved && DICT[saved]) lang = saved;
    else if ((navigator.language || "tr").toLowerCase().indexOf("tr") !== 0) lang = "en";
    $("#year").textContent = new Date().getFullYear();
    setupSeo();
    setupPhoto();
    applyI18n();
    setupScrollSpy();
    setupGlow();
  }

  init();
})();
