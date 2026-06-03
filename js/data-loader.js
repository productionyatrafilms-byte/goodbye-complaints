/**
 * data-loader.js
 * Patches slideData with multilingual bubble texts from data.json.
 * Include this AFTER the page's inline <script> so slideData is already defined.
 */

(function () {
  var PAGE_MAP = {
    "about":   "about", "about.html":   "about",
    "why":     "why",   "why.html":     "why",
    "effects": "effects","effects.html": "effects",
    "instead": "instead","instead.html": "instead"
  };

  var pageName = window.location.pathname.split("/").pop().split("?")[0].replace(".html","");
  var section  = PAGE_MAP[pageName];
  if (!section) return;
  if (typeof slideData === "undefined") return;

  // Load data.json synchronously
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "./data.json", false);
  try { xhr.send(); } catch (e) { return; }
  if (xhr.status !== 200) return;

  var data   = JSON.parse(xhr.responseText);
  var slides = data[section] && data[section].slides;
  if (!slides) return;

  // Patch left/right in slideData with {en,hi,gu} objects from data.json
  slides.forEach(function (src, i) {
    if (!slideData[i]) return;
    if (src.left  !== undefined) slideData[i].left  = src.left;
    if (src.right !== undefined) slideData[i].right = src.right;
  });

  // Re-render slide 0 so the correct language shows immediately
  if (typeof updateSlide === "function") {
    updateSlide(typeof swiper !== "undefined" ? swiper.activeIndex : 0);
  }
})();
