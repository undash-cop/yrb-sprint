import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

let liveCleanup = null;
let scanStarted = false;

const SERVICES = {
  chip: {
    title: "Chip-level repair",
    copy: "Board-level repair for a laptop or desktop. Tell the service centre the brand and what the machine is doing.",
    region: "board",
    slug: "chip-level-repair"
  },
  preventive: {
    title: "Preventive maintenance",
    copy: "Cleaning and checks for a laptop or desktop that is still in regular use. Describe the machine when you call or write.",
    region: "vents",
    slug: "preventive-maintenance"
  },
  keyboard: {
    title: "Keyboard repair",
    copy: "Laptop keys that stick, fail, or need replacing. Mention which keys and the laptop brand if you know it.",
    region: "keyboard",
    slug: "keyboard-repair"
  },
  display: {
    title: "Display repair",
    copy: "Laptop screens that are cracked, dim, or no longer showing a clear picture. Say whether the glass is damaged or the picture is missing.",
    region: "display",
    slug: "display-repair"
  },
  machine: {
    title: "Laptop and desktop service",
    copy: "General service for laptops and desktop computers used at home or at work. Describe the problem and the brand.",
    region: "chassis",
    slug: "laptop-desktop-service"
  },
  products: {
    title: "IT products",
    copy: "IT products supplied through the service centre. Call or send an enquiry to ask what is available.",
    region: "products",
    slug: "it-products"
  },
  amc: {
    title: "AMC support",
    copy: "AMC support for organisations and IT companies, covering repair, maintenance, laptop and desktop service, and IT products.",
    region: "chassis",
    slug: "amc-support"
  }
};

const REGION_LOOK = {
  display: { target: new THREE.Vector3(0.1, 1.02, -0.18), cam: new THREE.Vector3(1.72, 1.62, 4.15) },
  keyboard: { target: new THREE.Vector3(0.02, 0.28, 0.22), cam: new THREE.Vector3(1.48, 1.08, 3.85) },
  board: { target: new THREE.Vector3(0.0, 0.2, 0.12), cam: new THREE.Vector3(1.35, 0.98, 3.7) },
  vents: { target: new THREE.Vector3(-1.15, 0.28, 0.02), cam: new THREE.Vector3(-0.15, 1.18, 4.35) },
  chassis: { target: new THREE.Vector3(0.08, 0.52, 0.0), cam: new THREE.Vector3(2.05, 1.48, 4.7) },
  products: { target: new THREE.Vector3(1.72, 0.36, 0.58), cam: new THREE.Vector3(2.35, 1.22, 5.15) }
};

const PHONE_LOOK = {
  display: { target: new THREE.Vector3(0.02, 0.78, -0.04), cam: new THREE.Vector3(0.12, 1.38, 4.25) },
  keyboard: { target: new THREE.Vector3(0.02, 0.3, 0.28), cam: new THREE.Vector3(0.1, 1.05, 3.85) },
  board: { target: new THREE.Vector3(0.0, 0.22, 0.16), cam: new THREE.Vector3(0.08, 0.98, 3.75) },
  vents: { target: new THREE.Vector3(-0.42, 0.32, 0.04), cam: new THREE.Vector3(-0.08, 1.18, 4.15) },
  chassis: { target: new THREE.Vector3(0.06, 0.5, 0.0), cam: new THREE.Vector3(0.12, 1.4, 4.7) },
  products: { target: new THREE.Vector3(0.55, 0.34, 0.42), cam: new THREE.Vector3(0.28, 1.22, 4.85) }
};

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) {
    return false;
  }
}

function isPhone() {
  return window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;
}

function prefersReduce() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useStatic() {
  document.documentElement.classList.add("is-static");
  document.documentElement.classList.remove("is-live");
  const canvas = document.getElementById("bench");
  const fallback = document.getElementById("static-bench");
  if (canvas) canvas.hidden = true;
  if (fallback) fallback.hidden = false;
}

