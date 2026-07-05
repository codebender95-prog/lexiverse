import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* =========================================================
   SHAPE LIBRARY
   Every interactive object is assembled procedurally from primitives —
   no external GLTF assets required to run. Swapping in real GLTF models
   later is a one-line change in buildShape() (see comment at bottom).
   Each recipe part: { g: geometry type, s: size args, p: position, r: rotation, color }
   ========================================================= */
const DEG = Math.PI / 180;

const RECIPES = {
  // ---- HOME ----
  chair: (c) => [
    { g: "box", s: [0.9, 0.1, 0.9], p: [0, 0.5, 0], color: c },
    { g: "box", s: [0.9, 0.9, 0.1], p: [0, 1.0, -0.4], color: c },
    { g: "cyl", s: [0.05, 0.05, 0.5, 8], p: [0.38, 0.25, 0.38], color: "#5C3A21" },
    { g: "cyl", s: [0.05, 0.05, 0.5, 8], p: [-0.38, 0.25, 0.38], color: "#5C3A21" },
    { g: "cyl", s: [0.05, 0.05, 0.5, 8], p: [0.38, 0.25, -0.38], color: "#5C3A21" },
    { g: "cyl", s: [0.05, 0.05, 0.5, 8], p: [-0.38, 0.25, -0.38], color: "#5C3A21" }
  ],
  table: (c) => [
    { g: "box", s: [1.6, 0.1, 1.0], p: [0, 0.75, 0], color: c },
    { g: "cyl", s: [0.06, 0.06, 0.75, 8], p: [0.7, 0.375, 0.4], color: "#8B5E3C" },
    { g: "cyl", s: [0.06, 0.06, 0.75, 8], p: [-0.7, 0.375, 0.4], color: "#8B5E3C" },
    { g: "cyl", s: [0.06, 0.06, 0.75, 8], p: [0.7, 0.375, -0.4], color: "#8B5E3C" },
    { g: "cyl", s: [0.06, 0.06, 0.75, 8], p: [-0.7, 0.375, -0.4], color: "#8B5E3C" }
  ],
  sofa: (c) => [
    { g: "box", s: [2.0, 0.5, 0.9], p: [0, 0.35, 0], color: c },
    { g: "box", s: [2.0, 0.6, 0.2], p: [0, 0.75, -0.4], color: c },
    { g: "box", s: [0.2, 0.6, 0.9], p: [-1.0, 0.6, 0], color: c },
    { g: "box", s: [0.2, 0.6, 0.9], p: [1.0, 0.6, 0], color: c }
  ],
  lamp: (c) => [
    { g: "cyl", s: [0.25, 0.25, 0.06, 16], p: [0, 0.03, 0], color: "#8A94A6" },
    { g: "cyl", s: [0.03, 0.03, 1.2, 8], p: [0, 0.63, 0], color: "#8A94A6" },
    { g: "cone", s: [0.35, 0.4, 16], p: [0, 1.45, 0], color: c, emissive: c }
  ],
  window: (c) => [
    { g: "box", s: [1.4, 1.4, 0.08], p: [0, 1.2, 0], color: "#FFFFFF" },
    { g: "box", s: [1.15, 1.15, 0.1], p: [0, 1.2, 0.01], color: c, opacity: 0.55 },
    { g: "box", s: [1.15, 0.05, 0.12], p: [0, 1.2, 0.02], color: "#FFFFFF" },
    { g: "box", s: [0.05, 1.15, 0.12], p: [0, 1.2, 0.02], color: "#FFFFFF" }
  ],
  door: (c) => [
    { g: "box", s: [0.9, 2.0, 0.1], p: [0, 1.0, 0], color: c },
    { g: "sphere", s: [0.05], p: [0.35, 1.0, 0.08], color: "#FFC93C" }
  ],
  // ---- KITCHEN ----
  apple: (c) => [
    { g: "sphere", s: [0.4], p: [0, 0.4, 0], color: c },
    { g: "cyl", s: [0.03, 0.03, 0.2, 6], p: [0, 0.78, 0], color: "#5C3A21" },
    { g: "box", s: [0.15, 0.03, 0.08], p: [0.1, 0.75, 0], r: [0, 0, 30 * DEG], color: "#2ECC71" }
  ],
  cup: (c) => [
    { g: "cyl", s: [0.25, 0.2, 0.4, 16], p: [0, 0.2, 0], color: c },
    { g: "torus", s: [0.18, 0.03, 8, 16], p: [0.28, 0.2, 0], r: [0, 90 * DEG, 0], color: c }
  ],
  bottle: (c) => [
    { g: "cyl", s: [0.22, 0.25, 0.7, 16], p: [0, 0.35, 0], color: c, opacity: 0.8 },
    { g: "cyl", s: [0.08, 0.15, 0.3, 16], p: [0, 0.85, 0], color: c, opacity: 0.8 }
  ],
  plate: (c) => [
    { g: "cyl", s: [0.5, 0.5, 0.06, 24], p: [0, 0.05, 0], color: c },
    { g: "cyl", s: [0.4, 0.4, 0.07, 24], p: [0, 0.07, 0], color: "#E7EAF1" }
  ],
  kettle: (c) => [
    { g: "sphere", s: [0.4], p: [0, 0.4, 0], scale: [1, 0.85, 1], color: c },
    { g: "cyl", s: [0.05, 0.09, 0.4, 8], p: [0.4, 0.55, 0], r: [0, 0, -50 * DEG], color: c },
    { g: "torus", s: [0.16, 0.03, 8, 16], p: [-0.3, 0.5, 0], r: [0, 90 * DEG, 0], color: c },
    { g: "cone", s: [0.12, 0.15, 12], p: [0, 0.82, 0], color: c }
  ],
  fridge: (c) => [
    { g: "box", s: [0.9, 1.8, 0.8], p: [0, 0.9, 0], color: c },
    { g: "box", s: [0.05, 0.4, 0.05], p: [0.4, 1.1, 0.41], color: "#8A94A6" }
  ],
  // ---- SCHOOL ----
  book: (c) => [
    { g: "box", s: [0.6, 0.08, 0.8], p: [0, 0.04, 0], color: c },
    { g: "box", s: [0.55, 0.09, 0.75], p: [0, 0.09, 0], color: "#FFFFFF" }
  ],
  pencil: (c) => [
    { g: "cyl", s: [0.06, 0.06, 1.0, 6], p: [0, 0.5, 0], r: [0, 0, 80 * DEG], color: c },
    { g: "cone", s: [0.06, 0.15, 6], p: [0.55, 0.85, 0], r: [0, 0, 80 * DEG], color: "#F1C79A" },
    { g: "cyl", s: [0.065, 0.065, 0.12, 6], p: [-0.5, 0.15, 0], r: [0, 0, 80 * DEG], color: "#FF7A9E" }
  ],
  backpack: (c) => [
    { g: "box", s: [0.6, 0.8, 0.35], p: [0, 0.4, 0], color: c },
    { g: "box", s: [0.4, 0.4, 0.12], p: [0, 0.35, 0.23], color: "#14161F", opacity: 0.85 },
    { g: "cyl", s: [0.04, 0.04, 0.6, 6], p: [-0.28, 0.6, -0.2], r: [30 * DEG, 0, 0], color: "#14161F" },
    { g: "cyl", s: [0.04, 0.04, 0.6, 6], p: [0.28, 0.6, -0.2], r: [30 * DEG, 0, 0], color: "#14161F" }
  ],
  computer: (c) => [
    { g: "box", s: [0.9, 0.05, 0.6], p: [0, 0.03, 0], color: "#8A94A6" },
    { g: "box", s: [0.8, 0.55, 0.04], p: [0, 0.33, -0.25], color: c }
  ],
  clock: (c) => [
    { g: "cyl", s: [0.45, 0.45, 0.08, 24], p: [0, 0.9, 0], color: "#FFFFFF" },
    { g: "torus", s: [0.45, 0.04, 8, 24], p: [0, 0.9, 0], r: [90 * DEG, 0, 0], color: c },
    { g: "box", s: [0.03, 0.3, 0.02], p: [0, 0.95, 0.05], color: "#14161F" },
    { g: "box", s: [0.2, 0.03, 0.02], p: [0.08, 0.9, 0.05], color: "#14161F" }
  ],
  globe: (c) => [
    { g: "sphere", s: [0.45], p: [0, 0.85, 0], color: c },
    { g: "torus", s: [0.5, 0.02, 8, 24], p: [0, 0.85, 0], r: [10 * DEG, 0, 0], color: "#8A94A6" },
    { g: "cyl", s: [0.15, 0.2, 0.5, 12], p: [0, 0.25, 0], color: "#8B5E3C" }
  ],
  // ---- FOREST ----
  tree: (c) => [
    { g: "cyl", s: [0.2, 0.28, 1.2, 8], p: [0, 0.6, 0], color: "#8B5E3C" },
    { g: "cone", s: [1.0, 1.4, 10], p: [0, 1.9, 0], color: c },
    { g: "cone", s: [0.8, 1.2, 10], p: [0, 2.6, 0], color: c }
  ],
  flower: (c) => [
    { g: "cyl", s: [0.03, 0.03, 0.6, 6], p: [0, 0.3, 0], color: "#2ECC71" },
    { g: "sphere", s: [0.08], p: [0, 0.65, 0], color: "#FFC93C" },
    { g: "sphere", s: [0.09], p: [0.14, 0.65, 0], color: c },
    { g: "sphere", s: [0.09], p: [-0.14, 0.65, 0], color: c },
    { g: "sphere", s: [0.09], p: [0, 0.65, 0.14], color: c },
    { g: "sphere", s: [0.09], p: [0, 0.65, -0.14], color: c }
  ],
  bird: (c) => [
    { g: "sphere", s: [0.22], p: [0, 0, 0], color: c },
    { g: "sphere", s: [0.13], p: [0.22, 0.1, 0], color: c },
    { g: "cone", s: [0.05, 0.15, 6], p: [0.37, 0.1, 0], r: [0, 0, -90 * DEG], color: "#FF7A45" },
    { g: "box", s: [0.35, 0.03, 0.14], p: [-0.05, 0.05, 0.2], r: [0, 20 * DEG, 0], color: c },
    { g: "box", s: [0.35, 0.03, 0.14], p: [-0.05, 0.05, -0.2], r: [0, -20 * DEG, 0], color: c }
  ],
  mushroom: (c) => [
    { g: "cyl", s: [0.1, 0.13, 0.4, 10], p: [0, 0.2, 0], color: "#FFF7E8" },
    { g: "sphere", s: [0.3], p: [0, 0.42, 0], scale: [1, 0.6, 1], color: c },
    { g: "sphere", s: [0.04], p: [0.12, 0.5, 0.05], color: "#FFFFFF" },
    { g: "sphere", s: [0.04], p: [-0.1, 0.48, -0.08], color: "#FFFFFF" }
  ],
  pond: (c) => [
    { g: "cyl", s: [1.2, 1.2, 0.08, 24], p: [0, 0.02, 0], color: c, opacity: 0.75 },
    { g: "cyl", s: [0.2, 0.2, 0.02, 12], p: [0.5, 0.07, 0.3], color: "#2ECC71" }
  ],
  log: (c) => [
    { g: "cyl", s: [0.25, 0.25, 1.4, 12], p: [0, 0.25, 0], r: [0, 0, 90 * DEG], color: c },
    { g: "torus", s: [0.25, 0.03, 8, 16], p: [0.7, 0.25, 0], r: [0, 90 * DEG, 0], color: "#5C3A21" },
    { g: "torus", s: [0.25, 0.03, 8, 16], p: [-0.7, 0.25, 0], r: [0, 90 * DEG, 0], color: "#5C3A21" }
  ],
  // ---- SPACE ----
  rocket: (c) => [
    { g: "cyl", s: [0.3, 0.3, 1.4, 12], p: [0, 0.9, 0], color: c },
    { g: "cone", s: [0.3, 0.6, 12], p: [0, 1.9, 0], color: "#FF4757" },
    { g: "cone", s: [0.18, 0.4, 8], p: [0.32, 0.5, 0], r: [0, 0, -40 * DEG], color: "#FF4757" },
    { g: "cone", s: [0.18, 0.4, 8], p: [-0.32, 0.5, 0], r: [0, 0, 40 * DEG], color: "#FF4757" },
    { g: "cone", s: [0.22, 0.4, 12], p: [0, -0.05, 0], r: [180 * DEG, 0, 0], color: "#FFC93C", emissive: "#FFC93C" }
  ],
  planet: (c) => [
    { g: "sphere", s: [0.6], p: [0, 0, 0], color: c },
    { g: "torus", s: [0.95, 0.06, 8, 32], p: [0, 0, 0], r: [80 * DEG, 0, 0], color: "#FFC93C" }
  ],
  star: (c) => [
    { g: "octa", s: [0.45], p: [0, 0, 0], color: c, emissive: c }
  ],
  astronaut: (c) => [
    { g: "cyl", s: [0.22, 0.28, 0.7, 10], p: [0, 0.55, 0], color: c },
    { g: "sphere", s: [0.28], p: [0, 1.05, 0], color: c },
    { g: "sphere", s: [0.22], p: [0, 1.05, 0.12], color: "#3D5AFE", opacity: 0.6 },
    { g: "cyl", s: [0.08, 0.08, 0.5, 8], p: [0.28, 0.5, 0], r: [0, 0, -30 * DEG], color: c },
    { g: "cyl", s: [0.08, 0.08, 0.5, 8], p: [-0.28, 0.5, 0], r: [0, 0, 30 * DEG], color: c },
    { g: "cyl", s: [0.09, 0.09, 0.5, 8], p: [0.12, 0.05, 0], color: c },
    { g: "cyl", s: [0.09, 0.09, 0.5, 8], p: [-0.12, 0.05, 0], color: c }
  ],
  satellite: (c) => [
    { g: "box", s: [0.4, 0.4, 0.4], p: [0, 0, 0], color: "#8A94A6" },
    { g: "box", s: [0.9, 0.35, 0.04], p: [0.65, 0, 0], color: c },
    { g: "box", s: [0.9, 0.35, 0.04], p: [-0.65, 0, 0], color: c },
    { g: "cyl", s: [0.02, 0.02, 0.5, 6], p: [0, 0.35, 0], color: "#E7EAF1" }
  ],
  moon: (c) => [
    { g: "sphere", s: [0.55], p: [0, 0, 0], color: c },
    { g: "sphere", s: [0.08], p: [0.35, 0.2, 0.3], color: "#B8BEC7" },
    { g: "sphere", s: [0.12], p: [-0.2, -0.15, 0.35], color: "#B8BEC7" }
  ]
};

