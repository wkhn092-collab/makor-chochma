"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import "./luxe-experience.css";

type KF = {
  x: number;
  y: number;
  s: number;
  yaw: number;
  pitch: number;
  roll: number;
  opacity: number;
};

/** Standing scissors (blades up) — gentle yaw so they stay upright on camera */
const HERO_DESKTOP: KF[] = [
  { x: 0.26, y: -0.04, s: 1.85, yaw: 6, pitch: 2, roll: -2, opacity: 1 },
  { x: -0.28, y: 0.02, s: 2.05, yaw: -10, pitch: 4, roll: 4, opacity: 1 },
  { x: 0.24, y: -0.18, s: 2.2, yaw: 12, pitch: -4, roll: -6, opacity: 1 },
  { x: -0.16, y: 0.08, s: 1.75, yaw: -8, pitch: 3, roll: 3, opacity: 1 },
  { x: 0.2, y: 0.0, s: 1.55, yaw: 8, pitch: 2, roll: -2, opacity: 1 },
];

const HERO_MOBILE: KF[] = [
  { x: 0.12, y: 0.02, s: 1.35, yaw: 6, pitch: 2, roll: -2, opacity: 1 },
  { x: -0.1, y: 0.1, s: 1.5, yaw: -10, pitch: 4, roll: 4, opacity: 1 },
  { x: 0.14, y: -0.12, s: 1.65, yaw: 12, pitch: -4, roll: -6, opacity: 1 },
  { x: -0.06, y: 0.12, s: 1.35, yaw: -8, pitch: 3, roll: 3, opacity: 1 },
  { x: 0.1, y: 0.06, s: 1.2, yaw: 8, pitch: 2, roll: -2, opacity: 1 },
];

/** Mosaic pocket → crafts → vanish into finale frame */
const STORY_DESKTOP: KF[] = [
  { x: 0.26, y: 0.0, s: 1.55, yaw: 8, pitch: 2, roll: -2, opacity: 1 },
  { x: 0.08, y: -0.04, s: 2.25, yaw: -6, pitch: 4, roll: 4, opacity: 1 },
  { x: -0.04, y: -0.02, s: 2.55, yaw: 10, pitch: 3, roll: -4, opacity: 1 },
  { x: 0.12, y: -0.06, s: 2.15, yaw: -4, pitch: 2, roll: 3, opacity: 1 },
  { x: 0.02, y: 0.06, s: 0.32, yaw: 6, pitch: 1, roll: 0, opacity: 0 },
];

const STORY_MOBILE: KF[] = [
  { x: 0.08, y: 0.1, s: 1.2, yaw: 8, pitch: 2, roll: -2, opacity: 1 },
  { x: 0.02, y: 0.0, s: 1.75, yaw: -6, pitch: 4, roll: 4, opacity: 1 },
  { x: -0.02, y: -0.02, s: 2.0, yaw: 10, pitch: 3, roll: -4, opacity: 1 },
  { x: 0.04, y: 0.02, s: 1.6, yaw: -4, pitch: 2, roll: 3, opacity: 1 },
  { x: 0.0, y: 0.1, s: 0.26, yaw: 6, pitch: 1, roll: 0, opacity: 0 },
];

/** Split single-mesh scissors into L/R halves so blades can open. */
function splitBlades(source: THREE.Mesh) {
  const base = source.geometry.index
    ? source.geometry.toNonIndexed()
    : source.geometry.clone();
  const pos = base.attributes.position as THREE.BufferAttribute;
  const nor = base.attributes.normal as THREE.BufferAttribute | undefined;
  const uv = base.attributes.uv as THREE.BufferAttribute | undefined;

  const pack = (side: "left" | "right") => {
    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    for (let i = 0; i < pos.count; i += 3) {
      const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const take = side === "left" ? cx < 0.002 : cx >= -0.002;
      if (!take) continue;
      for (let k = 0; k < 3; k++) {
        const vi = i + k;
        positions.push(pos.getX(vi), pos.getY(vi), pos.getZ(vi));
        if (nor) normals.push(nor.getX(vi), nor.getY(vi), nor.getZ(vi));
        if (uv) uvs.push(uv.getX(vi), uv.getY(vi));
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    if (normals.length) {
      g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    } else {
      g.computeVertexNormals();
    }
    if (uvs.length) g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    return g;
  };

  const mat = (source.material as THREE.Material).clone();
  const left = new THREE.Mesh(pack("left"), mat);
  const right = new THREE.Mesh(pack("right"), mat.clone());
  left.frustumCulled = false;
  right.frustumCulled = false;
  return { left, right };
}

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
function targetAt(p: number, keys: KF[]) {
  const clamped = Math.max(0, Math.min(keys.length - 1, Number.isFinite(p) ? p : 0));
  const i = Math.min(keys.length - 2, Math.floor(clamped));
  const f = clamped - i;
  const t = ease(Math.max(0, Math.min(1, (f - 0.1) / 0.8)));
  const a = keys[i];
  const b = keys[i + 1];
  const dive = Math.sin(t * Math.PI) * -0.22;
  const moving = Math.sin(t * Math.PI);
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t) + dive,
    s: lerp(a.s, b.s, t) * (1 + moving * 0.14),
    yaw: lerpAngle(a.yaw, b.yaw, t),
    pitch: lerp(a.pitch, b.pitch, t),
    roll: lerp(a.roll, b.roll, t),
    opacity: lerp(a.opacity, b.opacity, t),
    moving,
  };
}