function scanMaterial(color, extras) {
  const mat = new THREE.MeshStandardMaterial(
    Object.assign(
      {
        color,
        metalness: 0.42,
        roughness: 0.38
      },
      extras || {}
    )
  );
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uScan = scanUniforms.uScan;
    shader.uniforms.uLock = scanUniforms.uLock;
    shader.uniforms.uLockMin = scanUniforms.uLockMin;
    shader.uniforms.uLockMax = scanUniforms.uLockMax;
    shader.uniforms.uTime = scanUniforms.uTime;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vScanWorld;"
      )
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvScanWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;"
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uScan;
        uniform float uLock;
        uniform float uTime;
        uniform vec3 uLockMin;
        uniform vec3 uLockMax;
        varying vec3 vScanWorld;`
      )
      .replace(
        "#include <dithering_fragment>",
        `
        float band = 1.0 - smoothstep(0.0, 0.07, abs(vScanWorld.x - uScan));
        float scanned = 1.0 - smoothstep(uScan - 0.03, uScan + 0.03, vScanWorld.x);
        vec3 heat = vec3(0.18, 0.92, 0.62);
        float sweep = 1.0 - uLock;
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.55 + heat * 0.22, scanned * 0.55 * sweep);
        gl_FragColor.rgb += vec3(1.0, 0.7, 0.16) * band * (1.15 + 0.5 * sweep);
        float gx = abs(fract(vScanWorld.z * 22.0) - 0.5);
        float gy = abs(fract(vScanWorld.y * 22.0) - 0.5);
        float grid = 1.0 - smoothstep(0.45, 0.5, min(gx, gy));
        gl_FragColor.rgb += vec3(0.25, 0.95, 0.72) * grid * scanned * 0.16 * sweep;
        float inLock =
          step(uLockMin.x, vScanWorld.x) * step(vScanWorld.x, uLockMax.x) *
          step(uLockMin.y, vScanWorld.y) * step(vScanWorld.y, uLockMax.y) *
          step(uLockMin.z, vScanWorld.z) * step(vScanWorld.z, uLockMax.z);
        float pulse = 0.55 + 0.45 * sin(uTime * 5.0);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.62, uLock * (1.0 - inLock) * 0.55);
        gl_FragColor.rgb += vec3(0.22, 0.95, 0.7) * inLock * uLock * 0.2;
        gl_FragColor.rgb += vec3(1.0, 0.82, 0.28) * inLock * uLock * pulse * 0.48;
        #include <dithering_fragment>
        `
      );
  };
  mat.customProgramCacheKey = () => "yrb-scan";
  return mat;
}

const scanUniforms = {
  uScan: { value: -2.4 },
  uLock: { value: 0 },
  uTime: { value: 0 },
  uLockMin: { value: new THREE.Vector3(-9, -9, -9) },
  uLockMax: { value: new THREE.Vector3(9, 9, 9) }
};

function addBox(parent, w, h, d, mat, x, y, z, r) {
  const geo = r
    ? new RoundedBoxGeometry(w, h, d, 3, r)
    : new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeScreenTexture() {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 400;
  const g = c.getContext("2d");
  g.fillStyle = "#071c16";
  g.fillRect(0, 0, 640, 400);
  g.strokeStyle = "rgba(90, 220, 170, 0.22)";
  g.lineWidth = 1;
  for (let x = 0; x <= 640; x += 32) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, 400);
    g.stroke();
  }
  for (let y = 0; y <= 400; y += 32) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(640, y);
    g.stroke();
  }
  g.fillStyle = "#c6f25a";
  g.font = "700 54px sans-serif";
  g.fillText("YRB", 36, 86);
  g.fillStyle = "rgba(238, 243, 246, 0.82)";
  g.font = "500 22px sans-serif";
  g.fillText("Service Centre", 36, 122);
  g.fillStyle = "rgba(255, 176, 32, 0.9)";
  g.fillRect(36, 150, 180, 4);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildLaptop(phone) {
  const root = new THREE.Group();
  const shell = scanMaterial(0x8b97a3, { metalness: 0.72, roughness: 0.28 });
  const dark = scanMaterial(0x1b232b, { metalness: 0.35, roughness: 0.42 });
  const keyMat = scanMaterial(0x2a333c, { metalness: 0.22, roughness: 0.48 });
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: makeScreenTexture(),
    metalness: 0.05,
    roughness: 0.2,
    emissive: 0x145c46,
    emissiveIntensity: 0.55,
    emissiveMap: null
  });
  screenMat.emissiveMap = screenMat.map;
  screenMat.onBeforeCompile = scanMaterial(0x12352c).onBeforeCompile;
  screenMat.customProgramCacheKey = () => "yrb-scan";

  const base = addBox(root, 3.15, 0.14, 2.15, shell, 0, 0.09, 0.05, 0.05);
  addBox(root, 2.55, 0.02, 0.95, dark, 0, 0.17, -0.18, 0.02);
  addBox(root, 0.92, 0.015, 0.58, dark, 0, 0.17, 0.68, 0.02);

  const keys = new THREE.Group();
  const cols = phone ? 10 : 14;
  const rows = phone ? 4 : 5;
  const keyGeo = new THREE.BoxGeometry(0.14, 0.03, 0.12);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = new THREE.Mesh(keyGeo, keyMat);
      key.position.set(-1.12 + c * 0.17, 0.195, -0.48 + r * 0.16);
      keys.add(key);
    }
  }
  root.add(keys);

  const board = addBox(root, 2.7, 0.03, 1.7, scanMaterial(0x1a4a32, { metalness: 0.2, roughness: 0.55, emissive: 0x0a2a1c, emissiveIntensity: 0.25 }), 0, 0.12, 0.05, 0.02);
  board.visible = true;

  const lid = new THREE.Group();
  lid.position.set(0, 0.16, -1.02);
  lid.rotation.x = -2.05;
  addBox(lid, 3.15, 0.08, 2.05, shell, 0, 0.04, 1.02, 0.04);
  screenMat.side = THREE.DoubleSide;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.82, 1.74), screenMat);
  screen.rotation.x = Math.PI / 2;
  screen.position.set(0, -0.002, 1.02);
  lid.add(screen);
  root.add(lid);

  const ventMat = scanMaterial(0x0d1216, { metalness: 0.4, roughness: 0.4 });
  for (let i = 0; i < 7; i++) {
    addBox(root, 0.04, 0.05, 0.18, ventMat, -1.58, 0.1, -0.55 + i * 0.16, 0);
  }

  root.scale.setScalar(phone ? 0.98 : 1.12);
  root.userData.parts = { base, lid, keys, board };
  return root;
}

function buildProducts(phone) {
  const g = new THREE.Group();
  const mat = scanMaterial(0x3a3328, { metalness: 0.25, roughness: 0.5 });
  const mat2 = scanMaterial(0x243038, { metalness: 0.35, roughness: 0.42 });
  addBox(g, 0.55, 0.18, 0.42, mat, 1.85, 0.18, 0.55, 0.03);
  addBox(g, 0.48, 0.14, 0.36, mat2, 1.95, 0.34, 0.5, 0.03);
  if (!phone) addBox(g, 0.32, 0.22, 0.28, mat, 2.15, 0.2, 0.95, 0.03);
  return g;
}

function regionBounds(name, laptop, products) {
  const box = new THREE.Box3();
  if (name === "display") {
    box.setFromObject(laptop.userData.parts.lid);
  } else if (name === "keyboard") {
    box.setFromObject(laptop.userData.parts.keys);
  } else if (name === "board") {
    box.setFromObject(laptop.userData.parts.base);
    box.max.y = 0.3;
    box.min.y = -0.02;
  } else if (name === "vents") {
    box.set(new THREE.Vector3(-1.75, 0.0, -0.9), new THREE.Vector3(-1.35, 0.35, 0.9));
  } else if (name === "products") {
    box.setFromObject(products);
  } else {
    box.setFromObject(laptop);
  }
  box.expandByScalar(0.06);
  return box;
}

function bindUi(api) {
  const card = document.getElementById("lock-card");
  const title = document.getElementById("lock-title");
  const copy = document.getElementById("lock-copy");
  const close = document.getElementById("lock-close");
  const enquiry = document.getElementById("lock-enquiry");
  const whatsapp = document.getElementById("lock-whatsapp");
  const pageLink = document.getElementById("lock-page");
  const chips = Array.from(document.querySelectorAll(".chip"));
  if (!card || !title || !copy || !close) return { open() {}, shut() {} };

  function setChip(id) {
    chips.forEach((chip) => chip.classList.toggle("is-on", chip.dataset.service === id));
  }

  function open(id) {
    const info = SERVICES[id];
    if (!info) return;
    title.textContent = info.title;
    copy.textContent = info.copy;
    if (enquiry) enquiry.href = "/contact?service=" + encodeURIComponent(info.title);
    if (pageLink && info.slug) pageLink.href = "/services/" + info.slug;
    if (whatsapp && info.title) {
      const phrase = info.title === "AMC support" || info.title === "IT products" ? info.title : info.title.toLowerCase();
      whatsapp.href =
        "https://wa.me/919739586645?text=" +
        encodeURIComponent("Hello YRB Service Centre, I need " + phrase + " in Hoskote.");
    }
    card.hidden = false;
    setChip(id);
    const hero = document.querySelector(".hero");
    if (hero) hero.classList.add("is-locked");
    if (api && api.lock) api.lock(info.region);
    revealLock();
    requestAnimationFrame(() => {
      revealLock();
      window.setTimeout(revealLock, 180);
    });
  }

  function revealLock() {
    if (card.hidden) return;
    const header = document.querySelector(".top");
    const headerH = header ? header.getBoundingClientRect().height : 76;
    const phone = window.matchMedia("(max-width: 900px)").matches;
    const bar = phone ? (document.querySelector(".mobile-bar")?.getBoundingClientRect().height || 64) : 0;
    const stage = document.getElementById("hero-stage");
    const anchor = stage || card;
    const stageRect = anchor.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const topLimit = headerH + 8;
    const scroller = document.body.scrollHeight > document.body.clientHeight + 2 ? document.body : null;
    const viewBottom = scroller ? scroller.getBoundingClientRect().bottom : window.innerHeight - bar;
    const bottomLimit = viewBottom - 12;
    const stageVisible = stageRect.bottom > topLimit + 80 && stageRect.top < bottomLimit - 40;
    const cardVisible = cardRect.top >= topLimit - 4 && cardRect.bottom <= bottomLimit + 4;
    if (stageVisible && cardVisible) return;
    const scrollY = scroller ? scroller.scrollTop : window.scrollY;
    const top = stageRect.top + scrollY - topLimit;
    if (scroller) scroller.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    else window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
  }

  function shut() {
    card.hidden = true;
    setChip(null);
    const hero = document.querySelector(".hero");
    if (hero) hero.classList.remove("is-locked");
    if (api && api.unlock) api.unlock();
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => open(chip.dataset.service));
  });
  document.querySelectorAll("[data-lock]").forEach((btn) => {
    btn.addEventListener("click", () => open(btn.getAttribute("data-lock")));
  });
  close.addEventListener("click", shut);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") shut();
  });

  return { open, shut };
}

function startLive() {
  const canvas = document.getElementById("bench");
  const stage = document.getElementById("hero-stage");
  if (!canvas || !stage) {
    useStatic();
    bindUi(null);
    return;
  }

  const phone = isPhone();
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !phone,
    alpha: true,
    powerPreference: phone ? "low-power" : "high-performance"
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.shadowMap.enabled = !phone;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05070a, 0.045);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
  const camHome = phone ? new THREE.Vector3(0.12, 1.52, 4.95) : new THREE.Vector3(2.15, 1.55, 4.85);
  const lookHome = phone ? new THREE.Vector3(0.08, 0.58, 0.0) : new THREE.Vector3(0.05, 0.72, 0.0);
  camera.position.copy(camHome);
  camera.lookAt(lookHome);

  const hemi = new THREE.HemisphereLight(0xdce8ef, 0x1a140c, 0.82);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe2b0, 2.15);
  key.position.set(3.4, 5.6, 2.6);
  key.castShadow = !phone;
  if (!phone) {
    key.shadow.mapSize.set(1536, 1536);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 18;
    key.shadow.bias = -0.0008;
  }
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x6ad0c0, 0.62);
  rim.position.set(-3.6, 2.4, -2.4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0x8fb4ff, 0.28);
  fill.position.set(0.4, 1.6, 4.2);
  scene.add(fill);
  const scanLight = new THREE.PointLight(0xffb020, 3.1, 7.2, 1.7);
  scene.add(scanLight);
  const glowLight = new THREE.PointLight(0x7dffc8, 0.55, 6, 2);
  glowLight.position.set(0.2, 1.1, 0.2);
  scene.add(glowLight);

  const benchMat = new THREE.MeshStandardMaterial({
    color: 0x141a20,
    metalness: 0.78,
    roughness: 0.26
  });
  const bench = new THREE.Mesh(new RoundedBoxGeometry(7.4, 0.16, 4.4, 2, 0.06), benchMat);
  bench.position.y = -0.02;
  bench.receiveShadow = true;
  scene.add(bench);

  const grid = new THREE.GridHelper(7.2, phone ? 12 : 24, 0x3a4a42, 0x1c2824);
  grid.position.y = 0.07;
  scene.add(grid);

  const gantryMat = new THREE.MeshStandardMaterial({ color: 0x8b949c, metalness: 0.7, roughness: 0.28 });
  const postL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.5, 0.08), gantryMat);
  const postR = postL.clone();
  postL.position.set(-2.55, 1.25, -1.55);
  postR.position.set(2.55, 1.25, -1.55);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.07, 0.07), gantryMat);
  rail.position.set(0, 2.48, -1.55);
  scene.add(postL, postR, rail);

  const laptop = buildLaptop(phone);
  scene.add(laptop);
  const products = buildProducts(phone);
  scene.add(products);

  const planeGeo = new THREE.PlaneGeometry(0.055, 3.1);
  const planeMat = new THREE.MeshBasicMaterial({
    color: 0xffc14a,
    transparent: true,
    opacity: 0.95,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false
  });
  const scanPlane = new THREE.Mesh(planeGeo, planeMat);
  scanPlane.rotation.y = Math.PI / 2;
  scene.add(scanPlane);

  const glowGeo = new THREE.PlaneGeometry(0.55, 3.1);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xffb020,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const scanGlow = new THREE.Mesh(glowGeo, glowMat);
  scanGlow.rotation.y = Math.PI / 2;
  scene.add(scanGlow);

  const dustCount = phone ? 90 : 280;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 7.2;
    dustPos[i * 3 + 1] = Math.random() * 2.8;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 4.4;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      color: 0xffe2b0,
      size: phone ? 0.018 : 0.016,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  scene.add(dust);

  const pCount = phone ? 70 : 220;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = 0;
    pPos[i * 3 + 1] = Math.random() * 2.4;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const points = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      color: 0xffd27a,
      size: phone ? 0.035 : 0.028,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  scene.add(points);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.9, 32),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.075;
  scene.add(shadow);

  const fallback = document.getElementById("static-bench");
  canvas.hidden = false;
  let shown = false;
  function revealLive() {
    if (shown) return;
    shown = true;
    document.documentElement.classList.add("is-live");
    document.documentElement.classList.remove("is-static");
    if (fallback) fallback.hidden = true;
  }

  let locked = false;
  let lockRegion = null;
  let lockBounds = null;
  let scanX = -2.35;
  let scanDir = 1;
  let scanTarget = null;
  const camGoal = camHome.clone();
  const lookGoal = lookHome.clone();
  const pointer = { x: 0, y: 0 };
  let running = true;
  let frame = 0;
  let last = performance.now();

  function resize() {
    const w = stage.clientWidth || window.innerWidth;
    const h = stage.clientHeight || Math.round(window.innerHeight * 0.7);
    const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  stage.addEventListener("pointermove", (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  });

  const raycaster = new THREE.Raycaster();
  const pointerN = new THREE.Vector2();
  canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    pointerN.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointerN.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerN, camera);
    const hits = raycaster.intersectObjects([laptop, products], true);
    if (!hits.length) return;
    const p = hits[0].point;
    let id = "machine";
    if (hits[0].object.parent === products || products.children.includes(hits[0].object) || p.x > 1.45) id = "products";
    else if (p.y > 0.55) id = "display";
    else if (p.z > 0.0 && p.y < 0.4) id = "keyboard";
    else if (p.x < -1.3) id = "preventive";
    const chip = document.querySelector('.chip[data-service="' + id + '"]');
    if (chip) chip.click();
  });

  const api = {
    lock(region) {
      locked = true;
      lockRegion = region;
      const table = phone ? PHONE_LOOK : REGION_LOOK;
      const look = table[region] || table.chassis;
      lookGoal.copy(look.target);
      camGoal.copy(look.cam);
      const bounds = regionBounds(region, laptop, products);
      lockBounds = bounds;
      scanUniforms.uLockMin.value.copy(bounds.min);
      scanUniforms.uLockMax.value.copy(bounds.max);
      scanTarget = (bounds.min.x + bounds.max.x) * 0.5;
      scanX = scanTarget;
      scanUniforms.uScan.value = scanX;
      scanUniforms.uLock.value = 1;
    },
    unlock() {
      locked = false;
      lockRegion = null;
      lockBounds = null;
      scanTarget = null;
      lookGoal.copy(lookHome);
      camGoal.copy(camHome);
      scanUniforms.uLock.value = 0;
    }
  };
  bindUi(api);
  const bootLock = new URLSearchParams(location.search).get("lock");
  if (bootLock) {
    const chip = document.querySelector('.chip[data-service="' + bootLock + '"]');
    if (chip) chip.click();
  }

  function tick(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    scanUniforms.uTime.value += dt;

    if (locked && scanTarget != null) {
      scanX += (scanTarget - scanX) * (1 - Math.pow(0.00002, dt));
    } else {
      scanX += scanDir * dt * 1.15;
      if (scanX > 2.35) {
        scanX = 2.35;
        scanDir = -1;
      } else if (scanX < -2.35) {
        scanX = -2.35;
        scanDir = 1;
      }
    }
    scanUniforms.uScan.value = scanX;
    let beamY = 1.35;
    let beamZ = 0.05;
    let beamH = 3.1;
    if (locked && lockBounds) {
      beamY = (lockBounds.min.y + lockBounds.max.y) * 0.5;
      beamZ = (lockBounds.min.z + lockBounds.max.z) * 0.5;
      beamH = Math.max(0.55, lockBounds.max.y - lockBounds.min.y + 0.28);
    }
    scanPlane.scale.y = beamH / 3.1;
    scanGlow.scale.y = beamH / 3.1;
    scanPlane.position.set(scanX, beamY, beamZ);
    scanGlow.position.set(scanX, beamY, beamZ);
    scanPlane.renderOrder = 4;
    scanGlow.renderOrder = 3;
    scanLight.position.set(scanX, beamY, beamZ + 0.35);
    points.position.x = scanX;
    const attr = points.geometry.attributes.position;
    for (let i = 0; i < pCount; i++) {
      attr.array[i * 3 + 1] += Math.sin(now * 0.003 + i) * 0.002;
    }
    attr.needsUpdate = true;

    laptop.rotation.y = pointer.x * 0.08;
    laptop.rotation.x = pointer.y * 0.03;

    const idle = locked ? 0 : 1;
    const drift = new THREE.Vector3(
      pointer.x * 0.18 + Math.sin(now * 0.00022) * 0.12 * idle,
      -pointer.y * 0.1 + Math.cos(now * 0.00018) * 0.05 * idle,
      Math.sin(now * 0.00016) * 0.08 * idle
    );
    camera.position.lerp(camGoal.clone().add(drift), 1 - Math.pow(0.002, dt));
    camera.lookAt(lookGoal);

    const dustAttr = dust.geometry.attributes.position;
    for (let i = 0; i < dustCount; i++) {
      dustAttr.array[i * 3 + 1] += Math.sin(now * 0.0007 + i) * 0.0014;
      if (dustAttr.array[i * 3 + 1] > 2.9) dustAttr.array[i * 3 + 1] = 0.05;
    }
    dustAttr.needsUpdate = true;
    glowLight.intensity = 0.42 + Math.sin(now * 0.002) * 0.12;

    renderer.render(scene, camera);
    revealLive();
    if (running) frame = requestAnimationFrame(tick);
  }

  function onVisibility() {
    running = document.visibilityState === "visible";
    if (running) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  document.addEventListener("visibilitychange", onVisibility);

  const io = new IntersectionObserver(
    (entries) => {
      const vis = entries[0] && entries[0].isIntersecting;
      running = vis && document.visibilityState === "visible";
      if (running) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    { threshold: 0.05 }
  );
  io.observe(stage);

  frame = requestAnimationFrame(tick);

  liveCleanup = () => {
    running = false;
    cancelAnimationFrame(frame);
    io.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    renderer.dispose();
  };
}

function boot() {
  if (prefersReduce() || !webglAvailable()) {
    useStatic();
    bindUi({
      lock() {},
      unlock() {}
    });
    return;
  }
  try {
    startLive();
  } catch (err) {
    console.warn(err);
    useStatic();
    bindUi({ lock() {}, unlock() {} });
  }
}

export function startScan() {
  if (scanStarted) return;
  scanStarted = true;
  boot();
}

export function stopScan() {
  scanStarted = false;
  if (liveCleanup) {
    liveCleanup();
    liveCleanup = null;
  }
  document.documentElement.classList.remove("is-live");
}