// To use real GLTF models instead of a recipe, add:
//   const loader = new GLTFLoader();
//   loader.load('/models/chair.glb', (gltf) => group.add(gltf.scene));
// inside buildShape() for that shapeName — no other engine code needs to change.

function makeGeometry(part) {
  switch (part.g) {
    case "box": return new THREE.BoxGeometry(...part.s);
    case "cyl": return new THREE.CylinderGeometry(...part.s);
    case "sphere": return new THREE.SphereGeometry(part.s[0], 20, 16);
    case "cone": return new THREE.ConeGeometry(...part.s);
    case "torus": return new THREE.TorusGeometry(...part.s);
    case "octa": return new THREE.OctahedronGeometry(part.s[0], 0);
    default: return new THREE.BoxGeometry(0.3, 0.3, 0.3);
  }
}

export function buildShape(shapeName, baseColor) {
  const recipe = RECIPES[shapeName];
  const group = new THREE.Group();
  if (!recipe) {
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 0), new THREE.MeshStandardMaterial({ color: baseColor || "#3D5AFE" }));
    group.add(mesh);
    return group;
  }
  const parts = recipe(baseColor);
  for (const part of parts) {
    const geo = makeGeometry(part);
    const mat = new THREE.MeshStandardMaterial({
      color: part.color || baseColor,
      roughness: 0.55,
      metalness: 0.08,
      transparent: !!part.opacity,
      opacity: part.opacity !== undefined ? part.opacity : 1,
      emissive: part.emissive ? new THREE.Color(part.emissive) : new THREE.Color(0, 0, 0),
      emissiveIntensity: part.emissive ? 0.5 : 0
    });
    const mesh = new THREE.Mesh(geo, mat);
    if (part.p) mesh.position.set(...part.p);
    if (part.r) mesh.rotation.set(...part.r);
    if (part.scale) mesh.scale.set(...part.scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

/* =========================================================
   ENGINE
   ========================================================= */
export class Engine {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xF7F9FC, 12, 34);

    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
    this.camera.position.set(0, 5, 11);

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.minDistance = 3;
    this.controls.maxDistance = 22;
    this.controls.target.set(0, 1, 0);

    this._setupLights();

    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.interactiveObjects = []; // { mesh, id, kind: 'world'|'object', data }
    this.currentWorldGroup = null;
    this.hubGroup = null;
    this.hoverTarget = null;

    this._bindEvents();
    this._animate = this._animate.bind(this);
    requestAnimationFrame(this._animate);
  }

  _setupLights() {
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xdde4f0, 0.9);
    this.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xffffff, 1.4);
    this.sun.position.set(6, 10, 4);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.camera.left = -12;
    this.sun.shadow.camera.right = 12;
    this.sun.shadow.camera.top = 12;
    this.sun.shadow.camera.bottom = -12;
    this.scene.add(this.sun);

    this.fill = new THREE.PointLight(0xffc93c, 0.5, 20);
    this.fill.position.set(-6, 4, -4);
    this.scene.add(this.fill);
  }

  _bindEvents() {
    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    window.addEventListener("pointermove", (e) => this._onPointerMove(e));
    window.addEventListener("click", (e) => this._onClick(e));
  }

  _onPointerMove(e) {
    this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    this._lastPointerEvent = e;
  }

  _onClick() {
    const hit = this._raycast();
    if (hit && this.onInteractiveClick) this.onInteractiveClick(hit);
  }

  _raycast() {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const meshes = this.interactiveObjects.map(o => o.mesh);
    const intersects = this.raycaster.intersectObjects(meshes, true);
    if (!intersects.length) return null;
    let obj = intersects[0].object;
    while (obj.parent && !this.interactiveObjects.find(o => o.mesh === obj)) obj = obj.parent;
    return this.interactiveObjects.find(o => o.mesh === obj) || null;
  }

  clearWorld() {
    if (this.currentWorldGroup) {
      this.scene.remove(this.currentWorldGroup);
      this.currentWorldGroup = null;
    }
    if (this.hubGroup) {
      this.scene.remove(this.hubGroup);
      this.hubGroup = null;
    }
    this.interactiveObjects = [];
  }

  buildHub(worlds, isUnlocked) {
    this.clearWorld();
    const group = new THREE.Group();
    const radius = 6.5;
    worlds.forEach((world, i) => {
      const angle = (i / worlds.length) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const unlocked = isUnlocked(world);

      const geo = new THREE.IcosahedronGeometry(0.55, 1);
      const mat = new THREE.MeshStandardMaterial({
        color: unlocked ? world.accent : "#C7CCD6",
        roughness: 0.35,
        metalness: 0.15,
        emissive: unlocked ? new THREE.Color(world.accent) : new THREE.Color(0, 0, 0),
        emissiveIntensity: unlocked ? 0.25 : 0
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 1.4 + Math.sin(i) * 0.3, z);
      mesh.castShadow = true;
      mesh.userData.baseY = mesh.position.y;
      mesh.userData.bobOffset = i * 0.6;
      group.add(mesh);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.8, 0.03, 8, 32),
        new THREE.MeshStandardMaterial({ color: unlocked ? world.accent : "#C7CCD6", transparent: true, opacity: 0.5 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, 0.02, z);
      group.add(ring);

      this.interactiveObjects.push({ mesh, id: world.id, kind: "world", data: { world, unlocked } });
    });

    // central core
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0x3D5AFE, roughness: 0.2, metalness: 0.3, emissive: 0x3D5AFE, emissiveIntensity: 0.15 })
    );
    core.position.set(0, 1.2, 0);
    core.castShadow = true;
    group.add(core);
    this.coreMesh = core;

    // ground disc
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(radius + 2.5, 48),
      new THREE.MeshStandardMaterial({ color: 0xEFF2F8, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    group.add(ground);

    this.hubGroup = group;
    this.scene.add(group);
    this.controls.target.set(0, 1.2, 0);
    this._flyCameraTo({ x: 0, y: 7, z: 13 }, { x: 0, y: 1.2, z: 0 }, 1.2);
  }

  buildWorld(worldConfig) {
    this.clearWorld();
    const group = new THREE.Group();

    this.scene.background = new THREE.Color(worldConfig.skyBottom);
    this.scene.fog.color = new THREE.Color(worldConfig.skyBottom);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(9, 48),
      new THREE.MeshStandardMaterial({ color: worldConfig.ground, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    group.add(ground);

    // decorative ring path
    const path = new THREE.Mesh(
      new THREE.RingGeometry(7.6, 8.0, 48),
      new THREE.MeshStandardMaterial({ color: worldConfig.accent, transparent: true, opacity: 0.3 })
    );
    path.rotation.x = -Math.PI / 2;
    path.position.y = 0.01;
    group.add(path);

    worldConfig.objects.forEach((obj) => {
      const shape = buildShape(obj.shape, obj.color);
      shape.position.set(...obj.position);
      shape.userData.baseY = shape.position.y;
      shape.userData.bobSeed = Math.random() * 10;
      group.add(shape);
      this.interactiveObjects.push({ mesh: shape, id: obj.id, kind: "object", data: obj });
    });

    this.currentWorldGroup = group;
    this.scene.add(group);
    this.controls.target.set(0, 1, 0);
    this._flyCameraTo({ x: 0, y: 6, z: 11 }, { x: 0, y: 1, z: 0 }, 1.4);
  }

  focusOnObject(interactive) {
    const p = interactive.mesh.position;
    const dir = new THREE.Vector3(p.x, 0, p.z).normalize().multiplyScalar(3.2);
    this._flyCameraTo(
      { x: p.x + dir.x, y: p.y + 1.6, z: p.z + dir.z },
      { x: p.x, y: p.y + 0.4, z: p.z },
      1.0
    );
  }

  _flyCameraTo(pos, target, duration = 1.2) {
    this.controls.enabled = false;
    gsap.to(this.camera.position, { x: pos.x, y: pos.y, z: pos.z, duration, ease: "power3.inOut" });
    gsap.to(this.controls.target, {
      x: target.x, y: target.y, z: target.z, duration, ease: "power3.inOut",
      onComplete: () => { this.controls.enabled = true; }
    });
  }

  pulseObject(interactive) {
    const mesh = interactive.mesh;
    gsap.to(mesh.scale, { x: 1.15, y: 1.15, z: 1.15, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out" });
  }

  _animate() {
    requestAnimationFrame(this._animate);
    const t = this.clock.getElapsedTime();

    if (this.hubGroup) {
      this.hubGroup.rotation.y += 0.0009;
      this.interactiveObjects.forEach((o, i) => {
        if (o.kind === "world") o.mesh.position.y = o.mesh.userData.baseY + Math.sin(t * 1.4 + o.mesh.userData.bobOffset) * 0.12;
      });
      if (this.coreMesh) this.coreMesh.rotation.y += 0.002;
    }

    if (this.currentWorldGroup) {
      this.interactiveObjects.forEach((o) => {
        if (o.kind === "object") {
          o.mesh.rotation.y += 0.0025;
          o.mesh.position.y = o.mesh.userData.baseY + Math.sin(t * 1.2 + o.mesh.userData.bobSeed) * 0.06;
        }
      });
    }

    // hover detection (for tooltip + cursor + glow), only meaningful in hub
    const hit = this._raycast();
    if (this.onHover) this.onHover(hit, this._lastPointerEvent);

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
