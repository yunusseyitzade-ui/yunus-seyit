/* Yönetim paneli. Anahtar yalnızca api.github.com adresine gönderilir; koda veya depoya yazılmaz. */
(function () {
  "use strict";
  var S = window.YS_SOCIAL, REPO = window.YS_CONFIG.repo;
  var API = "https://api.github.com/repos/" + REPO.owner + "/" + REPO.name;
  var FILE = API + "/contents/js/accounts.js";
  var HEAD = "/* Bu dosya yonetim.html paneli tarafından yazılır. Herkese açıktır: şifre veya gizli bilgi eklemeyin. */\nwindow.YS_ACCOUNTS = ";
  var IDLE_MS = 10 * 60 * 1000, idle = null;
  var token = "", sha = "", accounts = [], editing = null, busy = false;
  var $ = function (id) { return document.getElementById(id); };
  var HINTS = { gmail: "Örnek: ad@gmail.com", whatsapp: "Ülke koduyla numara: +90 5xx xxx xx xx (sitede herkese açık olur)", other: "Tam bağlantı veya e-posta adresi" };

  function say(text, ok) { $("msg").textContent = text || ""; $("msg").className = "form__status" + (text ? (ok ? " is-info" : " is-error") : ""); }
  function api(url, options) {
    options = options || {};
    options.cache = "no-store";
    options.headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" };
    return fetch(url, options).then(function (res) {
      if (!res.ok) { var e = new Error("HTTP " + res.status); e.status = res.status; throw e; }
      return res.json();
    });
  }
  function explain(e) {
    if (e.status === 401) return "Anahtar geçersiz veya süresi dolmuş.";
    if (e.status === 403) return "Bu anahtarın yazma izni yok (Contents: Read and write gerekli).";
    if (e.status === 404) return "Depo veya js/accounts.js bulunamadı; anahtarın bu depoya erişimi olmalı.";
    if (e.status === 409 || e.status === 422) return "Dosya bu sırada değişmiş. Liste yenilendi; işlemi tekrar yapın.";
    return e.message === "format" ? "js/accounts.js okunamadı." : "Bağlantı kurulamadı. Tekrar deneyin.";
  }
  function decode(b64) {
    var bin = atob(b64.replace(/\s/g, ""));
    return new TextDecoder().decode(Uint8Array.from(bin, function (c) { return c.charCodeAt(0); }));
  }
  function encode(text) {
    var bin = "";
    new TextEncoder().encode(text).forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  function load() {
    return api(FILE + "?ref=" + encodeURIComponent(REPO.branch)).then(function (f) {
      var text = decode(f.content), start = text.indexOf("window.YS_ACCOUNTS = ");
      var list = null;
      try { list = JSON.parse(text.slice(start + 21).trim().replace(/;$/, "")); } catch (e) { /* aşağıda */ }
      if (start < 0 || !Array.isArray(list)) throw new Error("format");
      accounts = list; sha = f.sha; render();
    });
  }
  function save(next, done) {
    if (busy) return;
    busy = true; say("Kaydediliyor…", true);
    api(FILE, { method: "PUT", body: JSON.stringify({ message: "Panel: iletişim hesapları güncellendi", branch: REPO.branch, sha: sha,
      content: encode(HEAD + JSON.stringify(next, null, 2) + ";\n") }) }).then(function (r) {
      accounts = next; sha = r.content.sha; render(); done();
      say("Kaydedildi.", true);
    }).catch(function (e) {
      say(explain(e), false);
      if (e.status === 409 || e.status === 422) load().catch(function () {});
    }).then(function () { busy = false; });
  }

  function button(text, fn) {
    var b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = text; b.onclick = fn; return b;
  }
  function render() {
    var list = $("list"); list.textContent = "";
    if (!accounts.length) list.textContent = "Henüz hesap yok.";
    accounts.forEach(function (a, i) {
      var row = document.createElement("div"); row.className = "acc" + (a.active === false ? " off" : "");
      row.innerHTML = S.icon(a.platform);
      var info = document.createElement("div"), b = document.createElement("b"), small = document.createElement("small");
      b.textContent = a.name || S.platform(a.platform)[1];
      small.textContent = S.platform(a.platform)[1] + " · " + a.value + (a.active === false ? " · Pasif" : "");
      info.appendChild(b); info.appendChild(small); row.appendChild(info);
      row.appendChild(button(a.active === false ? "Aktif yap" : "Pasif yap", function () {
        var next = accounts.slice(); next[i] = Object.assign({}, a, { active: a.active === false }); save(next, closeEditor);
      }));
      row.appendChild(button("Düzenle", function () { openEditor(a); }));
      row.appendChild(button("Sil", function () {
        if (window.confirm("Bu hesap silinsin mi: " + (a.name || a.value))) save(accounts.filter(function (x) { return x !== a; }), closeEditor);
      }));
      list.appendChild(row);
    });
  }
  function hint() { $("hint").textContent = HINTS[$("platform").value] || "Profil bağlantısı veya @kullaniciadi"; }
  function openEditor(a) {
    editing = a;
    $("editorTitle").textContent = a ? "Hesabı düzenle" : "Yeni hesap";
    $("platform").value = a ? a.platform : "instagram";
    $("name").value = a ? a.name : "";
    $("value").value = a ? a.value : "";
    $("active").checked = !a || a.active !== false;
    $("editor").hidden = false; hint(); $("platform").focus();
  }
  function closeEditor() { $("editor").hidden = true; editing = null; }

  S.PLATFORMS.forEach(function (p) { var o = document.createElement("option"); o.value = p[0]; o.textContent = p[1]; $("platform").appendChild(o); });
  $("platform").onchange = hint;
  $("add").onclick = function () { say(""); openEditor(null); };
  $("cancel").onclick = closeEditor;
  $("editor").addEventListener("submit", function (e) {
    e.preventDefault();
    var item = { id: editing ? editing.id : Date.now().toString(36), platform: $("platform").value, name: $("name").value.trim(),
      value: $("value").value.trim(), active: $("active").checked };
    if (!S.href(item)) { say("Bağlantı veya adres bu platform için geçerli değil.", false); return; }
    var next = accounts.slice(), at = editing ? accounts.indexOf(editing) : -1;
    if (at > -1) next[at] = item; else next.push(item);
    save(next, closeEditor);
  });

  function login(value) {
    token = value; say("Kontrol ediliyor…", true);
    // Yalnızca depo sahibinin, yazma yetkili anahtarı kabul edilir. Asıl koruma GitHub sunucusundadır.
    api("https://api.github.com/user").then(function (user) {
      if (String(user.login).toLowerCase() !== REPO.owner.toLowerCase()) { var e = new Error("sahip"); e.status = 403; throw e; }
      return api(API);
    }).then(function (repo) {
      if (!repo.permissions || !repo.permissions.push) { var e = new Error("yetki"); e.status = 403; throw e; }
      return load();
    }).then(function () {
      $("token").value = ""; $("login").hidden = true; $("panel").hidden = false; say(""); touch();
    }).catch(function (e) {
      token = "";
      say(e.message === "sahip" ? "Bu panele yalnızca site sahibi girebilir." : explain(e), false);
    });
  }
  function logout(message) {
    token = ""; sha = ""; accounts = []; clearTimeout(idle);
    closeEditor(); $("list").textContent = ""; $("token").value = ""; $("panel").hidden = true; $("login").hidden = false; say(message || "", true);
  }
  // Hareketsiz kalınca oturum kapanır
  function touch() {
    if (!token) return;
    clearTimeout(idle);
    idle = setTimeout(function () { logout("Güvenlik için oturum kapatıldı."); }, IDLE_MS);
  }
  ["pointerdown", "keydown", "input"].forEach(function (n) { document.addEventListener(n, touch, true); });
  $("login").addEventListener("submit", function (e) { e.preventDefault(); login($("token").value.trim()); });
  $("logout").onclick = function () { logout(""); };
  // Sayfadan ayrılınca (geri tuşu önbelleği dahil) anahtar bellekte kalmasın
  window.addEventListener("pagehide", function () { logout(""); });
  // Panel başka bir sitenin içine gömülerek kullanılamaz
  if (window.top !== window.self) document.body.textContent = "";
})();
