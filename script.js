/* ==========================================================
   এখানে নিজের মতো করে বদলে নিন (শুধু এই অংশটুকু)
   ========================================================== */
var CONFIG = {
  name: "তাসপিয়া হোসেন শান্তা", // যার জন্মদিন, তার নাম (ছবিতে ক্লিক করলে সুন্দর গ্লোয়িং অ্যানিমেশনে আসবে)
  from: "তোমার বন্ধুরা", // আপনার নাম, চিঠির শেষে দেখাবে
  eyebrow: "আজ একটা খুব বিশেষ দিন",
  subtitle: "একটা নতুন বছর, নতুন স্বপ্ন আর অনেক অনেক হাসি। এই ছোট্ট সারপ্রাইজটা শুধু তোমার জন্য।",

  // ১. ওপেনিং খাম (Welcome Envelope)
  welcomeTitle: "তোমার জন্য একটা চিঠি এসেছে",
  welcomeSub: "খামটিতে ট্যাপ করে ভেতরের সারপ্রাইজ দেখো",

  // ২. জন্মতারিখ (লাইভ বয়স ও মুহূর্তের কাউন্টারের জন্য: "YYYY-MM-DD" ফরম্যাটে দিন, না চাইলে খালি রাখুন "")
  birthDate: "2004-12-02",

  // ৩. মূল সারপ্রাইজ ছবি ("image" ফোল্ডারে ছবি রেখে নাম দিন)
  photo: "image/photo.jpeg",
  veilText: "ট্যাপ করে দেখো, তোমার জন্য একটা সারপ্রাইজ",
  photoCaption: "এই হাসিটা যেন সবসময় এমনই থাকে",

  // ৪. পোলারয়েড মেমোরি গ্যালারি ("image" ফোল্ডারে ৩-৬টি ছবি রাখুন, যেসব ছবি থাকবে না সেগুলো অটো হাইড থাকবে)
  memories: [
    { src: "image/frindswith.jpeg", caption: "সেরা এক সন্ধ্যা", date: "২০২৬" },
    { src: "image/foodwith.jpeg", caption: "অফুরন্ত খাবার", date: "২০২৬" },
    { src: "image/park.jpeg", caption: "মনে রাখার মতো দিন", date: "২০২৬" },
  ],

  // ৫. ছয়টা শুভকামনা, প্রতিটা একটা গিফট বক্সে থাকবে।
  // icon হতে পারে: heart, star, sun, smile, spark, leaf
  wishes: [
    { icon: "leaf", title: "সুস্থতা", text: "সারা বছর সুস্থ থাকো, মন ভালো থাকুক প্রতিটা দিন।" },
    { icon: "star", title: "স্বপ্ন", text: "মনের সব স্বপ্ন এক এক করে সত্যি হোক।" },
    { icon: "sun", title: "সাফল্য", text: "যে কাজেই হাত দাও, সাফল্য যেন তোমার পিছু না ছাড়ে।" },
    { icon: "heart", title: "ভালোবাসা", text: "চারপাশের মানুষগুলো তোমাকে ভালোবাসায় ভরিয়ে রাখুক।" },
    { icon: "smile", title: "আনন্দ", text: "ছোট ছোট জিনিসেও যেন খুঁজে পাও অনেক বড় আনন্দ।" },
    { icon: "spark", title: "জাদু", text: "তোমার প্রতিটা দিন হোক একটু একটু জাদুতে ভরা।" },
  ],

  // ৬. চিঠির প্রতিটা লাইন আলাদা অনুচ্ছেদ হিসেবে টাইপরাইটার অ্যানিমেশনে আসবে
  letter: [
    "হ্যাপি বার্থডে! আজকের দিনটা পুরোপুরি তোমার।",
    "সত্যি বলতে, তোমার মতো একজন মানুষকে বন্ধু হিসেবে পাওয়াটা আমার লাইফের অন্যতম সেরা একটা ব্যাপার। সচরাচর এসব কথা মুখে বলা হয় না, কিন্তু আজকের দিনে একটু তো বলাই যায়।",
    "আমাদের একসাথে কাটানো সময়, কোনো কারণ ছাড়াই হাসাহাসি, আর মন খারাপের দিনে পাশে থাকা... এই ছোট ছোট মুহূর্তগুলোই আমার কাছে অনেক দামি। তোমার সাথে থাকলে আলাদা করে কিছু ভাবতে হয় না, এটাই সবচেয়ে বড় শান্তি।",
    "আরেকটা বছর পেরিয়ে গেল, দেখতে দেখতে কত সময় চলে যাচ্ছে! তবে সময় যতই যাক, আমাদের পাগলামি আর এই বন্ডিংটা যেন ঠিক এমনই থাকে।",
    "জন্মদিনে খুব ফর্মাল কোনো উইশ করব না। শুধু চাই, তুমি যেভাবে থাকতে ভালোবাসো ঠিক সেভাবেই ভালো থাকো। তোমার সব প্ল্যান আর স্বপ্নগুলো যেন একে একে পূরণ হয়ে যায়।",
    "দিনটা খুব ভালোভাবে এনজয় করো। আর হ্যাঁ, ট্রিটটা কিন্তু বাকি থাকল! আমরা যেন সবসময় এমন ভালো বন্ধু হয়েই থাকতে পারি।",
  ],

  // ৭. অডিও গান ("audio" ফোল্ডারে MP3 রেখে নাম দিন, না দিলে মিউজিক-বক্স সুর বাজবে)
  music: "audio/song.mp3",
  musicTitle: "", // যেমন: "শুভ জন্মদিন — মিতু" বা আপনার পছন্দের গানের নাম
};
/* ========================================================== */

