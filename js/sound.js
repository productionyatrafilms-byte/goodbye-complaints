(function () {
  var base = "./assets/audio/";
  var files = {
    pop: "pop.mp3",
    swiper: "swiper.mp3",
    topic: "topic.mp3",
    transition: "transistion-click.mp3",
    pranam: "pranam.mp3",
    English: "Eng.mpeg",
    Hindi: "Hin.mpeg",
    Gujrati: "Guj.mpeg",
  };
  var audios = {};
  var cutTimer = null;
  var lastAudio = null;

  Object.keys(files).forEach(function (name) {
    var audio = new Audio(base + files[name]);
    audio.preload = "auto";
    audios[name] = audio;
  });

  function stopAll(except) {
    clearTimeout(cutTimer);
    Object.keys(audios).forEach(function (key) {
      if (audios[key] !== except) {
        audios[key].pause();
        audios[key].currentTime = 0;
      }
    });
  }

  /* play one sound (the others stop); `limit` cuts it after that many ms */
  function play(name, limit) {
    var audio = audios[name];
    if (!audio) return null;
    stopAll(audio);
    audio.currentTime = 0;
    audio.play().catch(function () {});
    if (limit) {
      cutTimer = setTimeout(function () {
        audio.pause();
        audio.currentTime = 0;
      }, limit);
    }
    return audio;
  }

  /* let the sound be heard, then open the page */
  function goAfter(href, audio, wait) {
    var done = false;
    function go() {
      if (!done) {
        done = true;
        window.location.href = href;
      }
    }
    if (audio) audio.addEventListener("ended", go, { once: true });
    setTimeout(go, wait);
  }

  /* for the pages' own "go to another page" code: sound first, then leave */
  function nav(href, name) {
    var audio = play(name || "pop", name === "topic" ? 1000 : 0);
    goAfter(href, audio, 1000);
  }

  window.SiteSound = { play: play, goAfter: goAfter, nav: nav };

  function closest(el, selector) {
    return el && el.closest ? el.closest(selector) : null;
  }

  /* 1) capture phase: make the sound at once */
  document.addEventListener(
    "click",
    function (event) {
      var t = event.target;
      lastAudio = null;

      /* language buttons E / H / G (a label click also reaches its radio, so listen on the radio) */
      if (t.matches && t.matches("#language input")) {
        play(t.value);
        return;
      }

      /* slide arrows and the dots under the slider */
      if (closest(t, ".about-nav-btn, .about-dot")) {
        play("swiper");
        return;
      }

      /* the Pranam arrow on the last slide of "Instead" */
      if (closest(t, ".about-pranam")) {
        lastAudio = play("swiper");
        return;
      }

      /* the Enter button on the start screen */
      if (closest(t, "#enterBtn")) {
        play("transition");
        return;
      }

      /* the bus windows: 1 second of the topic sound (the page opens the topic by itself) */
      if (closest(t, ".bus-window")) {
        play("topic", 1000);
        return;
      }

      /* Pranam page: back says pop, the Home button stays silent */
      if (closest(t, ".pranam-back")) {
        lastAudio = play("pop");
        return;
      }
      if (closest(t, ".pranam-home")) {
        return;
      }

      /* home buttons */
      if (closest(t, ".home-btn")) {
        lastAudio = play("pop");
      }
    },
    true
  );

  /* 2) bubble phase: hold a link back until its sound has been heard,
        unless the page's own code already handled the click */
  document.addEventListener("click", function (event) {
    if (!lastAudio || event.defaultPrevented) return;
    var link = closest(event.target, "a[href]");
    var href = link && link.getAttribute("href");
    if (!href || href === "#") return;
    event.preventDefault();
    goAfter(link.href, lastAudio, 1000);
    lastAudio = null;
  });

  /* the Pranam page plays its sound when it opens */
  var loadSound = document.body && document.body.getAttribute("data-load-sound");
  if (loadSound && audios[loadSound]) {
    audios[loadSound].play().catch(function () {
      ["click", "keydown", "touchstart"].forEach(function (type) {
        document.addEventListener(
          type,
          function () {
            play(loadSound);
          },
          { once: true }
        );
      });
    });
  }
})();
