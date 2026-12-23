/**
 * Solis hero — mouse + scroll parallax (transform only) + word calibration.
 * Outer .depth = this file; inner .pendulum = CSS sway.
 * .word parallax writes --wx/--wy only (never style.transform).
 */
(function () {
  "use strict";

  var LERP = 0.06;
  var MQ_FINE = "(pointer: fine)";
  var MQ_MOBILE = "(max-width: 767px)";
  var MQ_REDUCED = "(prefers-reduced-motion: reduce)";
  /* roof_y_pct from public/images/hero/_check/report.json */
  var ROOF_Y_PCT = 44.4;
  var ROOF_X_PCT = 77.0;

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function renderedRoofPct() {
    /* villa scale(1.02) about bottom → roof sits at 100 - (100 - roof_y) * 1.02 */
    return 100 - (100 - ROOF_Y_PCT) * 1.02;
  }

  function measureInk(word) {
    var probe = document.createElement("span");
    probe.style.cssText =
      "display:inline-block;width:0;height:0;overflow:hidden;vertical-align:baseline";
    word.appendChild(probe);
    var wordRect = word.getBoundingClientRect();
    var probeRect = probe.getBoundingClientRect();
    var baselineFromTop = probeRect.top - wordRect.top;
    word.removeChild(probe);

    var cs = window.getComputedStyle(word);
    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext("2d");
    var text = (word.textContent || "").replace(/\s+/g, "");
    ctx.font =
      cs.fontStyle +
      " " +
      cs.fontWeight +
      " " +
      cs.fontSize +
      " " +
      cs.fontFamily;
    var m = ctx.measureText(text);
    var ascent =
      m.actualBoundingBoxAscent != null ? m.actualBoundingBoxAscent : parseFloat(cs.fontSize) * 0.8;
    var descent =
      m.actualBoundingBoxDescent != null ? m.actualBoundingBoxDescent : parseFloat(cs.fontSize) * 0.2;
    return {
      inkH: ascent + descent,
      inkTop: baselineFromTop - ascent,
      width: wordRect.width,
    };
  }

  function calibrate(root, word) {
    var stage = root.querySelector(".solis-stage");
    var copy = root.querySelector(".solis-copy");
    var specs = root.querySelector(".solis-specs");
    var sub = root.querySelector(".solis-sub");
    if (!stage || !word) return;

    var mobile = window.matchMedia(MQ_MOBILE).matches;
    if (mobile) {
      var fx = clamp(ROOF_X_PCT, 15, 85);
      root.style.setProperty("--fx", fx + "%");
    }

    var stageW = stage.getBoundingClientRect().width;
    var viewW = window.innerWidth;
    var targetStage = stageW * 0.8; /* 10%..90% span */
    var maxView = viewW * 0.9;
    var target = Math.min(targetStage, maxView);

    if (mobile) {
      target = Math.min(viewW * 0.88, viewW * 0.9);
      root.style.setProperty("--word-size", "34vw");
    } else {
      root.style.setProperty("--word-size", "31cqw");
    }

    /* Solve font-size so word width ≈ target */
    word.style.setProperty("--wx", "0px");
    word.style.setProperty("--wy", "0px");
    var ink = measureInk(word);
    if (ink.width > 1) {
      var cur =
        parseFloat(getComputedStyle(word).fontSize) || 1;
      var next = cur * (target / ink.width);
      if (mobile) {
        var vw = (next / viewW) * 100;
        vw = clamp(vw, 26, 90);
        root.style.setProperty("--word-size", vw + "vw");
      } else {
        var cqw = (next / stageW) * 100;
        var maxCqwFromView = ((viewW * 0.9) / stageW) * 100;
        cqw = clamp(Math.min(cqw, maxCqwFromView), 26, 40);
        root.style.setProperty("--word-size", cqw + "cqw");
      }
    }

    /* --word-top so roof falls at 73% of ink height (mid of 68–78) */
    var roofY = (renderedRoofPct() / 100) * stage.getBoundingClientRect().height;
    var stageTop = stage.getBoundingClientRect().top;
    var roofDoc = stageTop + roofY;
    ink = measureInk(word);
    var wordTopDoc = word.getBoundingClientRect().top;
    var inkTopDoc = wordTopDoc + ink.inkTop;
    var desiredInkTop = roofDoc - 0.73 * ink.inkH;
    var heroTop = root.getBoundingClientRect().top;
    var stageH = stage.getBoundingClientRect().height;
    /* word top is % of stage; convert desired top within stage */
    var desiredWordTopInStage =
      desiredInkTop - stageTop - ink.inkTop;
    var wordTopPct = (desiredWordTopInStage / stageH) * 100;
    wordTopPct = clamp(wordTopPct, 4, 48);
    root.style.setProperty("--word-top", wordTopPct.toFixed(2) + "%");

    /* Collision vs headline block — solve for 28px gap */
    function gapOk() {
      if (!copy) return true;
      var wr = word.getBoundingClientRect();
      var cr = copy.getBoundingClientRect();
      if (cr.width < 2 || cr.height < 2) return true;
      var overlapX = !(wr.right < cr.left || wr.left > cr.right);
      var overlapY = !(wr.bottom < cr.top || wr.top > cr.bottom);
      if (overlapX && overlapY) return false;
      if (overlapX) {
        return cr.top - wr.bottom >= 28 || wr.top - cr.bottom >= 28;
      }
      return true;
    }

    var guard = 0;
    while (!gapOk() && guard < 8) {
      guard++;
      if (copy) {
        var bottom = parseFloat(getComputedStyle(copy).bottom) || 0;
        var heroH = root.getBoundingClientRect().height;
        var minBottom = heroH * 0.05;
        if (bottom > minBottom + 4) {
          copy.style.bottom = Math.max(minBottom, bottom - 12) + "px";
          continue;
        }
      }
      if (sub && getComputedStyle(sub).display !== "none" && !mobile) {
        sub.style.display = "none";
        continue;
      }
      var sizeStr = getComputedStyle(root).getPropertyValue("--word-size").trim();
      var sizeNum = parseFloat(sizeStr) || 26;
      if (sizeNum > 26.1) {
        var unit = sizeStr.replace(/[0-9.+-]/g, "") || "cqw";
        root.style.setProperty("--word-size", Math.max(26, sizeNum - 1.5) + unit);
        /* re-solve word-top after size change */
        ink = measureInk(word);
        roofY = (renderedRoofPct() / 100) * stage.getBoundingClientRect().height;
        stageTop = stage.getBoundingClientRect().top;
        roofDoc = stageTop + roofY;
        desiredInkTop = roofDoc - 0.73 * ink.inkH;
        stageH = stage.getBoundingClientRect().height;
        desiredWordTopInStage = desiredInkTop - stageTop - ink.inkTop;
        wordTopPct = clamp((desiredWordTopInStage / stageH) * 100, 4, 48);
        root.style.setProperty("--word-top", wordTopPct.toFixed(2) + "%");
        continue;
      }
      break;
    }

    /* Specs strip: hide if closer than 24px to copy */
    if (specs && copy && !mobile) {
      var sr = specs.getBoundingClientRect();
      var cr2 = copy.getBoundingClientRect();
      var touch =
        !(
          sr.right < cr2.left - 24 ||
          sr.left > cr2.right + 24 ||
          sr.bottom < cr2.top - 24 ||
          sr.top > cr2.bottom + 24
        );
      specs.style.display = touch ? "none" : "";
    }

    /* Branch must not hide >20% of the last letter — shrink width in 5% steps */
    var branchWrap = root.querySelector(".solis-branch-wrap");
    var lastLetter = word.querySelector("span:last-child");
    if (branchWrap && lastLetter) {
      branchWrap.style.width = "";
      var steps = 0;
      while (steps < 12) {
        var lr = lastLetter.getBoundingClientRect();
        var br = branchWrap.getBoundingClientRect();
        var ov = Math.max(
          0,
          Math.min(lr.right, br.right) - Math.max(lr.left, br.left)
        );
        var oh = Math.max(
          0,
          Math.min(lr.bottom, br.bottom) - Math.max(lr.top, br.top)
        );
        var cover = lr.width > 0 && oh > 0 ? ov / lr.width : 0;
        if (cover <= 0.2) break;
        var curW = br.width;
        if (curW < 120) break;
        branchWrap.style.width = curW * 0.95 + "px";
        steps++;
      }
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
    if (!root || root.dataset.solisReady === "1") return;
    root.dataset.solisReady = "1";

    var reduced = window.matchMedia(MQ_REDUCED).matches;
    var plate = root.querySelector("[data-p='plate']");
    var word = root.querySelector("[data-p='word']");
    var villa = root.querySelector("[data-p='villa']");
    var windows = root.querySelector("[data-p='windows']");
    var branch = root.querySelector("[data-p='branch']");
    var depth = root.querySelector("[data-p='key']");
    var pendulum = root.querySelector(".solis-pendulum");
    var ctaPrimary = root.querySelector("[data-solis-cta]");
    var burger = root.querySelector("[data-solis-burger]");
    var navLinks = root.querySelector("[data-solis-links]");

    function runCalibrate() {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          calibrate(root, word);
        });
      } else {
        calibrate(root, word);
      }
    }
    runCalibrate();
    window.addEventListener("resize", runCalibrate);

    if (reduced) {
      root.classList.add("is-lit", "is-reduced");
      root.style.setProperty("--lights", "1");
      root.style.setProperty("--hover", "0");
      return;
    }

    window.setTimeout(function () {
      root.classList.add("is-lit");
    }, 2800);

    if (pendulum) {
      window.setTimeout(function () {
        pendulum.classList.add("is-swaying");
      }, 4300);
    }

    if (ctaPrimary) {
      var warm = function () {
        root.classList.add("is-warm");
      };
      var cool = function () {
        root.classList.remove("is-warm");
      };
      ctaPrimary.addEventListener("mouseenter", warm);
      ctaPrimary.addEventListener("mouseleave", cool);
      ctaPrimary.addEventListener("focus", warm);
      ctaPrimary.addEventListener("blur", cool);
      ctaPrimary.addEventListener("touchstart", warm, { passive: true });
      ctaPrimary.addEventListener("touchend", function () {
        window.setTimeout(cool, 400);
      });
    }

    if (burger && navLinks) {
      burger.addEventListener("click", function () {
        var open = root.classList.toggle("is-nav-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    var nx = 0;
    var ny = 0;
    var tx = 0;
    var ty = 0;
    var scrollY = 0;
    var fine = window.matchMedia(MQ_FINE).matches;
    var mobile = window.matchMedia(MQ_MOBILE).matches;
    var raf = 0;

    function onMove(e) {
      if (!fine || mobile) return;
      var r = root.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height / 2;
      tx = clamp((e.clientX - cx) / (r.width / 2), -1, 1);
      ty = clamp((e.clientY - cy) / (r.height / 2), -1, 1);
    }

    function onScroll() {
      var h = root.offsetHeight || window.innerHeight;
      scrollY = clamp(window.scrollY || window.pageYOffset || 0, 0, h);
    }

    function apply() {
      var scrollK = mobile ? 0.5 : 1;
      var sy = scrollY;

      if (plate) {
        plate.style.transform =
          "translate(" +
          nx * 3 +
          "px," +
          (ny * 3 + sy * 0.45 * scrollK) +
          "px) scale(1.04)";
      }

      if (word) {
        word.style.setProperty("--wx", -nx * 8 + "px");
        word.style.setProperty("--wy", -ny * 8 + sy * 0.32 * scrollK + "px");
      }

      var v =
        "translate(" + nx * 12 + "px," + ny * 12 + "px) scale(1.02)";
      if (villa) villa.style.transform = v;
      if (windows) windows.style.transform = v;

      if (branch) {
        branch.style.transform =
          "translate(" +
          -nx * 26 +
          "px," +
          (-ny * 26 + sy * -0.25 * scrollK) +
          "px)";
      }

      if (depth) {
        depth.style.transform =
          "translate(" +
          -nx * 18 +
          "px," +
          (-ny * 18 + sy * -0.15 * scrollK) +
          "px)";
      }
    }

    function tick() {
      nx += (tx - nx) * LERP;
      ny += (ty - ny) * LERP;
      apply();
      raf = window.requestAnimationFrame(tick);
    }

    function onMq() {
      fine = window.matchMedia(MQ_FINE).matches;
      mobile = window.matchMedia(MQ_MOBILE).matches;
      if (!fine || mobile) {
        tx = 0;
        ty = 0;
      }
      runCalibrate();
    }

    root.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.matchMedia(MQ_FINE).addEventListener("change", onMq);
    window.matchMedia(MQ_MOBILE).addEventListener("change", onMq);
    onScroll();
    apply();
    raf = window.requestAnimationFrame(tick);

    root._solisDestroy = function () {
      window.cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", runCalibrate);
    };
  }

  function boot() {
    document.querySelectorAll("[data-solis-hero]").forEach(init);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
