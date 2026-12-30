"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  Moon,
  Move,
  Pause,
  Play,
  RotateCcw,
  Sun,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

type Palette = "timber" | "charcoal" | "ivory";
interface ModelActions {
  palette: (palette: Palette) => void;
  night: (value: boolean) => void;
  reset: () => void;
  zoom: (factor: number) => void;
}
const palettes: {
  id: Palette;
  label: string;
  color: string;
  wood: string;
  stone: string;
}[] = [
  {
    id: "timber",
    label: "Warm timber palette",
    color: "#976841",
    wood: "#ac8057",
    stone: "#5d625c",
  },
  {
    id: "charcoal",
    label: "Charcoal palette",
    color: "#414a44",
    wood: "#59615a",
    stone: "#444b47",
  },
  {
    id: "ivory",
    label: "Ivory and oak palette",
    color: "#d6cfb9",
    wood: "#c5a77a",
    stone: "#b6b3a4",
  },
];

export default function ArchitecturalModel() {
  const mount = useRef<HTMLDivElement>(null);
  const actions = useRef<ModelActions | null>(null);
  const rotating = useRef(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [palette, setPalette] = useState<Palette>("timber");
  const [night, setNight] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    rotating.current = autoRotate;
  }, [autoRotate]);
  useEffect(() => {
    actions.current?.palette(palette);
  }, [palette]);
  useEffect(() => {
    actions.current?.night(night);
  }, [night]);

  useEffect(() => {
    const container = mount.current;
    if (!container) return;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      antialias: true,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!context) {
      setFailed(true);
      return;
    }
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    canvas.setAttribute(
      "aria-label",
      "Interactive residential facade concept. Use arrow keys to rotate, plus and minus to zoom, and Home to reset.",
    );
    canvas.setAttribute("role", "img");
    canvas.tabIndex = 0;
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e6e5dd");
    scene.fog = new THREE.Fog("#e6e5dd", 27, 62);
    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / container.clientHeight,
      0.1,
      120,
    );
    const initialPosition = new THREE.Vector3(13.5, 10.8, 20.5);
    camera.position.copy(initialPosition);
    const target = new THREE.Vector3(0, 4.15, 0.5);
    const controls = new OrbitControls(camera, canvas);
    controls.target.copy(target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = 0.43;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.autoRotateSpeed = 0.32;
    controls.update();

    const environment = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environmentTarget = pmrem.fromScene(environment, 0.04);
    scene.environment = environmentTarget.texture;
    scene.environmentIntensity = 0.6;
    environment.dispose();
    pmrem.dispose();
    const ambient = new THREE.HemisphereLight(0xfffbef, 0x838879, 1.25);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xffe6be, 2.8);
    sun.position.set(-9, 17, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1536, 1536);
    sun.shadow.camera.left = -13;
    sun.shadow.camera.right = 13;
    sun.shadow.camera.top = 15;
    sun.shadow.camera.bottom = -11;
    sun.shadow.normalBias = 0.035;
    sun.shadow.bias = -0.00015;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xdae9ee, 0.65);
    fill.position.set(8, 7, -7);
    scene.add(fill);

    // Dimensions are expressed in metres for a proportioned G+2 concept.
    // This model illustrates the material language; it is not a site drawing.
    const architecture = new THREE.Group();
    scene.add(architecture);
    const geometries = new Map<string, THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>();
    function material(options: THREE.MeshStandardMaterialParameters) {
      const value = new THREE.MeshStandardMaterial(options);
      materials.add(value);
      return value;
    }
    const stucco = material({ color: "#e0dacc", roughness: 0.88 });
    const slab = material({
      color: "#333c35",
      roughness: 0.68,
      metalness: 0.12,
    });
    const metal = material({
      color: "#444d48",
      roughness: 0.33,
      metalness: 0.72,
    });
    const stone = material({ color: palettes[0].stone, roughness: 0.92 });
    const grout = material({ color: "#697269", roughness: 1 });
    const brass = material({
      color: "#ae9270",
      metalness: 0.75,
      roughness: 0.32,
    });
    const paving = material({ color: "#c4c6ba", roughness: 0.96 });
    const planterMat = material({ color: "#939b85", roughness: 0.9 });
    const leafMat = material({ color: "#536548", roughness: 0.9 });
    const stemMat = material({ color: "#665944", roughness: 0.95 });
    const curtain = material({ color: "#bfb59d", roughness: 1 });
    const sideWindow = material({
      color: "#40544d",
      roughness: 0.17,
      metalness: 0.3,
    });
    const interior = material({
      color: "#e2caa6",
      emissive: "#b97932",
      emissiveIntensity: 0.025,
      roughness: 0.9,
    });
    const led = material({
      color: "#ffe1a4",
      emissive: "#ffb251",
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: "#c7d3cf",
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.28,
      transmission: 0.12,
      thickness: 0.045,
      ior: 1.48,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    materials.add(glass);
    const windowGlass = new THREE.MeshPhysicalMaterial({
      color: "#8daba5",
      roughness: 0.1,
      metalness: 0.12,
      transparent: true,
      opacity: 0.48,
      transmission: 0.18,
      thickness: 0.08,
      side: THREE.DoubleSide,
    });
    materials.add(windowGlass);

    // A small procedural grain gives the soffits texture without an image download.
    const woodData = new Uint8Array(128 * 512 * 4);
    for (let y = 0; y < 512; y++)
      for (let x = 0; x < 128; x++) {
        const index = (y * 128 + x) * 4;
        const grain =
          Math.sin(x * 0.29 + Math.sin(y * 0.014) * 2.2) * 17 +
          Math.sin(x * 1.61 + y * 0.013) * 6;
        const noise = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const value = 171 + grain + (noise - Math.floor(noise)) * 12;
        woodData[index] = value;
        woodData[index + 1] = value * 0.86;
        woodData[index + 2] = value * 0.68;
        woodData[index + 3] = 255;
      }
    const woodTexture = new THREE.DataTexture(woodData, 128, 512);
    woodTexture.colorSpace = THREE.SRGBColorSpace;
    woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
    woodTexture.magFilter = THREE.LinearFilter;
    woodTexture.minFilter = THREE.LinearMipmapLinearFilter;
    woodTexture.generateMipmaps = true;
    woodTexture.needsUpdate = true;
    const wood = material({
      color: palettes[0].wood,
      roughness: 0.72,
      map: woodTexture,
    });

    function box(
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      finish: THREE.Material,
      rounded = false,
    ) {
      const key = `${w}:${h}:${d}:${rounded}`;
      if (!geometries.has(key))
        geometries.set(
          key,
          rounded
            ? new RoundedBoxGeometry(
                w,
                h,
                d,
                2,
                Math.min(0.035, w / 8, h / 8, d / 8),
              )
            : new THREE.BoxGeometry(w, h, d),
        );
      const mesh = new THREE.Mesh(geometries.get(key), finish);
      mesh.position.set(x, y, z);
      mesh.castShadow = finish !== glass && finish !== windowGlass;
      mesh.receiveShadow = true;
      architecture.add(mesh);
      return mesh;
    }
    function repeatedBoxes(
      w: number,
      h: number,
      d: number,
      positions: THREE.Vector3[],
      finish: THREE.Material,
    ) {
      const geometry = new THREE.BoxGeometry(w, h, d);
      geometries.set(`instance-${geometries.size}`, geometry);
      const instance = new THREE.InstancedMesh(
        geometry,
        finish,
        positions.length,
      );
      const matrix = new THREE.Matrix4();
      positions.forEach((position, i) => {
        matrix.makeTranslation(position);
        instance.setMatrixAt(i, matrix);
      });
      instance.castShadow = true;
      instance.receiveShadow = true;
      architecture.add(instance);
    }

    // Ground and raised entrance, with a restrained paving joint grid.
    box(80, 0.1, 80, 0, -0.22, 0, material({ color: "#d1d3c8", roughness: 1 }));
    box(12, 0.12, 11, 0, -0.1, 0.3, paving, true);
    for (let i = -5; i <= 5; i++)
      box(0.012, 0.006, 10.8, i * 1.05, -0.035, 0.3, grout);
    for (let i = -4; i <= 5; i++)
      box(11.8, 0.006, 0.012, 0, -0.035, i * 1.05, grout);
    box(8.7, 0.2, 7.3, 0, 0.1, -0.25, stucco, true);
    box(3.2, 0.12, 0.45, -0.6, 0.01, 3.7, stucco);

    // Three 3m storeys, recessed glazing, masonry piers and substantial slabs.
    for (let level = 0; level < 3; level++) {
      const floor = level * 3;
      box(8.2, 2.78, 0.2, 0, floor + 1.6, -3.6, stucco);
      box(0.24, 2.78, 4.65, -4, floor + 1.6, -1.35, stucco);
      box(0.24, 2.78, 4.65, 4, floor + 1.6, -1.35, stucco);
      box(0.9, 2.78, 0.34, -3.65, floor + 1.6, 0.82, stucco);
      box(1.65, 2.78, 0.34, 3.25, floor + 1.6, 0.82, stucco);
      if (level < 2) box(8.8, 0.23, 7.3, 0, floor + 3.05, -0.05, slab, true);
      else {
        box(8.8, 0.23, 4.5, 0, floor + 3.05, -1.45, slab, true);
        box(6.2, 0.23, 2.85, -1.3, floor + 3.05, 2.12, slab, true);
      }
      box(0.055, 2.1, 1.7, 4.14, floor + 1.55, -1.9, sideWindow);
      box(0.065, 2.15, 0.045, 4.18, floor + 1.55, -1.9, metal);
      box(0.065, 0.045, 1.75, 4.18, floor + 2.62, -1.9, metal);
      box(0.065, 0.045, 1.75, 4.18, floor + 0.48, -1.9, metal);
      box(5.5, 2.45, 0.12, -0.55, floor + 1.52, -0.5, interior);
      box(5.5, 0.12, 0.4, -0.55, floor + 2.76, 0.95, stucco);
      for (let pane = 0; pane < 4; pane++) {
        const x = -2.65 + pane * 1.36;
        box(1.29, 2.38, 0.055, x, floor + 1.55, 0.99, windowGlass);
        box(0.045, 2.46, 0.08, x - 0.66, floor + 1.55, 1.04, metal);
        if (pane === 3)
          box(0.045, 2.46, 0.08, x + 0.66, floor + 1.55, 1.04, metal);
      }
      box(5.5, 0.05, 0.08, -0.55, floor + 2.76, 1.04, metal);
      box(5.5, 0.05, 0.08, -0.55, floor + 0.33, 1.04, metal);
      box(0.8, 2.4, 0.04, -2.95, floor + 1.55, 0.7, curtain);
      box(0.8, 2.4, 0.04, 1.73, floor + 1.55, 0.7, curtain);
      const soffits = Array.from(
        { length: level === 2 ? 31 : 43 },
        (_, i) => new THREE.Vector3(-4.19 + i * 0.2, floor + 2.89, 2.12),
      );
      repeatedBoxes(0.188, 0.055, 2.85, soffits, wood);
      box(7.7, 0.024, 0.026, -0.15, floor + 2.85, 3.2, led);
      for (const x of [-2.9, -0.6, 1.7])
        box(0.085, 0.024, 0.085, x, floor + 2.84, 2.15, led);
      if (level > 0) {
        box(7.55, 0.32, 0.055, -0.2, floor + 0.15, 3.44, wood);
        box(7.6, 1.05, 0.035, -0.2, floor + 0.86, 3.36, glass);
        box(7.8, 0.035, 0.045, -0.2, floor + 1.4, 3.36, metal);
        box(7.8, 0.035, 0.045, -0.2, floor + 0.33, 3.36, metal);
        for (let i = 0; i < 5; i++)
          box(0.025, 1.08, 0.03, -3.95 + i * 1.88, floor + 0.86, 3.36, metal);
        box(0.035, 1.05, 2.25, 3.65, floor + 0.86, 2.2, glass);
        box(0.045, 0.035, 2.25, 3.65, floor + 1.4, 2.2, metal);
      }
    }
    // Stone feature pier, subtle horizontal joints and vertical timber fins.
    box(1.35, 8.75, 0.52, 2.92, 4.6, 1.17, stone, true);
    for (let i = 1; i < 29; i++)
      box(1.35, 0.008, 0.01, 2.92, 0.23 + i * 0.3, 1.436, grout);
    repeatedBoxes(
      0.075,
      2.65,
      0.16,
      Array.from(
        { length: 11 },
        (_, i) => new THREE.Vector3(2.18 + i * 0.135, 7.52, 1.57),
      ),
      wood,
    );
    box(0.035, 0.65, 0.05, -1.2, 1.48, 1.09, brass);
    box(8.82, 0.18, 0.25, 0, 9.25, -3.45, metal, true);
    // A light pergola replaces a closed roof on the right terrace edge.
    box(0.11, 0.11, 3.1, 3.9, 9.23, 1.67, metal);
    box(0.075, 2.85, 0.075, 3.9, 7.8, 3.2, metal);
    for (let i = 0; i < 9; i++)
      box(2.1, 0.09, 0.09, 2.88, 9.27, 0.3 + i * 0.35, metal);
    box(2.25, 0.13, 4.4, 2.9, 9.05, -1.3, stone);

    // Low garden edge, pedestrian entrance and a slatted driveway gate.
    box(2.7, 1.13, 0.24, -3.2, 0.64, 4.8, stucco, true);
    box(0.28, 1.65, 0.3, 3.97, 0.91, 4.8, stone);
    box(0.28, 1.65, 0.3, 0.8, 0.91, 4.8, stone);
    repeatedBoxes(
      2.85,
      0.075,
      0.08,
      Array.from(
        { length: 15 },
        (_, i) => new THREE.Vector3(2.37, 0.23 + i * 0.1, 4.8),
      ),
      metal,
    );
    box(0.1, 1.48, 0.12, 2.37, 0.92, 4.82, metal);
    box(0.024, 0.32, 0.03, 2.25, 0.92, 4.9, brass);
    box(0.045, 0.035, 0.45, -3.2, 1.23, 4.79, led);

    const leafGeometry = new THREE.SphereGeometry(1, 7, 5);
    const stemGeometry = new THREE.CylinderGeometry(0.016, 0.025, 0.85, 5);
    geometries.set("leaf", leafGeometry);
    geometries.set("stem", stemGeometry);
    function plant(x: number, y: number, z: number, size: number) {
      box(
        0.85 * size,
        0.45 * size,
        0.65 * size,
        x,
        y + 0.225 * size,
        z,
        planterMat,
        true,
      );
      const stem = new THREE.Mesh(stemGeometry, stemMat);
      stem.position.set(x, y + 0.65 * size, z);
      stem.scale.setScalar(size);
      stem.castShadow = true;
      architecture.add(stem);
      for (let i = 0; i < 10; i++) {
        const angle = i * 2.399;
        const leaf = new THREE.Mesh(leafGeometry, leafMat);
        leaf.scale.set(0.16 * size, 0.07 * size, 0.38 * size);
        leaf.position.set(
          x + Math.cos(angle) * 0.22 * size,
          y + (0.69 + (i % 3) * 0.14) * size,
          z + Math.sin(angle) * 0.22 * size,
        );
        leaf.rotation.set(0.2 + i * 0.1, -angle, 0.2);
        leaf.castShadow = true;
        architecture.add(leaf);
      }
    }
    plant(-3.25, 0.12, 4.24, 1.05);
    plant(-2.1, 0.12, 4.24, 0.75);
    plant(-3.25, 3.2, 2.65, 0.7);
    plant(1.5, 6.2, 2.65, 0.65);

    let dirty = true;
    function invalidate() {
      dirty = true;
    }
    controls.addEventListener("change", invalidate);
    actions.current = {
      palette(value) {
        const chosen = palettes.find((item) => item.id === value)!;
        wood.color.set(chosen.wood);
        stone.color.set(chosen.stone);
        invalidate();
      },
      night(value) {
        const color = value ? "#4a534e" : "#e6e5dd";
        scene.background = new THREE.Color(color);
        scene.fog?.color.set(color);
        ambient.intensity = value ? 0.7 : 1.25;
        sun.intensity = value ? 0.6 : 2.8;
        fill.intensity = value ? 0.6 : 0.65;
        scene.environmentIntensity = value ? 0.45 : 0.6;
        interior.emissiveIntensity = value ? 0.6 : 0.025;
        led.emissiveIntensity = value ? 2.8 : 0.45;
        renderer.toneMappingExposure = value ? 1 : 0.95;
        invalidate();
      },
      reset() {
        camera.position.copy(initialPosition);
        controls.target.copy(target);
        controls.update();
      },
      zoom(factor) {
        const offset = camera.position.clone().sub(controls.target);
        offset.setLength(
          THREE.MathUtils.clamp(offset.length() * factor, 13, 35),
        );
        camera.position.copy(controls.target).add(offset);
        controls.update();
      },
    };

    function onKey(event: KeyboardEvent) {
      if (
        ["ArrowLeft", "ArrowRight", "+", "=", "-", "Home"].includes(event.key)
      )
        event.preventDefault();
      if (event.key === "Home") actions.current?.reset();
      if (event.key === "+" || event.key === "=") actions.current?.zoom(0.88);
      if (event.key === "-") actions.current?.zoom(1.12);
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const offset = camera.position.clone().sub(controls.target);
        offset.applyAxisAngle(
          new THREE.Vector3(0, 1, 0),
          event.key === "ArrowLeft" ? -0.14 : 0.14,
        );
        camera.position.copy(controls.target).add(offset);
        controls.update();
      }
    }
    canvas.addEventListener("keydown", onKey);
    function onContextLost(event: Event) {
      event.preventDefault();
      pause();
      setFailed(true);
    }
    canvas.addEventListener("webglcontextlost", onContextLost);
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth,
        height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      invalidate();
    });
    resizeObserver.observe(container);

    let frame = 0,
      visible = true,
      previousTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function animate(time: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      controls.autoRotate = rotating.current && !reducedMotion.matches;
      controls.update(
        previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 1 / 60,
      );
      previousTime = time;
      if (dirty) {
        renderer.render(scene, camera);
        dirty = false;
      }
      frame = requestAnimationFrame(animate);
    }
    function start() {
      if (!frame && visible && !document.hidden) {
        previousTime = 0;
        invalidate();
        frame = requestAnimationFrame(animate);
      }
    }
    function pause() {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else pause();
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(container);
    function onVisibility() {
      if (document.hidden) pause();
      else start();
    }
    document.addEventListener("visibilitychange", onVisibility);
    start();
    renderer.render(scene, camera);
    setReady(true);

    return () => {
      pause();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("keydown", onKey);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      controls.removeEventListener("change", invalidate);
      controls.dispose();
      actions.current = null;
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((finish) => finish.dispose());
      woodTexture.dispose();
      environmentTarget.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, []);

  if (failed)
    return (
      <div className="model-fallback">
        <Image
          src="/images/refined/timber-villa.webp"
          alt="Residential facade with timber soffits and glass balconies"
          fill
          sizes="(max-width: 960px) 100vw, 60vw"
        />
        <div className="model-fallback-content">
          <p>Your browser is showing the architectural photo preview.</p>
          <a href="#portfolio">Explore the project collection ↗</a>
        </div>
      </div>
    );

  return (
    <div
      className="model-root"
      data-renderer-state={ready ? "ready" : "loading"}
    >
      <div className="model-canvas" ref={mount}>
        <div className="model-overlay-top">
          <span>Residence / G+2 concept</span>
          <span>{night ? "Evening study" : "Daylight study"}</span>
        </div>
        <div className="model-instructions">
          <Move size={11} /> Drag to orbit · Use controls to zoom
        </div>
      </div>
      <div className="model-controls">
        <div className="model-finishes">
          <span>Palette</span>
          {palettes.map((item) => (
            <button
              key={item.id}
              className="finish-button"
              aria-label={item.label}
              aria-pressed={palette === item.id}
              onClick={() => setPalette(item.id)}
            >
              <span style={{ background: item.color }} />
            </button>
          ))}
        </div>
        <div className="model-tools">
          <button
            onClick={() => setNight(!night)}
            aria-label={night ? "Switch to daylight" : "Switch to evening"}
          >
            {night ? <Sun size={14} /> : <Moon size={14} />}
            <span>{night ? "Daylight" : "Evening"}</span>
          </button>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            aria-label={
              autoRotate ? "Pause model rotation" : "Rotate model automatically"
            }
            aria-pressed={autoRotate}
          >
            {autoRotate ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            onClick={() => actions.current?.zoom(0.87)}
            aria-label="Zoom in"
          >
            <ZoomIn size={15} />
          </button>
          <button
            onClick={() => actions.current?.zoom(1.15)}
            aria-label="Zoom out"
          >
            <ZoomOut size={15} />
          </button>
          <button
            onClick={() => actions.current?.reset()}
            aria-label="Reset model view"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
