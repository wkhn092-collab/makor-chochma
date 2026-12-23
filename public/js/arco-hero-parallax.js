/**
 * ARCO hero — one rAF loop (scroll dolly + mouse + idle).
 * Calibration locked from visual report: --word-size 15cqw, --word-top 19cqw, compact --fx 51%.
 */
(function () {
  "use strict";

  var MQ_FINE = "(pointer: fine)";
  var MQ_COMPACT = "(max-width: 767px), (max-aspect-ratio: 29/20)";
  var MQ_REDUCED = "(prefers-reduced-motion: reduce)";

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerp(a, b, t) {
    return (1 - t) * a + t * b;
  }

  function applyCalibration(root) {
    var compact = window.matchMedia(MQ_COMPACT).matches;
    if (compact) {
      root.style.setProperty("--fx", "51%");
      root.style.setProperty("--word-size", "30vw");
      root.style.setProperty("--word-top", "10cqw");
    } else {
      root.style.setProperty("--fx", "50%");
      root.style.setProperty("--word-size", "15cqw");
      root.style.setProperty("--word-top", "19cqw");
    }
    root.dataset.wordSize = getComputedStyle(root)
      .getPropertyValue("--word-size")
      .trim();
    root.dataset.wordTop = getComputedStyle(root)
      .getPropertyValue("--word-top")
      .trim();
    root.dataset.fx = getComputedStyle(root).getPropertyValue("--fx").trim();
  }

  function init(root) {
    if (!root || root.dataset.arcoReady === "1") return;
    root.dataset.arcoReady = "1";

    var runway = root.closest("[data-arco-runway]") || root.parentElement;
    var exterior = root.querySelector("[data-p='exterior']");
    var word = root.querySelector("[data-p='word']");
    var interior = root.querySelector("[data-p='interior']");
    var dust = root.querySelector("[data-p='dust']");
    var curtain = root.querySelector("[data-p='curtain']");
    var bloom = root.querySelector("[data-p='bloom']");
    var veil = root.querySelector("[data-p='veil']");
    var copy = root.querySelector("[data-arco-copy]");
    var specs = root.querySelector("[data-arco-specs]");
    var cta = root.querySelector("[data-arco-cta]");
    var burger = root.querySelector("[data-arco-burger]");
    var navLinks = root.querySelector("[data-arco-links]");

    var reduced = window.matchMedia(MQ_REDUCED).matches;
    if (reduced) {
      root.classList.add("is-reduced", "is-ready");
      if (runway) runway.style.height = "100svh";
    }

    applyCalibration(root);
    window.addEventListener("resize", function () {
      applyCalibration(root);
    });

    if (cta) {
      var setWarm = function () {
        root.classList.add("is-warm");
      };
      var clearWarm = function () {
        root.classList.remove("is-warm");
      };
      ["mouseenter", "focus"].forEach(function (evt) {
        cta.addEventListener(evt, setWarm);
      });
      ["mouseleave", "blur"].forEach(function (evt) {
        cta.addEventListener(evt, clearWarm);
      });
      cta.addEventListener(
        "touchstart",
        function () {
          setWarm();
        },
        { passive: true }
      );
      cta.addEventListener("touchend", function () {
        window.setTimeout(clearWarm, 400);
      });
      cta.addEventListener("touchcancel", clearWarm);
    }

    if (burger && navLinks) {
      burger.addEventListener("click", function () {
        var open = root.classList.toggle("is-nav-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    if (reduced) {
      if (exterior) {
        exterior.style.filter = "none";
        exterior.style.transform = "translate(0,0) scale(1.04)";
      }
      if (word) {
        word.style.transform = "translate(0,0) scale(1.04)";
        word.style.opacity = "1";
        word.style.backgroundPosition = "0px 0px";
      }
      if (interior) interior.style.transform = "translate(0,0) scale(1.02)";
      if (dust) {
        dust.style.transform = "translate(0,0) scale(1.05)";
        dust.style.opacity = "0.5";
      }
      if (curtain) curtain.style.transform = "translate(0,0) rotate(0deg)";
      if (bloom) bloom.style.opacity = "0.3";
      if (veil) veil.style.display = "none";
      return;
    }

    var sp = 0;
    var mx = 0;
    var my = 0;
    var tmx = 0;
    var tmy = 0;
    var warm = 0;
    var targetWarm = 0;
    var t0 = performance.now();
    var fine = window.matchMedia(MQ_FINE).matches;
    var compact = window.matchMedia(MQ_COMPACT).matches;
    var raf = 0;

    function onMove(e) {
      if (!fine || compact) return;
      tmx = (e.clientX / window.innerWidth) * 2 - 1;
      tmy = (e.clientY / window.innerHeight) * 2 - 1;
    }

    function scrollP() {
      if (!runway) return 0;
      var rh = runway.getBoundingClientRect().height;
      var ih = window.innerHeight;
      var max = Math.max(1, rh - ih);
      return clamp((window.scrollY || window.pageYOffset || 0) / max, 0, 1);
    }

    function tick(now) {
      var t = (now - t0) / 1000;
      var p = scrollP();
      sp += (p - sp) * 0.12;
      var e = easeInOutCubic(sp);

      compact = window.matchMedia(MQ_COMPACT).matches;
      fine = window.matchMedia(MQ_FINE).matches;

      if (fine && !compact) {
        mx = lerp(mx, tmx, 0.06);
        my = lerp(my, tmy, 0.06);
      } else {
        mx = lerp(mx, 0, 0.06);
        my = lerp(my, 0, 0.06);
      }

      targetWarm = root.classList.contains("is-warm") ? 1 : 0;
      warm = lerp(warm, targetWarm, 0.08);

      /* Intro: exterior blur + veil (then remove) */
      var extBlur = 14 * (1 - easeInOutCubic(clamp(t / 2.4, 0, 1)));
      if (exterior) {
        if (extBlur > 0.01) exterior.style.filter = "blur(" + extBlur + "px)";
        else {
          exterior.style.filter = "none";
          root.classList.add("is-ready");
        }
      }

      if (veil) {
        var veilOp = 0.92 * (1 - easeInOutCubic(clamp(t / 2.8, 0, 1)));
        if (veilOp > 0.01) veil.style.opacity = String(veilOp);
        else veil.style.display = "none";
      }

      var wordIntro = easeInOutCubic(clamp((t - 0.4) / 1.6, 0, 1));

      /* exterior */
      var ex = mx * 4;
      var ey = my * 3;
      var s = 1.04 + 0.08 * e;
      if (exterior) {
        exterior.style.transform =
          "translate(" + ex + "px, " + ey + "px) scale(" + s + ")";
      }

      /* word — frost registered to exterior */
      var wx = mx * -12;
      var wy = my * -7;
      if (word) {
        word.style.transform =
          "translate(" + wx + "px, " + wy + "px) scale(" + s + ")";
        word.style.opacity = String(wordIntro * (1 - 0.65 * e));
        word.style.backgroundPosition =
          (ex - wx) / s + "px " + (ey - wy) / s + "px";
      }

      /* interior */
      if (interior) {
        interior.style.transform =
          "translate(" +
          wx +
          "px, " +
          wy +
          "px) scale(" +
          (1.02 + 0.3 * e) +
          ")";
      }

      /* dust */
      if (dust) {
        dust.style.transform =
          "translate(" +
          (mx * -20 + Math.sin(t * 0.23) * 8) +
          "px, " +
          (my * -12 + Math.sin(t * 0.17) * 5) +
          "px) scale(" +
          (1.05 + 0.35 * e) +
          ")";
        dust.style.opacity = String(0.5 + 0.3 * e);
      }

      /* curtain — 30% of own width via % in translateX */
      if (curtain) {
        var cx = mx * -16;
        var cr = Math.sin(t * 0.7) * 0.9;
        curtain.style.transform =
          "translateX(calc(" + cx + "px - " + 30 * e + "%)) rotate(" + cr + "deg)";
      }

      /* bloom */
      if (bloom) {
        bloom.style.opacity = String(
          0.3 + 0.05 * Math.sin(t * 0.9) + 0.45 * e + 0.2 * warm
        );
      }

      /* UI fade while dolly runs */
      var uiP = clamp(sp / 0.35, 0, 1);
      var uiOp = 1 - uiP;
      var uiY = -24 * uiP;
      if (copy) {
        copy.style.opacity = String(uiOp);
        copy.style.transform = "translateY(" + uiY + "px)";
      }
      if (specs) {
        specs.style.opacity = String(uiOp);
        specs.style.transform = "translateY(" + uiY + "px)";
      }

      raf = window.requestAnimationFrame(tick);
    }

    function onMq() {
      fine = window.matchMedia(MQ_FINE).matches;
      compact = window.matchMedia(MQ_COMPACT).matches;
      if (!fine || compact) {
        tmx = 0;
        tmy = 0;
      }
      applyCalibration(root);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.matchMedia(MQ_FINE).addEventListener("change", onMq);
    window.matchMedia(MQ_COMPACT).addEventListener("change", onMq);
    raf = window.requestAnimationFrame(tick);

    root._arcoDestroy = function () {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }

  function boot() {
    document.querySelectorAll("[data-arco-hero]").forEach(init);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