(function () {
  function boot() {
    var $ = function (id) {
      return document.getElementById(id);
    };
    // Force all animations ON even if OS/device has "Reduce Motion / Animation Off" enabled
    var raf =
      window.requestAnimationFrame ||
      window.webkitRequestAnimationFrame ||
      function (cb) {
        return setTimeout(function () {
          cb(Date.now());
        }, 16);
      };
    var finePointer = false;
    try {
      finePointer = !!(window.matchMedia && window.matchMedia("(pointer: fine)").matches);
    } catch (e) {}
    var isMobile = innerWidth < 600;
    var COLORS = ["#ff5fa2", "#ffcf6b", "#6aa5ff", "#b69cff", "#7be0a8", "#ff9f4a"];
    var GIFT = [
      ["#ff4f9a", "#ffa6cf"],
      ["#487eff", "#9ec1ff"],
      ["#8e5cff", "#c9b3ff"],
      ["#14bfa1", "#7debd7"],
      ["#ff8236", "#ffc38f"],
      ["#1fb0f5", "#93e0ff"],
    ];
    var ICONS = {
      heart: '<path d="M12 21s-7-4.4-9.3-9C1 8.6 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 5 23 8.6 21.3 12 19 16.6 12 21 12 21z"/>',
      star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
      smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.5 3 4 3s3-1 4-3M9 9.5h.01M15 9.5h.01"/>',
      spark: '<path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><path d="M19 17v4M17 19h4"/>',
      leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c3-4 6-7 10-9"/>',
    };
    var bn = function (n) {
      return String(n).replace(/\d/g, function (d) {
        return "০১২৩৪৫৬৭৮৯".charAt(d);
      });
    };

    /* ---------- Shared Lightweight Web Audio SFX Engine ---------- */
    var sfxCtx = null;
    function getSfxCtx() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!sfxCtx || sfxCtx.state === "closed") {
        sfxCtx = new AC();
      }
      if (sfxCtx.state === "suspended") {
        sfxCtx.resume().catch(function () {});
      }
      return sfxCtx;
    }

    function playLightSound(pitchStep) {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var now = ctx.currentTime;
      var bufLen = Math.floor(ctx.sampleRate * 0.16);
      var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < bufLen; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.35));
      }
      var noise = ctx.createBufferSource();
      noise.buffer = buf;

      var filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.15);
      filter.Q.value = 1.6;

      var nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.24, now + 0.02);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);

      var baseFreq = [587.33, 698.46, 880.0][pitchStep % 3] || 659.25;
      var osc = ctx.createOscillator();
      var osc2 = ctx.createOscillator();
      var oGain = ctx.createGain();
      osc.type = "sine";
      osc2.type = "triangle";
      osc.frequency.setValueAtTime(baseFreq, now + 0.03);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.28);
      osc2.frequency.setValueAtTime(baseFreq * 2, now + 0.03);

      oGain.gain.setValueAtTime(0.001, now + 0.02);
      oGain.gain.linearRampToValueAtTime(0.18, now + 0.05);
      oGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);

      osc.connect(oGain);
      osc2.connect(oGain);
      oGain.connect(ctx.destination);
      osc.start(now + 0.02);
      osc2.start(now + 0.02);
      osc.stop(now + 0.48);
      osc2.stop(now + 0.48);
    }

    function playBlowSound() {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var now = ctx.currentTime;
      var bufLen = Math.floor(ctx.sampleRate * 0.35);
      var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < bufLen; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      var noise = ctx.createBufferSource();
      noise.buffer = buf;

      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.exponentialRampToValueAtTime(220, now + 0.34);

      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.26, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    }

    function playChimeSound(step) {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var now = ctx.currentTime;
      var shift = step ? Math.pow(1.06, step % 6) : 1;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, idx) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = f * shift;
        var st = now + idx * 0.05;
        g.gain.setValueAtTime(0.001, st);
        g.gain.linearRampToValueAtTime(0.11, st + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0008, st + 0.36);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(st);
        o.stop(st + 0.38);
      });
    }

    /* ---------- Text Content Setup ---------- */
    document.title = "শুভ জন্মদিন";
    $("welcomeTitle").textContent = CONFIG.welcomeTitle || "তোমার জন্য একটা চিঠি এসেছে";
    $("welcomeSub").textContent = CONFIG.welcomeSub || "খামটিতে ট্যাপ করে ভেতরের সারপ্রাইজ দেখো";
    $("eyebrowText").textContent = CONFIG.eyebrow;
    $("subtitle").textContent = CONFIG.subtitle;
    $("endName").textContent = CONFIG.name;
    $("lto").textContent = "প্রিয় " + CONFIG.name + ",";
    $("lsig").textContent = CONFIG.from ? "— " + CONFIG.from : "";
    $("leTitle").textContent = "প্রিয় " + CONFIG.name + "-এর জন্য চিঠি";
    $("veilText").textContent = CONFIG.veilText;
    $("cap").textContent = CONFIG.photoCaption;
    $("heroMonogram").textContent = CONFIG.name;
    $("songTitle").textContent = CONFIG.musicTitle || "শুভ জন্মদিন — " + CONFIG.name;

    /* ---------- 1. WELCOME OPENING ENVELOPE ---------- */
    var welcomeOverlay = $("welcomeOverlay");
    var envOpened = false;
    function enterExperience() {
      if (envOpened) return;
      envOpened = true;
      welcomeOverlay.classList.add("opening");
      playChimeSound(1);

      setTimeout(function () {
        welcomeOverlay.classList.add("opened");
        document.body.classList.remove("locked");
        checkVisibleSections();
        burst(innerWidth * 0.5, innerHeight * 0.36, isMobile ? 34 : 52);
        setTimeout(function () {
          welcomeOverlay.hidden = true;
        }, 850);
      }, 480);
    }

    $("welcomeBtn").addEventListener("click", enterExperience);
    $("openEnvBtn").addEventListener("click", enterExperience);
    $("openEnvBtn").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterExperience();
      }
    });

    /* ---------- 3. LIVE AGE & MOMENTS COUNTER ---------- */
    if (CONFIG.birthDate) {
      var dob = new Date(CONFIG.birthDate + "T00:00:00");
      if (!isNaN(dob.getTime())) {
        $("ageSec").hidden = false;
        function updateAgeCounter() {
          var now = new Date();
          var years = now.getFullYear() - dob.getFullYear();
          var lastBday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
          if (now < lastBday) {
            years--;
            lastBday = new Date(now.getFullYear() - 1, dob.getMonth(), dob.getDate());
          }
          var diffMs = Math.max(0, now - lastBday);
          var totalSecs = Math.floor(diffMs / 1000);
          var days = Math.floor(totalSecs / 86400);
          var hours = Math.floor((totalSecs % 86400) / 3600);
          var mins = Math.floor((totalSecs % 3600) / 60);
          var secs = totalSecs % 60;

          $("ageYears").textContent = bn(Math.max(0, years));
          $("ageDays").textContent = bn(days);
          $("ageHours").textContent = bn(hours);
          $("ageMins").textContent = bn(mins);
          $("ageSecs").textContent = bn(secs);

          var totalLifeDays = Math.floor((now - dob) / 86400000);
          $("ageCaption").textContent = "পৃথিবীতে তোমার সুন্দর উপস্থিতির মোট " + bn(Math.max(0, totalLifeDays)) + "টি দিন পূর্ণ হলো ✨";
        }
        updateAgeCounter();
        setInterval(updateAgeCounter, 1000);
      }
    }

    /* ---------- 2. POLAROID MEMORY GALLERY & LIGHTBOX ---------- */
    var loadedMemories = 0;
    var tilts = ["-2.4deg", "1.8deg", "-1.6deg", "2.2deg", "-1.9deg", "1.5deg"];
    if (Array.isArray(CONFIG.memories) && CONFIG.memories.length) {
      CONFIG.memories.forEach(function (mem, idx) {
        if (!mem || !mem.src) return;
        var probe = new Image();
        probe.onload = function () {
          loadedMemories++;
          $("memSec").hidden = false;
          $("memDivider").hidden = false;

          var card = document.createElement("figure");
          card.className = "polaroid";
          card.tabIndex = 0;
          card.setAttribute("role", "button");
          card.setAttribute("aria-label", mem.caption || "স্মৃতির ছবি");
          card.style.setProperty("--tilt", tilts[idx % tilts.length]);
          card.innerHTML =
            '<div class="pol-img"><img src="' +
            mem.src +
            '" alt="" loading="lazy" decoding="async" /></div>' +
            '<figcaption class="pol-cap"><strong></strong><span></span></figcaption>';
          card.querySelector("strong").textContent = mem.caption || "";
          card.querySelector("span").textContent = mem.date || "";

          function openLb() {
            $("lbImg").src = mem.src;
            $("lbCap").textContent = mem.caption || "";
            $("lbDate").textContent = mem.date || "";
            $("lightbox").hidden = false;
            playChimeSound(idx);
          }
          card.addEventListener("click", openLb);
          card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLb();
            }
          });
          $("polaroids").appendChild(card);
        };
        probe.src = mem.src;
      });
    }

    $("lbClose").onclick = function () {
      $("lightbox").hidden = true;
    };
    $("lightbox").addEventListener("click", function (e) {
      if (e.target === $("lightbox")) $("lightbox").hidden = true;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !$("lightbox").hidden) {
        $("lightbox").hidden = true;
      }
    });

    /* ---------- 4. SKY LANTERN WISH LAUNCHER ---------- */
    $("lanternForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("lanternInput");
      var wishText = input.value.trim();
      if (!wishText) return;

      var lantern = document.createElement("div");
      lantern.className = "sky-lantern";
      lantern.style.setProperty("--lx", 20 + Math.random() * 60 + "%");
      lantern.style.setProperty("--sway", (Math.random() < 0.5 ? -1 : 1) * (22 + Math.random() * 28) + "px");
      lantern.innerHTML = '<div class="lantern-body"></div><span class="lantern-tag"></span>';
      lantern.querySelector(".lantern-tag").textContent = "“" + wishText + "”";
      $("lanternSky").appendChild(lantern);

      playChimeSound(4);
      $("lanternStatus").textContent = "✨ তোমার ইচ্ছে নিয়ে ফানুসটি আকাশে উড়ে যাচ্ছে...";
      input.value = "";

      setTimeout(function () {
        lantern.remove();
      }, 14500);
    });

    /* ---------- 5. SEALED LETTER ENVELOPE + TYPEWRITER ANIMATION ---------- */
    var letterOpened = false;
    function openSealedLetter() {
      if (letterOpened) return;
      letterOpened = true;
      var env = $("letterEnvelope");
      env.classList.add("opening");
      playChimeSound(2);

      setTimeout(function () {
        env.hidden = true;
        var card = $("letterCard");
        card.hidden = false;
        startTypewriter();
      }, 450);
    }

    function startTypewriter() {
      var bodyEl = $("lbody");
      bodyEl.innerHTML = "";
      var lines = CONFIG.letter || [];
      if (!lines.length) {
        lines.forEach(function (t) {
          var p = document.createElement("p");
          p.textContent = t;
          bodyEl.appendChild(p);
        });
        $("lsig").classList.add("shown");
        return;
      }

      var lineIdx = 0;
      var charIdx = 0;
      var currentP = null;
      var cursor = document.createElement("span");
      cursor.className = "type-cursor";

      function typeStep() {
        if (lineIdx >= lines.length) {
          cursor.remove();
          $("lsig").classList.add("shown");
          return;
        }
        if (charIdx === 0) {
          currentP = document.createElement("p");
          bodyEl.appendChild(currentP);
        }
        var lineStr = lines[lineIdx];
        charIdx++;
        currentP.textContent = lineStr.slice(0, charIdx);
        currentP.appendChild(cursor);

        if (charIdx >= lineStr.length) {
          lineIdx++;
          charIdx = 0;
          setTimeout(typeStep, 260);
        } else {
          setTimeout(typeStep, 28);
        }
      }
      typeStep();
    }

    $("letterEnvelope").addEventListener("click", openSealedLetter);
    $("letterEnvelope").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSealedLetter();
      }
    });

    /* ---------- Animated Glowing Name Reveal (Triggered on Image Click) ---------- */
    function showAnimatedName() {
      var stage = $("nameStage");
      var nm = $("nm"),
        parts = [],
        raw;
      try {
        raw = Array.from(new Intl.Segmenter("bn", { granularity: "grapheme" }).segment(CONFIG.name), function (s) {
          return s.segment;
        });
      } catch (e) {
        raw = CONFIG.name.split(/(\s+)/);
      }
      raw.forEach(function (p) {
        if (parts.length && /্$/.test(parts[parts.length - 1])) parts[parts.length - 1] += p;
        else parts.push(p);
      });

      nm.textContent = "";
      parts.forEach(function (p, n) {
        var s = document.createElement("span");
        s.className = "ch";
        s.style.setProperty("--i", n);
        s.textContent = p;
        nm.appendChild(s);
      });

      void stage.offsetWidth;
      stage.classList.add("visible");
      $("swoosh").classList.add("draw");
      document.title = "শুভ জন্মদিন, " + CONFIG.name;

      var spCount = isMobile ? 10 : 16;
      for (var k = 0; k < spCount; k++) {
        var sp = document.createElement("span");
        var ang = (k / spCount) * 6.283 + Math.random() * 0.3;
        var distX = Math.cos(ang) * (90 + Math.random() * 70);
        var distY = Math.sin(ang) * (34 + Math.random() * 34);
        sp.className = "name-sp";
        sp.style.setProperty("--dx", distX.toFixed(1) + "px");
        sp.style.setProperty("--dy", distY.toFixed(1) + "px");
        sp.style.background = COLORS[k % COLORS.length];
        stage.appendChild(sp);
        setTimeout(
          function (el) {
            el.remove();
          },
          1250,
          sp,
        );
      }

      setTimeout(function () {
        var r = nm.getBoundingClientRect();
        if (r.width > 0) {
          burst(r.left + r.width * 0.25, r.top + r.height / 2, isMobile ? 22 : 34);
          setTimeout(function () {
            burst(r.left + r.width * 0.75, r.top + r.height / 2, isMobile ? 22 : 34);
          }, 220);
        }
      }, 240);
    }

    /* ---------- rAF-Throttled Scroll Progress & Scroll Reveal ---------- */
    var progressBar = $("scrollProgress");
    var scrollTicking = false;
    function updateScroll() {
      scrollTicking = false;
      var max = document.documentElement.scrollHeight - innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    addEventListener(
      "scroll",
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          raf(updateScroll);
        }
      },
      { passive: true },
    );
    updateScroll();

    var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal-on-scroll"));
    function checkVisibleSections() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach(function (el) {
        if (el.hidden || el.classList.contains("in-view")) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
          el.classList.add("in-view");
        }
      });
    }
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
      );
      revealEls.forEach(function (el) {
        obs.observe(el);
      });
    }
    addEventListener("scroll", checkVisibleSections, { passive: true });
    addEventListener("resize", checkVisibleSections, { passive: true });
    setTimeout(checkVisibleSections, 120);

    /* ---------- Photo Handling + Subtle 3D Tilt on Desktop ---------- */
    var src = CONFIG.photo || "";
    var arch = $("arch"),
      heroImg = $("heroImg"),
      placeholderArt = $("placeholderArt"),
      revealed = false;

    if (src) {
      heroImg.onerror = function () {
        heroImg.hidden = true;
        placeholderArt.hidden = false;
        $("medal").hidden = true;
        $("heart").hidden = false;
      };
      heroImg.onload = function () {
        heroImg.hidden = false;
        placeholderArt.hidden = true;
        $("medalImg").src = src;
        $("medalImg").alt = "জন্মদিনের মানুষটির ছবি";
        $("medal").hidden = false;
        $("heart").hidden = true;
      };
      heroImg.src = src;
    }

    if (finePointer) {
      arch.addEventListener("pointermove", function (e) {
        var r = arch.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        arch.style.setProperty("--ry", (px * 10).toFixed(2) + "deg");
        arch.style.setProperty("--rx", (-py * 10).toFixed(2) + "deg");
      });
      arch.addEventListener("pointerleave", function () {
        arch.style.setProperty("--rx", "0deg");
        arch.style.setProperty("--ry", "0deg");
      });
    }

    function reveal() {
      if (revealed) return false;
      revealed = true;
      arch.classList.add("revealed");
      $("cap").classList.remove("dim");
      $("revealBurst").classList.add("pop");
      playChimeSound(2);
      showAnimatedName();
      var r = arch.getBoundingClientRect();
      confettiBurst(r.left + r.width / 2, Math.max(100, r.top + r.height * 0.35), isMobile ? 36 : 55);
      return true;
    }

    /* ---------- Optimized Animated Glowing Starfield ---------- */
    var sc = $("stars"),
      sx = sc.getContext("2d"),
      fx = $("fx"),
      fg = fx.getContext("2d"),
      stars = [],
      shooters = [],
      fxDpr = 1,
      pageHidden = false;

    document.addEventListener("visibilitychange", function () {
      pageHidden = document.hidden;
    });

    function fitCanvas(c, dprVal) {
      c.width = Math.floor(innerWidth * dprVal);
      c.height = Math.floor(innerHeight * dprVal);
      c.style.width = innerWidth + "px";
      c.style.height = innerHeight + "px";
    }

    function seedStars() {
      stars = [];
      var maxStars = innerWidth < 600 ? 60 : 115;
      var n = Math.min(maxStars, Math.round((innerWidth * innerHeight) / 13000));
      for (var i = 0; i < n; i++) {
        var isGlow = Math.random() < 0.24;
        stars.push({
          x: Math.random() * innerWidth,
          y: Math.random() * innerHeight,
          r: isGlow ? 1.3 + Math.random() * 1.1 : 0.45 + Math.random() * 1.1,
          p: Math.random() * 6.28,
          s: 0.6 + Math.random() * 1.7,
          g: isGlow,
          c: isGlow ? (Math.random() < 0.65 ? "#ffcf6b" : "#a8d8ff") : "#ffffff",
        });
      }
    }

    function spawnShooter() {
      shooters.push({
        x: Math.random() * innerWidth * 0.8 + innerWidth * 0.1,
        y: Math.random() * innerHeight * 0.3,
        vx: (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 3.5),
        vy: 3 + Math.random() * 2,
        life: 1,
      });
    }

    function drawStars(t) {
      sx.clearRect(0, 0, innerWidth, innerHeight);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var pulse = 0.25 + 0.75 * Math.abs(Math.sin(t * s.s + s.p));
        if (s.g) {
          sx.globalAlpha = pulse * 0.26;
          sx.fillStyle = s.c;
          sx.beginPath();
          sx.arc(s.x, s.y, s.r * 3.2, 0, 6.283);
          sx.fill();
        }
        sx.globalAlpha = pulse;
        sx.fillStyle = s.c;
        sx.beginPath();
        sx.arc(s.x, s.y, s.r, 0, 6.283);
        sx.fill();
      }
      if (Math.random() < 0.015 && shooters.length < 1) {
        spawnShooter();
      }
      shooters = shooters.filter(function (sh) {
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life -= 0.04;
        if (sh.life <= 0) return false;
        sx.globalAlpha = sh.life;
        sx.strokeStyle = "#ffebb0";
        sx.lineWidth = 1.6;
        sx.beginPath();
        sx.moveTo(sh.x, sh.y);
        sx.lineTo(sh.x - sh.vx * 6, sh.y - sh.vy * 6);
        sx.stroke();
        return true;
      });
      sx.globalAlpha = 1;
    }

    var resizeTimer = null;
    function resize() {
      isMobile = innerWidth < 600;
      fxDpr = isMobile ? 1 : Math.min(devicePixelRatio || 1, 1.5);
      fitCanvas(sc, 1);
      fitCanvas(fx, fxDpr);
      seedStars();
      drawStars(0);
    }
    resize();
    addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    var lastStarFrame = 0;
    (function loop(ms) {
      raf(loop);
      if (pageHidden) return;
      if (ms - lastStarFrame < 42) return;
      lastStarFrame = ms;
      drawStars(ms / 1000);
    })(0);

    /* ---------- Ambient & Celebration Balloons ---------- */
    var amb = $("ambient");
    var ambientCount = isMobile ? 4 : 6;
    for (var i = 0; i < ambientCount; i++) {
      var b = document.createElement("div");
      b.className = "bl";
      b.style.left = 8 + i * (84 / ambientCount) + "%";
      b.style.setProperty("--c", COLORS[i % COLORS.length]);
      b.style.setProperty("--w", 34 + Math.random() * 20 + "px");
      b.style.setProperty("--d", 22 + Math.random() * 12 + "s");
      b.style.setProperty("--x", (Math.random() - 0.5) * 70 + "px");
      b.style.setProperty("--o", -Math.random() * 26 + "s");
      amb.appendChild(b);
    }

    function release() {
      var count = isMobile ? 8 : 12;
      for (var k = 0; k < count; k++) {
        var e = document.createElement("div");
        e.className = "bl up";
        e.style.left = 4 + k * (92 / count) + "%";
        e.style.setProperty("--c", COLORS[k % COLORS.length]);
        e.style.setProperty("--w", 38 + Math.random() * 20 + "px");
        e.style.setProperty("--d", 5.8 + Math.random() * 3.5 + "s");
        e.style.setProperty("--x", (Math.random() - 0.5) * 90 + "px");
        e.style.setProperty("--o", Math.random() * 0.8 + "s");
        amb.appendChild(e);
        setTimeout(
          function (n) {
            n.remove();
          },
          10500,
          e,
        );
      }
    }

    /* ---------- Fireworks + Twirling Confetti Ribbons ---------- */
    var P = [],
      running = false;
    function kick() {
      if (!running) {
        running = true;
        raf(tick);
      }
    }

    function burst(x, y, customCount) {
      var c1 = COLORS[Math.floor(Math.random() * COLORS.length)],
        c2 = COLORS[Math.floor(Math.random() * COLORS.length)];
      var count = customCount || (isMobile ? 42 : 64);
      for (var n = 0; n < count; n++) {
        var a = Math.random() * 6.283,
          sp = 1.6 + Math.random() * 5.2;
        P.push({
          t: "spark",
          x: x,
          y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          l: 54 + Math.random() * 34,
          m: 88,
          c: n % 3 ? c1 : c2,
          r: 1.4 + Math.random() * 1.6,
        });
      }
      kick();
    }

    function confettiBurst(x, y, count) {
      var total = count || (isMobile ? 34 : 52);
      for (var n = 0; n < total; n++) {
        var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2,
          sp = 3 + Math.random() * 6.5;
        P.push({
          t: "conf",
          x: x,
          y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 1.2,
          rot: Math.random() * 6.28,
          vr: (Math.random() - 0.5) * 0.25,
          w: 6 + Math.random() * 4,
          h: 3.5 + Math.random() * 3,
          l: 90 + Math.random() * 45,
          m: 135,
          c: COLORS[n % COLORS.length],
        });
      }
      kick();
    }

    function tick() {
      if (pageHidden) {
        P = [];
        running = false;
        fg.clearRect(0, 0, fx.width, fx.height);
        return;
      }
      fg.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
      fg.clearRect(0, 0, innerWidth, innerHeight);
      P = P.filter(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.l--;
        var alpha = Math.max(p.l / p.m, 0);
        if (p.t === "conf") {
          p.vx *= 0.985;
          p.vy = p.vy * 0.985 + 0.12;
          p.rot += p.vr;
          fg.save();
          fg.globalAlpha = alpha;
          fg.translate(p.x, p.y);
          fg.rotate(p.rot);
          fg.fillStyle = p.c;
          fg.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          fg.restore();
        } else {
          p.vx *= 0.975;
          p.vy = p.vy * 0.975 + 0.08;
          fg.globalAlpha = alpha;
          fg.fillStyle = p.c;
          fg.beginPath();
          fg.arc(p.x, p.y, p.r, 0, 6.283);
          fg.fill();
        }
        return p.l > 0;
      });
      fg.globalAlpha = 1;
      if (P.length) {
        raf(tick);
      } else {
        running = false;
        fg.clearRect(0, 0, innerWidth, innerHeight);
      }
    }

    function celebrate(withBalloons) {
      var bursts = isMobile ? 4 : 6;
      for (var n = 0; n < bursts; n++) {
        setTimeout(function () {
          burst(innerWidth * (0.16 + Math.random() * 0.68), innerHeight * (0.16 + Math.random() * 0.38));
        }, n * 340);
      }
      confettiBurst(innerWidth * 0.5, innerHeight * 0.35, isMobile ? 32 : 50);
      if (withBalloons) release();
    }

    /* ---------- Audio Player (MP3 + Lush Music-Box Polyphonic Fallback) ---------- */
    var ac = null,
      timer = null,
      playing = false,
      audioEl = null,
      useSynth = false;

    var FREQ = {
      C4: 261.63,
      E4: 329.63,
      F4: 349.23,
      G4: 392.0,
      A4: 440.0,
      B4: 493.88,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      G5: 783.99,
    };

    var MELODY = [
      ["G4", 0.75, null],
      ["G4", 0.25, null],
      ["A4", 1.0, ["C4", "E4", "G4"]],
      ["G4", 1.0, null],
      ["C5", 1.0, ["C4", "E4", "G4"]],
      ["B4", 2.0, ["G4", "B4", "D5"]],
      ["G4", 0.75, null],
      ["G4", 0.25, null],
      ["A4", 1.0, ["G4", "B4", "D5"]],
      ["G4", 1.0, null],
      ["D5", 1.0, ["G4", "B4", "D5"]],
      ["C5", 2.0, ["C4", "E4", "G4"]],
      ["G4", 0.75, null],
      ["G4", 0.25, null],
      ["G5", 1.0, ["C4", "E4", "G4"]],
      ["E5", 1.0, null],
      ["C5", 1.0, ["F4", "A4", "C5"]],
      ["B4", 1.0, null],
      ["A4", 1.25, ["F4", "A4", "C5"]],
      ["F5", 0.75, null],
      ["F5", 0.25, null],
      ["E5", 1.0, ["C4", "E4", "G4"]],
      ["C5", 1.0, null],
      ["D5", 1.0, ["G4", "B4", "D5"]],
      ["C5", 2.2, ["C4", "E4", "G4"]],
    ];

    function updatePlayerUI() {
      var player = $("player");
      player.classList.toggle("playing", playing);
      $("playIco").textContent = playing ? "❚❚" : "▶";
      $("playerStatus").textContent = playing ? "এখন বাজছে" : "গান চালাও";
    }

    function stopMusic() {
      playing = false;
      clearTimeout(timer);
      if (ac) {
        try {
          ac.close();
        } catch (e) {}
        ac = null;
      }
      if (audioEl) audioEl.pause();
      updatePlayerUI();
    }

    function playBellNote(ctx, freq, startTime, duration, vol) {
      var osc1 = ctx.createOscillator();
      var osc2 = ctx.createOscillator();
      var gain = ctx.createGain();
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.value = freq;
      osc2.frequency.value = freq * 2;

      var subGain = ctx.createGain();
      subGain.gain.value = 0.14;

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(vol, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration * 1.35);

      osc1.connect(gain);
      osc2.connect(subGain);
      subGain.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration * 1.4);
      osc2.stop(startTime + duration * 1.4);
    }

    function playChord(ctx, notes, startTime, duration) {
      notes.forEach(function (n) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = FREQ[n] * 0.5;
        g.gain.setValueAtTime(0.0001, startTime);
        g.gain.linearRampToValueAtTime(0.045, startTime + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(startTime);
        o.stop(startTime + duration + 0.05);
      });
    }

    function startSynthMusic() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      playing = true;
      updatePlayerUI();
      var t = ac.currentTime + 0.06,
        beat = 0.48;
      MELODY.forEach(function (item) {
        var note = item[0],
          dur = item[1] * beat,
          chord = item[2];
        playBellNote(ac, FREQ[note], t, dur, 0.18);
        if (chord) playChord(ac, chord, t, dur * 2.2);
        t += dur;
      });
      timer = setTimeout(
        function () {
          if (playing) {
            try {
              ac.close();
            } catch (e) {}
            ac = null;
            startSynthMusic();
          }
        },
        (t - ac.currentTime) * 1000 + 800,
      );
    }

    function startMusic() {
      if (CONFIG.music && !useSynth) {
        if (!audioEl) {
          audioEl = new Audio(CONFIG.music);
          audioEl.loop = true;
          audioEl.onerror = function () {
            useSynth = true;
            if (playing) startSynthMusic();
          };
        }
        playing = true;
        updatePlayerUI();
        var p = audioEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            useSynth = true;
            startSynthMusic();
          });
        }
        return;
      }
      startSynthMusic();
    }

    $("music").onclick = function () {
      playing ? stopMusic() : startMusic();
    };

    /* ---------- Interactive Candles: Start OFF -> Click to Light -> Blow Out ---------- */
    var candles = Array.from(document.querySelectorAll(".candle"));
    var litStates = candles.map(function () {
      return false;
    });
    var hasLitOnce = false;

    function updateCakeUI(justAllLit, justBlownOut) {
      var litCount = litStates.filter(Boolean).length;
      var box = $("cakebox");
      box.classList.remove("lit-1", "lit-2", "lit-3");
      if (litCount > 0) box.classList.add("lit-" + litCount);

      if (litCount === candles.length) {
        $("status").textContent = "সবগুলো মোমবাতি জ্বলে উঠেছে! এবার চোখ বন্ধ করে ইচ্ছেটা ভেবে ফুঁ দাও ✨";
        $("blow").textContent = "💨 ফুঁ দিয়ে নিভান";
        if (justAllLit) {
          var cr = $("cake").getBoundingClientRect();
          confettiBurst(cr.left + cr.width / 2, cr.top + 36, isMobile ? 24 : 38);
        }
      } else if (litCount > 0) {
        var rem = candles.length - litCount;
        $("status").textContent = bn(litCount) + "টি মোমবাতি জ্বলছে — আর " + bn(rem) + "টি জ্বালাতে ক্লিক করো 🔥";
        $("blow").textContent = "🔥 সব মোমবাতি জ্বালান";
      } else if (justBlownOut) {
        $("status").textContent = "ইচ্ছেটা মনে মনে বলে ফেলো, সব পূরণ হোক 🎉";
        $("blow").textContent = "🔥 আবার জ্বালান";
        celebrate(true);
      } else {
        $("status").textContent = "মোমবাতিগুলো নেভানো আছে — ক্লিক করে আলো জ্বালাও 🕯️";
        $("blow").textContent = "🔥 মোমবাতি জ্বালান";
      }
    }

    function lightCandle(idx) {
      if (litStates[idx]) return;
      litStates[idx] = true;
      hasLitOnce = true;
      var el = candles[idx];
      el.classList.remove("smoking");
      el.classList.add("lit", "igniting");
      el.setAttribute("aria-label", "মোমবাতি নিভান");
      setTimeout(function () {
        el.classList.remove("igniting");
      }, 600);

      playLightSound(idx);
      var r = el.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + 28, isMobile ? 16 : 24);
      updateCakeUI(litStates.every(Boolean), false);
    }

    function blowCandle(idx) {
      if (!litStates[idx]) return;
      litStates[idx] = false;
      var el = candles[idx];
      el.classList.remove("lit", "igniting");
      el.classList.add("smoking");
      el.setAttribute("aria-label", "মোমবাতি জ্বালান");
      playBlowSound();
      updateCakeUI(
        false,
        litStates.every(function (v) {
          return !v;
        }) && hasLitOnce,
      );
    }

    candles.forEach(function (el, idx) {
      function handleToggle() {
        if (!litStates[idx]) lightCandle(idx);
        else blowCandle(idx);
      }
      el.addEventListener("click", handleToggle);
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggle();
        }
      });
    });

    $("blow").onclick = function () {
      var allLit = litStates.every(Boolean);
      if (!allLit) {
        var delay = 0;
        candles.forEach(function (_, idx) {
          if (!litStates[idx]) {
            setTimeout(function () {
              lightCandle(idx);
            }, delay);
            delay += 220;
          }
        });
      } else {
        playBlowSound();
        candles.forEach(function (el, idx) {
          litStates[idx] = false;
          el.classList.remove("lit", "igniting");
          el.classList.add("smoking");
          el.setAttribute("aria-label", "মোমবাতি জ্বালান");
        });
        updateCakeUI(false, true);
      }
    };

    /* ---------- Award-Winning Surprise Gift Boxes ---------- */
    var opened = 0,
      total = CONFIG.wishes.length;
    function progress() {
      $("prog").textContent = opened >= total ? "🎉 সবগুলো উপহার খুলে ফেলেছ!" : "খোলা হয়েছে " + bn(opened) + "/" + bn(total);
      $("progFill").style.width = (total > 0 ? (opened / total) * 100 : 0) + "%";
    }
    function sparkle(d) {
      var count = isMobile ? 12 : 16;
      for (var n = 0; n < count; n++) {
        var s = document.createElement("span"),
          a = (n / count) * 6.283 + Math.random() * 0.4,
          r = 66 + Math.random() * 74;
        s.className = "sp";
        s.style.setProperty("--dx", Math.cos(a) * r + "px");
        s.style.setProperty("--dy", Math.sin(a) * r - 42 + "px");
        s.style.background = COLORS[n % COLORS.length];
        d.appendChild(s);
        setTimeout(
          function (x) {
            x.remove();
          },
          980,
          s,
        );
      }
    }

    CONFIG.wishes.forEach(function (w, idx) {
      var c = GIFT[idx % GIFT.length],
        d = document.createElement("div");
      d.className = "gift";
      d.tabIndex = 0;
      d.setAttribute("role", "button");
      d.setAttribute("aria-pressed", "false");
      d.setAttribute("aria-label", "উপহার খুলুন: " + w.title);
      d.style.setProperty("--c", c[0]);
      d.style.setProperty("--c2", c[1]);
      d.style.setProperty("--dl", idx * 0.4 + "s");
      var badgeNum = "০" + bn(idx + 1);
      d.innerHTML =
        '<span class="g-num">' +
        badgeNum +
        "</span>" +
        '<div class="g-glow"></div>' +
        '<div class="g-beam"></div>' +
        '<div class="g-ring"></div>' +
        '<span class="g-mote m1"></span><span class="g-mote m2"></span><span class="g-mote m3"></span>' +
        '<div class="g-card"><div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">' +
        (ICONS[w.icon] || ICONS.star) +
        "</svg></div><h3></h3><p></p></div>" +
        '<div class="g-box"><div class="g-body"></div><div class="g-lid"><span class="bow"><b></b></span></div></div>' +
        '<span class="g-hint">✨ খুলতে ট্যাপ করো</span>';
      d.querySelector("h3").textContent = w.title;
      d.querySelector("p").textContent = w.text;

      var seen = false;
      function toggle() {
        if (seen) return;
        seen = true;
        opened++;
        progress();

        d.classList.add("charging");
        playChimeSound(idx);

        setTimeout(function () {
          d.classList.remove("charging");
          d.classList.add("open");
          d.setAttribute("aria-pressed", "true");
          sparkle(d);
          var rect = d.getBoundingClientRect();
          confettiBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.52, isMobile ? 16 : 24);
        }, 210);

        setTimeout(function () {
          sparkle(d);
          d.classList.add("done");
          d.tabIndex = -1;
          d.removeAttribute("role");
          d.setAttribute("aria-label", w.title);
          if (opened >= total) {
            setTimeout(function () {
              celebrate(true);
            }, 480);
          }
        }, 2050);
      }
      d.addEventListener("click", toggle);
      d.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
      $("gifts").appendChild(d);
    });
    progress();

    /* ---------- Hero & Closing Buttons ---------- */
    function openImageSurprise() {
      var justOpened = reveal();
      celebrate(true);
      if (justOpened && !playing) {
        startMusic();
      }
    }
    $("surprise").onclick = openImageSurprise;
    arch.onclick = openImageSurprise;
    $("again").onclick = function () {
      playChimeSound(3);
      celebrate(true);
    };
    $("toCake").onclick = function () {
      try {
        $("cakeSec").scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (e) {
        $("cakeSec").scrollIntoView(true);
      }
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
