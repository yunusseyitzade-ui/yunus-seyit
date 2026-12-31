/* ayarlar.html: config.js dosyasını kod yazmadan üretir. Hiçbir veri dışarı gönderilmez. */
(function () {
  "use strict";
  var CFG = window.YS_CONFIG || {}, S = window.YS_SOCIAL;
  var $ = function (s) { return document.querySelector(s); };
  var MAIN = [
    ["email", "Gmail / e-posta adresi", "ad@gmail.com"],
    ["whatsapp", "WhatsApp numarası (ülke koduyla; sitede herkese açık olur)", "+90 5xx xxx xx xx"],
    ["formEndpoint", "Form servisi adresi", "https://formspree.io/f/xxxxxxxx"],
    ["siteUrl", "Site adresi", "https://..."],
    ["profilePhoto", "Profil fotoğrafı yolu", "assets/profile.jpg"]
  ];
  function field(parent, id, label, value, hint) {
    var wrap = document.createElement("div"); wrap.className = "field";
    var l = document.createElement("label"); l.htmlFor = id; l.textContent = label;
    var i = document.createElement("input"); i.id = id; i.value = value || ""; i.placeholder = hint || "";
    wrap.appendChild(l); wrap.appendChild(i); parent.appendChild(wrap);
  }
  MAIN.forEach(function (m) { field($("#main"), "m-" + m[0], m[1], CFG[m[0]], m[2]); });
  S.PLATFORMS.forEach(function (p) { field($("#social"), "s-" + p[0], p[1], (CFG.social || {})[p[0]], "https://..."); });
  function addOther(o) {
    var row = document.createElement("div"); row.className = "row";
    [["Platform adı", o.name], ["https://...", o.url]].forEach(function (c) {
      var i = document.createElement("input"); i.placeholder = c[0]; i.setAttribute("aria-label", c[0]); i.value = c[1] || ""; row.appendChild(i);
    });
    var del = document.createElement("button"); del.type = "button"; del.className = "btn"; del.textContent = "Kaldır";
    del.onclick = function () { row.remove(); };
    row.appendChild(del); $("#others").appendChild(row);
  }
  (CFG.otherSocial || []).forEach(addOther);
  $("#add").onclick = function () { addOther({}); };

  function say(text, ok) { var m = $("#msg"); m.textContent = text; m.className = "form__status " + (ok ? "is-ok" : "is-error"); }
  function build() {
    var out = {}, bad = [];
    function val(id) { return $("#" + id).value.trim(); }
    function link(v, name) { if (v && !S.url(v)) bad.push(name); return S.url(v); }
    out.email = val("m-email");
    if (out.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(out.email)) bad.push("E-posta");
    var wa = val("m-whatsapp"); out.whatsapp = S.phone(wa); if (wa && !out.whatsapp) bad.push("WhatsApp numarası");
    out.social = {};
    S.PLATFORMS.forEach(function (p) { out.social[p[0]] = link(val("s-" + p[0]), p[1]); });
    out.otherSocial = [];
    Array.prototype.forEach.call(document.querySelectorAll("#others .row"), function (r) {
      var i = r.querySelectorAll("input"), name = i[0].value.trim(), url = link(i[1].value.trim(), name || "Diğer platform");
      if (url) out.otherSocial.push({ name: name || "Web", url: url });
    });
    out.formEndpoint = link(val("m-formEndpoint"), "Form adresi");
    out.siteUrl = link(val("m-siteUrl"), "Site adresi");
    out.profilePhoto = val("m-profilePhoto");
    if (bad.length) { say("Lütfen kontrol edin: " + bad.join(", "), false); return null; }
    return "/* ayarlar.html ile oluşturuldu. ŞİFRE veya gizli anahtar yazmayın. */\nwindow.YS_CONFIG = " + JSON.stringify(out, null, 2) + ";\n";
  }
  $("#f").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = build(); if (!text) return;
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/javascript" })); a.download = "config.js";
    document.body.appendChild(a); a.click(); a.remove();
    say("config.js hazırlandı. GitHub'daki js klasörüne yükleyin.", true);
  });
  $("#copy").onclick = function () {
    var text = build(); if (!text) return;
    if (!navigator.clipboard) { say("Kopyalanamadı; indirme düğmesini kullanın.", false); return; }
    navigator.clipboard.writeText(text).then(function () { say("Kopyalandı.", true); }, function () { say("Kopyalanamadı; indirme düğmesini kullanın.", false); });
  };
})();