/**
 * Full-page 3D scissors: wild hero flight → mosaic pocket → craft → vanish.
 */
export function LuxeScissors() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.65;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    scene.add(new THREE.HemisphereLight(0xfff6ea, 0x1a2a44, 1.8));
    const key = new THREE.DirectionalLight(0xfff0d0, 4.0);
    key.position.set(4, 6, 5);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xc9a66b, 3.0);
    fill.position.set(-5, 3, -2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 2.3);
    rim.position.set(-2, 1, 6);
    scene.add(rim);

    const flight = new THREE.Group();
    const toolRoot = new THREE.Group();
    const holder = new THREE.Group();
    const bladeL = new THREE.Group();
    const bladeR = new THREE.Group();
    holder.add(bladeL, bladeR);
    toolRoot.add(holder);
    flight.add(toolRoot);
    scene.add(flight);

    let modelReady = false;
    const clock = new THREE.Clock();
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const cur = {
      x: 0.26,
      y: -0.04,
      s: 1.85,
      yaw: 6,
      pitch: 2,
      roll: -2,
      opacity: 1,
      moving: 0,
    };
    let prevX = cur.x;
    let prevY = cur.y;
    let blade = 0;
    let snip = 0;

    new GLTFLoader().load(
      "/models/scissors.glb",
      (gltf) => {
        const model = gltf.scene;
        const meshRef: { current: THREE.Mesh | null } = { current: null };
        model.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          mesh.frustumCulled = false;
          meshRef.current = mesh;
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          mats.forEach((m) => {
            const mat = m as THREE.MeshStandardMaterial;
            if (!mat || !("envMapIntensity" in mat)) return;
            mat.envMapIntensity = 1.7;
            mat.metalness = Math.max(mat.metalness ?? 0.6, 0.94);
            mat.roughness = Math.min(mat.roughness ?? 0.35, 0.16);
            mat.needsUpdate = true;
          });
        });

        /* Normalize to unit size, standing upright (native Y = long axis) */
        const box0 = new THREE.Box3().setFromObject(model);
        const size0 = new THREE.Vector3();
        box0.getSize(size0);
        const norm = 1 / Math.max(size0.x, size0.y, size0.z, 1);
        model.scale.setScalar(norm);
        box0.setFromObject(model);
        const c0 = new THREE.Vector3();
        box0.getCenter(c0);
        model.position.sub(c0);

        const sourceMesh = meshRef.current;
        if (sourceMesh) {
          /* Bake world matrix into a temp mesh then split for snip */
          model.updateMatrixWorld(true);
          const baked = sourceMesh.clone();
          baked.geometry = sourceMesh.geometry.clone();
          baked.geometry.applyMatrix4(sourceMesh.matrixWorld);
          baked.position.set(0, 0, 0);
          baked.rotation.set(0, 0, 0);
          baked.scale.set(1, 1, 1);
          const { left, right } = splitBlades(baked);
          bladeL.add(left);
          bladeR.add(right);
        } else {
          holder.add(model);
        }

        modelReady = true;
        canvas.classList.add("ready");
      },
      undefined,
      () => canvas.classList.add("ready"),
    );

    const onPointer = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const resolveTarget = () => {
      const mobile = window.innerWidth < 760;
      const heroKeys = mobile ? HERO_MOBILE : HERO_DESKTOP;
      const storyKeys = mobile ? STORY_MOBILE : STORY_DESKTOP;
      const hero = document.querySelector<HTMLElement>("[data-luxe-hero]");

      if (hero) {
        const total = Math.max(hero.offsetHeight - window.innerHeight, 1);
        const scrolled = -hero.getBoundingClientRect().top;
        if (scrolled < total * 0.98) {
          const hp = Math.max(0, Math.min(1, scrolled / total));
          return reduce
            ? { ...heroKeys[0], moving: 0 }
            : targetAt(hp * (heroKeys.length - 1), heroKeys);
        }
      }

      const beats = Array.from(
        document.querySelectorAll<HTMLElement>("[data-scissors-beat]"),
      );
      if (beats.length < 2) {
        return { ...storyKeys[0], moving: 0 };
      }
      const first = beats[0].getBoundingClientRect();
      const last = beats[beats.length - 1].getBoundingClientRect();
      const start = first.top + window.scrollY;
      const end = last.top + window.scrollY + last.height - window.innerHeight;
      const total = Math.max(end - start, 1);
      const scrolled = window.scrollY - start;
      const sp = Math.max(0, Math.min(1, scrolled / total));
      return reduce
        ? { ...storyKeys[0], moving: 0 }
        : targetAt(sp * (storyKeys.length - 1), storyKeys);
    };

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const target = resolveTarget();

      const k = 1 - Math.exp(-dt * 3.8);
      const ky = 1 - Math.exp(-dt * 3.0);
      cur.x = lerp(cur.x, target.x, k);
      cur.y = lerp(cur.y, target.y, k);
      cur.s = lerp(cur.s, target.s, k);
      cur.pitch = lerp(cur.pitch, target.pitch, k);
      cur.roll = lerp(cur.roll, target.roll, k);
      cur.opacity = lerp(cur.opacity, target.opacity, k);
      cur.yaw = lerpAngle(cur.yaw, target.yaw, ky);
      cur.moving = target.moving;

      const vx = (cur.x - prevX) / Math.max(dt, 0.001);
      const vy = (cur.y - prevY) / Math.max(dt, 0.001);
      prevX = cur.x;
      prevY = cur.y;

      const mk = 1 - Math.exp(-dt * 2.2);
      mouse.sx = lerp(mouse.sx, mouse.x, mk);
      mouse.sy = lerp(mouse.sy, mouse.y, mk);

      const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const halfW = halfH * camera.aspect;
      const hover = Math.sin(t * 2.4) * 0.04 + Math.sin(t * 3.8) * 0.015;

      flight.position.set(
        cur.x * halfW + Math.sin(t * 1.35) * 0.04 + mouse.sx * 0.12,
        cur.y * halfH + hover * halfH * 0.5 + mouse.sy * 0.08,
        Math.sin(t * 0.9) * 0.16,
      );
      flight.scale.setScalar(halfH * 2 * 0.92 * cur.s);
      /* Keep upright: slight turn only — blades stay vertical */
      flight.rotation.set(
        0,
        -THREE.MathUtils.degToRad(cur.yaw + mouse.sx * 6),
        0,
      );
      flight.visible = cur.opacity > 0.02;

      const pitch =
        cur.pitch -
        THREE.MathUtils.clamp(vy * 12, -14, 14) +
        Math.sin(t * 2.0 + 1) * 1.5 +
        mouse.sy * 3;
      const roll =
        cur.roll +
        THREE.MathUtils.clamp(vx * 10, -16, 16) +
        Math.sin(t * 1.5) * 2;
      toolRoot.rotation.set(
        THREE.MathUtils.degToRad(roll),
        0,
        THREE.MathUtils.degToRad(pitch),
        "YZX",
      );

      /* Real open/close snip — standing blades spread visibly */
      blade += dt * (3.6 + cur.moving * 11);
      const openTarget =
        (0.42 + 0.58 * Math.abs(Math.sin(blade))) *
        (0.32 + cur.moving * 0.48);
      snip = lerp(snip, openTarget, 1 - Math.exp(-dt * 16));
      bladeL.rotation.z = -snip;
      bladeR.rotation.z = snip;

      if (modelReady) {
        renderer.setClearColor(0x000000, 0);
        canvas.style.opacity = String(Math.max(0, Math.min(1, cur.opacity)));
        renderer.render(scene, camera);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="luxe-scissors"
      className="luxe-scissors-canvas"
      aria-hidden
    />
  );
}

export default LuxeScissors;
