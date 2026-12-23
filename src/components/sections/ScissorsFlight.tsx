"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import "./scissors-flight.css";

type Keyframe = {
  x: number;
  y: number;
  s: number;
  yaw: number;
  pitch: number;
  roll: number;
};

const DESKTOP: Keyframe[] = [
  { x: -0.02, y: -0.08, s: 1.05, yaw: 28, pitch: 8, roll: -6 },
  { x: -0.28, y: -0.02, s: 1.0, yaw: -18, pitch: 12, roll: 8 },
  { x: 0.24, y: -0.26, s: 1.08, yaw: 55, pitch: -8, roll: -10 },
  { x: -0.2, y: 0.04, s: 0.95, yaw: -35, pitch: 6, roll: 4 },
  { x: 0.04, y: -0.06, s: 0.9, yaw: 12, pitch: 4, roll: 0 },
];

const MOBILE: Keyframe[] = [
  { x: 0.06, y: -0.02, s: 0.78, yaw: 28, pitch: 8, roll: -6 },
  { x: 0.12, y: 0.1, s: 0.82, yaw: -18, pitch: 12, roll: 8 },
  { x: 0.18, y: -0.18, s: 0.76, yaw: 55, pitch: -8, roll: -10 },
  { x: 0.22, y: 0.16, s: 0.72, yaw: -35, pitch: 6, roll: 4 },
  { x: 0.02, y: 0.08, s: 0.7, yaw: 12, pitch: 4, roll: 0 },
];

function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpAngle(a: number, b: number, t: number) {
  const d = ((b - a + 540) % 360) - 180;
  return a + d * t;
}

function targetAt(p: number, keys: Keyframe[]) {
  const clamped = Math.max(0, Math.min(keys.length - 1, Number.isFinite(p) ? p : 0));
  const i = Math.min(keys.length - 2, Math.floor(clamped));
  const f = clamped - i;
  const t = ease(Math.max(0, Math.min(1, (f - 0.12) / 0.76)));
  const a = keys[i];
  const b = keys[i + 1];
  const dive = Math.sin(t * Math.PI) * -0.22;
  const moving = Math.sin(t * Math.PI);
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t) + dive,
    s: lerp(a.s, b.s, t) * (1 + moving * 0.12),
    yaw: lerpAngle(a.yaw, b.yaw, t),
    pitch: lerp(a.pitch, b.pitch, t),
    roll: lerp(a.roll, b.roll, t),
    moving,
  };
}

/**
 * Scroll-driven 3D scissors flight — Melli-bee architecture, barbershop only.
 * Preview: /demo/macro-services
 */
