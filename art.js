/* Cartoon illustration (AI-generated, Google Gemini) at the top of each start screen */
(function () {
  var q = location.search, p = location.pathname.split("/").pop() || "index.html", key = null;
  var m = /[?&](id|path)=([^&#]*)/.exec(q), v = m ? decodeURIComponent(m[2]) : "";
  if (p === "" || p === "index.html") key = "pretest";
  else if (p === "assessment.html") key = /^(path1|path2|path3|goal)$/.test(v) ? v : null;
  else if (p === "game.html") key = "path" + (v || "1");
  else if (p === "tour360.html") key = "path" + (v || "2");
  else if (p === "lens.html") key = "goal";
  else if (p === "ar.html") key = "path3";
  if (!key) return;
  var css = document.createElement("style");
  css.textContent = ".art-hero{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:22px;margin:0 0 14px;box-shadow:0 10px 28px rgba(17,53,102,.16);border-top:6px solid #E0483E;background:#e6eef9}" +
    ".dialog .art-hero{border-radius:16px;margin-bottom:10px}.art-hero~.emoji.big{display:none}";
  document.head.appendChild(css);
  function put() {
    var img = document.createElement("img");
    img.className = "art-hero"; img.alt = ""; img.src = "art/" + key + ".jpg"; img.decoding = "async";
    var t = null, sels = ["#start .hero", "#intro .hero", "#intro .dialog", ".wrap > div.top"];
    for (var s = 0; s < sels.length && !t; s++) t = document.querySelector(sels[s]);
    if (!t) return;
    if (t.classList.contains("top")) t.parentNode.insertBefore(img, t.nextSibling);
    else t.insertBefore(img, t.firstChild);
    var bigs = document.querySelectorAll(".hero .emoji.big, .dialog .emoji.big");
    for (var i = 0; i < bigs.length; i++) bigs[i].style.display = "none";
    var flat = document.querySelector("#flat .hero");
    if (flat && flat !== t) { var c = img.cloneNode(); flat.insertBefore(c, flat.firstChild); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", put); else put();
})();