export function ScissorsFlight() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const main = mainRef.current;
    if (!canvas || !main) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sections = Array.from(main.querySelectorAll<HTMLElement>("section"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.3 },
    );
    sections.forEach((s) => io.observe(s));

    const onScrollUi = () => {
      const vh = window.innerHeight || 1;
      main.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const sec = el.closest("section");
        if (!sec) return;
        const p = -sec.getBoundingClientRect().top / vh;
        const speed = Number(el.dataset.speed || 0);
        const rot = Number(el.dataset.rot || 0);
        el.style.transform = `translate3d(0, ${p * speed * vh}px, 0) rotate(${p * rot}deg)`;
      });

      const y = vh * 0.06;
      let theme = "light";
      for (const sec of sections) {
        const r = sec.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) {
          theme = sec.dataset.theme || "light";
          break;
        }
      }
      document.body.classList.toggle("on-dark", theme === "dark");
    };
    window.addEventListener("scroll", onScrollUi, { passive: true });
    onScrollUi();

    /* ——— three.js ——— */
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    scene.add(new THREE.HemisphereLight(0xfff4e6, 0x2a1a08, 1.15));
    const key = new THREE.DirectionalLight(0xffe2a8, 2.4);
    key.position.set(3, 5, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xd4af37, 1.6);
    fill.position.set(-5, 2, -4);
    scene.add(fill);

    const flight = new THREE.Group();
    const toolRoot = new THREE.Group();
    const holder = new THREE.Group();
    toolRoot.add(holder);
    flight.add(toolRoot);
    scene.add(flight);

    let modelReady = false;
    const clock = new THREE.Clock();
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const cur = { x: 0, y: 0, s: 1, yaw: 28, pitch: 8, roll: -6, moving: 0 };
    let prevX = 0;
    let prevY = 0;
    let bladePhase = 0;

    const loader = new GLTFLoader();
    loader.load(
      "/models/scissors.glb",
      (gltf) => {
        const model = gltf.scene;
        model.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.frustumCulled = false;
            const mat = mesh.material as THREE.MeshStandardMaterial;
            if (mat && "envMapIntensity" in mat) mat.envMapIntensity = 0.85;
          }
        });
        holder.add(model);

        const box = new THREE.Box3().setFromObject(holder);
        const size = new THREE.Vector3();
        box.getSize(size);
        const max = Math.max(size.x, size.y, size.z) || 1;
        model.scale.setScalar(1 / max);
        box.setFromObject(holder);
        const center = new THREE.Vector3();
        box.getCenter(center);
        model.position.sub(center);

        /* Subtle open/close if hierarchy has two blade-like children */
        modelReady = true;
        canvas.classList.add("ready");
        document.body.classList.add("loaded");
        document.getElementById("scissors-loader")?.classList.add("done");
      },
      undefined,
      () => {
        document.body.classList.add("loaded");
        document.getElementById("scissors-loader")?.classList.add("done");
      },
    );

    const fallbackTimer = window.setTimeout(() => {
      document.body.classList.add("loaded");
      document.getElementById("scissors-loader")?.classList.add("done");
    }, 2500);

    const onPointer = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const vh = window.innerHeight || 1;
      const keys = window.innerWidth < 760 ? MOBILE : DESKTOP;
      const p = window.scrollY / vh;
      const target = reduce
        ? { ...keys[0], moving: 0 }
        : targetAt(p, keys);

      const k = 1 - Math.exp(-dt * 3.2);
      const ky = 1 - Math.exp(-dt * 2.6);
      cur.x = lerp(cur.x, target.x, k);
      cur.y = lerp(cur.y, target.y, k);
      cur.s = lerp(cur.s, target.s, k);
      cur.pitch = lerp(cur.pitch, target.pitch, k);
      cur.roll = lerp(cur.roll, target.roll, k);
      cur.yaw = lerpAngle(cur.yaw, target.yaw, ky);
      cur.moving = target.moving;

      const vx = (cur.x - prevX) / Math.max(dt, 0.001);
      const vy = (cur.y - prevY) / Math.max(dt, 0.001);
      prevX = cur.x;
      prevY = cur.y;

      const mk = 1 - Math.exp(-dt * 2);
      mouse.sx = lerp(mouse.sx, mouse.x, mk);
      mouse.sy = lerp(mouse.sy, mouse.y, mk);

      const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const halfW = halfH * camera.aspect;
      const hover = Math.sin(t * 2.1) * 0.045 + Math.sin(t * 3.7) * 0.015;

      flight.position.set(
        cur.x * halfW + Math.sin(t * 1.3) * 0.04 + mouse.sx * 0.12,
        cur.y * halfH + hover * halfH * 0.5 + mouse.sy * 0.08,
        Math.sin(t * 0.9) * 0.15,
      );
      flight.scale.setScalar(halfH * 2 * 0.32 * cur.s);
      flight.rotation.set(0, -THREE.MathUtils.degToRad(cur.yaw + mouse.sx * 12), 0);

      const pitch =
        cur.pitch -
        THREE.MathUtils.clamp(vy * 22, -28, 28) +
        Math.sin(t * 2.1 + 1) * 3 +
        mouse.sy * 6;
      const roll =
        cur.roll +
        THREE.MathUtils.clamp(vx * 18, -30, 30) +
        Math.sin(t * 1.7) * 4;
      toolRoot.rotation.set(
        THREE.MathUtils.degToRad(roll),
        0,
        THREE.MathUtils.degToRad(pitch),
        "YZX",
      );

      /* Soft blade shimmer — rotate whole tool slightly as if snipping mid-air */
      bladePhase += dt * (2.2 + cur.moving * 4);
      holder.rotation.z = Math.sin(bladePhase) * 0.08;

      if (modelReady) renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", onScrollUi);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      io.disconnect();
      document.body.classList.remove("on-dark", "loaded");
      pmrem.dispose();
      renderer.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry?.dispose();
          const mat = mesh.material;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat?.dispose();
        }
      });
    };
  }, []);

  return (
    <>
      <div className="scissors-loader" id="scissors-loader" aria-hidden="true">
        <div className="scissors-loader__mark" />
      </div>

      <canvas id="scissors-canvas" ref={canvasRef} aria-hidden="true" />

      <main ref={mainRef} className="scissors-main">
        <section
          className="sc-hero"
          id="top"
          data-theme="dark"
          aria-label="Luxe craft intro"
        >
          <img
            className="sc-deco sc-deco--steam"
            data-speed="-0.15"
            src="/images/services/steam.jpg"
            alt=""
            aria-hidden="true"
            draggable={false}
          />
          <h1 data-speed="0.45">
            <span className="line">
              <span>Mastery in</span>
            </span>
            <span className="line">
              <span>Every Detail</span>
            </span>
          </h1>
          <div className="sc-hero__side">
            <p>Traditional grooming. Modern sanctuary. Watch the steel fly.</p>
            <a className="sc-join" href="#craft">
              Explore the craft
            </a>
          </div>
          <img
            className="sc-deco sc-deco--tool"
            data-speed="-0.22"
            data-rot="6"
            src="/images/services/tool.png"
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        </section>

        <section className="sc-s1" id="craft" data-theme="dark">
          <div
            className="sc-surface"
            style={{ backgroundImage: "url(/images/luxe/tools.jpg)" }}
            aria-hidden="true"
          />
          <div className="num reveal">01</div>
          <div className="text">
            <h2 className="title reveal d1">
              The cut
              <br />
              begins
              <br />
              mid-air
            </h2>
            <p className="copy reveal d2">
              Japanese steel, warm towels, and a chair that has heard every
              story. Scroll — the scissors follow you through the atelier.
            </p>
          </div>
        </section>

        <section className="sc-s2" id="shave" data-theme="dark">
          <div
            className="sc-surface sc-surface--dim"
            style={{ backgroundImage: "url(/images/luxe/shave.jpg)" }}
            aria-hidden="true"
          />
          <div className="text">
            <div className="num reveal">02</div>
            <h2 className="title reveal d1">
              Hot towel
              <br />
              ritual
            </h2>
            <p className="copy reveal d2">
              Steam softens the grain. The blade waits. When you arrive, the
              room already knows your name.
            </p>
          </div>
          <img
            className="sc-deco sc-deco--steam2"
            data-speed="0.2"
            src="/images/services/steam.jpg"
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        </section>

        <section className="sc-s3" id="beard" data-theme="dark">
          <div
            className="sc-surface sc-surface--dim"
            style={{ backgroundImage: "url(/images/luxe/beard.jpg)" }}
            aria-hidden="true"
          />
          <div className="text">
            <div className="num reveal">03</div>
            <h2 className="title reveal d1">
              Beard
              <br />
              sculpting
            </h2>
            <p className="copy reveal d2">
              Line, shape, soft edge. Gold light on black marble — the same
              tools your grandfather trusted, sharpened for today.
            </p>
          </div>
        </section>

        <section className="sc-foot" id="book" data-theme="dark">
          <div className="cta">
            <h2 className="title reveal">Ready for the chair?</h2>
            <a className="sc-join reveal d1" href="#top">
              Book appointment
            </a>
          </div>
          <div className="brand reveal">
            <strong>LUXE</strong>
            <span>Barber atelier · Est. 2026</span>
          </div>
        </section>
      </main>

    </>
  );
}

export default ScissorsFlight;
