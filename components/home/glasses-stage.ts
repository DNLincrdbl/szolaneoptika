/*
 * The 3D pair behind the "Minden rétegben pontosság." section: plain three.js, loaded only when the section is near.
 *
 * The model ("Glasses" by Ahmad Riazi, CC BY 4.0) is stored in raw units where the frame is about 10.5 wide,
 * the front faces +z and the temples run back to -z. Everything below is placed with raw coordinates and
 * converted by `N`, which centres the front of the frame on the origin at a fifth of the size.
 *
 * Scroll gives one number, the stop the visitor has reached (0 … STOPS.length - 1). The stage eases its own copy
 * of that number towards it, so the camera glides however coarse the wheel is, and everything (camera, hairlines,
 * labels) is read from the eased number in the same frame.
 */

import type * as T from "three";

type V3 = [number, number, number];

/*
 * The two candidate pairs. Each says where its file is, how to bring it into the shared frame (front centred on
 * the origin, about 2.05 wide, facing +z) and where its parts are in that frame.
 */
const C: V3 = [13.93, 2.0, 4.3];
const K = 0.2;
const N = (p: V3): V3 => [(p[0] - C[0]) * K, (p[1] - C[1]) * K, (p[2] - C[2]) * K];
// the second file is already in metres-ish units, z up: its x stays, its height is z and its depth is -y
const W = (p: V3): V3 => [p[0] + 0.01, p[2] - 0.275, -p[1]];

export const MODELS = {
  riazi: {
    src: "/media/szemuveg-3d.glb",
    credit: { author: "Ahmad Riazi", href: "https://sketchfab.com/3d-models/glasses-1620b0155c7b4948bdf71f2f8af390b9" },
    scale: 1000 * K,
    offset: [-C[0] * K, -C[1] * K, -C[2] * K] as V3,
    anchors: [N([8.86, 3.3, 4.05]), N([13.93, 2.78, 4.78]), N([11.0, 2.35, 5.02]), N([16.9, 2.4, 5.02])],
    centres: [N([11.32, 1.92, 5.04]), N([16.52, 1.92, 5.04])],
    keep: false,
  },
  kinokoda: {
    src: "/media/szemuveg-3d-2.glb",
    credit: { author: "Dokono Kinokoda", href: "https://sketchfab.com/3d-models/glasses-2-e009982029d84569b653614784e0457d" },
    scale: 1,
    offset: [0.01, -0.275, 0] as V3,
    anchors: [W([-1.03, 0.04, 0.44]), W([-0.01, -0.06, 0.42]), W([-0.55, -0.02, 0.33]), W([0.55, -0.02, 0.34])],
    centres: [W([-0.5, -0.02, 0.27]), W([0.49, -0.02, 0.27])],
    keep: true,
  },
};

export const MODEL = MODELS.kinokoda;

type Stop = { pos: V3; look: V3 };
export type Story = { anchors: V3[]; centres: V3[]; stops: Stop[]; dimAt: number };

/*
 * The camera walks: an opening overview, one stop per part (in the order of the parts on the page), and a
 * closing overview where every label is drawn. Anchors are where each part's hairline starts.
 */
export const STORIES = {
  // home: what a pair is made of
  layers: {
    anchors: MODEL.anchors,
    centres: MODEL.centres,
    dimAt: 2,
    stops: [
      { pos: [1.5, 0.85, 3.7], look: [0, 0.12, -0.45] },
      { pos: [-2.5, 0.8, 1.2], look: [-0.82, 0.12, -0.25] },
      { pos: [0, 0.14, 2.75], look: [0, 0.02, 0] },
      { pos: [-1.3, 0.32, 1.85], look: [-0.48, 0.0, 0.06] },
      { pos: [1.95, 0.5, 1.45], look: [0.46, 0.0, 0.06] },
      { pos: [-1.0, 0.6, 3.2], look: [0, -0.04, -0.4] },
    ],
  },
  // glasses page: what we adjust when we fit a pair (only the second model has real pads and hinges)
  fit: {
    anchors: [W([-0.14, 0.03, 0.19]), W([0.92, 1.99, 0.04]), W([-0.97, 0.0, 0.27]), W([1.03, 0.06, 0.44])],
    centres: [],
    dimAt: -1,
    stops: [
      { pos: [-1.5, 0.85, 3.7], look: [0, 0.12, -0.45] },
      { pos: [-0.85, -0.55, 1.65], look: [-0.08, -0.07, -0.03] },
      { pos: [3.1, 0.35, -1.4], look: [0.9, 0.15, -1.1] },
      { pos: [-3.0, 0.05, 0.05], look: [-0.9, 0.0, -0.35] },
      { pos: [1.85, 0.75, 0.85], look: [1.0, 0.12, -0.1] },
      { pos: [0.95, 0.7, 3.4], look: [0, -0.04, -0.5] },
    ],
  },
} satisfies Record<string, Story>;
export type StoryName = keyof typeof STORIES;
/** Every story has the same number of stops: an overview, four parts, an overview. */
export const LAST = 5;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Each stop holds for a while before the camera moves on, so a label can be read. */
function stopBlend(s: number) {
  const i = Math.min(Math.floor(s), LAST - 1);
  const f = s - i;
  return { i, t: ease(clamp((f - 0.18) / 0.64)) };
}

export type Frame = {
  /** px within the stage, or null when behind the camera */
  anchors: ({ x: number; y: number } | null)[];
  centres: ({ x: number; y: number } | null)[];
  s: number;
};

export async function createStage(canvas: HTMLCanvasElement, opts: { story: StoryName; onReady: () => void }) {
  const story: Story = STORIES[opts.story];
  const THREE = await import("three");
  const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();

  /*
   * A product-photo studio, built as an environment: a dark room with softboxes. The big overhead box and the
   * tall strips either side are what a glossy frame reflects as long clean highlights; nothing else lights the pair.
   */
  const studio = new THREE.Scene();
  studio.background = new THREE.Color("#0b0d0c");
  const box = new THREE.PlaneGeometry(1, 1);
  const softbox = (w: number, h: number, power: number, at: V3, tint = "#ffffff") => {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide });
    const panel = new THREE.Mesh(box, m);
    panel.scale.set(w, h, 1);
    panel.position.set(...at);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
    return m;
  };
  const boxes = [
    softbox(9, 4, 5, [0, 6, 1.5]), // overhead key
    softbox(1.4, 7, 9, [-6, 1.2, 2.5]), // left strip
    softbox(1.4, 7, 6, [6, 1, 1.5], "#f3fff8"), // right strip, a touch cooler
    softbox(6, 0.5, 1.2, [0, 3.2, 7]), // thin front fill above the camera, a clean line in the lenses
    softbox(12, 3, 0.35, [0, -5, 0], "#a9c9b8"), // green bounce from the floor, the shop's colour
    softbox(3, 3, 3.5, [0, 2.5, -6]), // back light for the rim
  ];
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, 0.02).texture;
  scene.environmentIntensity = 1;
  boxes.forEach((m) => m.dispose());
  box.dispose();

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
  const pair = new THREE.Group();
  const model = new THREE.Group();
  pair.add(model);
  scene.add(pair);

  // dark espresso acetate under a hard lacquer: the colour shows in the shadows, the softboxes in the coat
  const acetate = new THREE.MeshPhysicalMaterial({
    color: "#3a1f12",
    roughness: 0.38,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    side: THREE.DoubleSide,
  });
  // clear lenses: no body colour, only what they reflect, added over the page, with a faint coating sheen
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#000000",
    roughness: 0.02,
    metalness: 0,
    transparent: true,
    opacity: 0.1,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    iridescence: 0.35,
    iridescenceIOR: 1.45,
    iridescenceThicknessMinimum: 280,
    iridescenceThicknessMaximum: 480,
    specularIntensity: 1,
    envMapIntensity: 1.1,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const gltf = await new GLTFLoader().loadAsync(MODEL.src);
  gltf.scene.traverse((o) => {
    const mesh = o as T.Mesh;
    if (!mesh.isMesh) return;
    if (MODEL.keep) {
      // keep the file's frame, hinges and pads; its lenses are an opaque black shell plus a faint film, so
      // the shell becomes our clear glass and the film goes
      const name = (mesh.material as T.Material).name;
      if (name === "material_4") {
        mesh.material = glass;
        mesh.renderOrder = 2;
      } else if (name === "material_9") mesh.visible = false;
      return;
    }
    const isGlass = /glass/i.test((mesh.material as T.Material).name) || /Glass/.test(mesh.name);
    mesh.material = isGlass ? glass : acetate;
    mesh.renderOrder = isGlass ? 2 : 1;
  });
  model.add(gltf.scene);
  model.scale.setScalar(MODEL.scale);
  model.position.set(...MODEL.offset);

  const anchorV = story.anchors.map((a) => new THREE.Vector3(...a));
  const centreV = story.centres.map((a) => new THREE.Vector3(...a));
  const stopPos = story.stops.map((s) => new THREE.Vector3(...s.pos));
  const stopLook = story.stops.map((s) => new THREE.Vector3(...s.look));
  const pos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  let w = 1;
  let h = 1;
  let far = 1; // how much further the camera stands on narrow screens
  let lift = 0; // share of the height the picture is shifted up, to leave room for a label below
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

  function resize(width: number, height: number, narrow: boolean) {
    w = Math.max(1, width);
    h = Math.max(1, height);
    renderer.setSize(w, h, false);
    const aspect = w / h;
    // keep about the same horizontal view on every screen; on tall screens widen the lens a little and step back
    const hHalf = Math.atan(Math.tan((30 * Math.PI) / 360) * (16 / 9));
    const vHalf = Math.min(Math.atan(Math.tan(hHalf) / aspect), (58 * Math.PI) / 360);
    camera.fov = (vHalf * 360) / Math.PI;
    camera.aspect = aspect;
    // on phones let the pair fill the width rather than keep the whole desktop margin
    far = Math.pow(Math.max(1, Math.tan(hHalf) / (Math.tan(vHalf) * aspect)), 0.6);
    lift = narrow ? 0.05 : 0;
    if (lift) camera.setViewOffset(w, h, 0, h * lift, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }

  function project(v: T.Vector3) {
    tmp.copy(v).applyMatrix4(pair.matrixWorld).project(camera);
    if (tmp.z > 1) return null;
    return { x: (tmp.x * 0.5 + 0.5) * w, y: (-tmp.y * 0.5 + 0.5) * h };
  }

  let clock = performance.now();
  function frame(s: number, now: number): Frame {
    const dt = Math.min(0.05, (now - clock) / 1000);
    clock = now;
    const { i, t } = stopBlend(clamp(s, 0, LAST));
    pos.lerpVectors(stopPos[i], stopPos[i + 1], t);
    look.lerpVectors(stopLook[i], stopLook[i + 1], t);
    // step back along the line of sight on narrow screens
    pos.sub(look).multiplyScalar(far).add(look);
    camera.position.copy(pos);
    camera.lookAt(look);

    // a slow breath and a little give towards the pointer keep the pair from looking frozen
    const k = 1 - Math.exp(-dt * 3);
    tilt.x += (tilt.tx - tilt.x) * k;
    tilt.y += (tilt.ty - tilt.y) * k;
    const breath = Math.sin(now / 2600) * 0.025;
    pair.rotation.set(tilt.y * 0.05 + breath * 0.4, tilt.x * 0.09 + breath, 0);
    pair.updateMatrixWorld();

    renderer.render(scene, camera);
    return { anchors: anchorV.map(project), centres: centreV.map(project), s };
  }

  opts.onReady();

  return {
    resize,
    frame,
    pointer(x: number, y: number) {
      tilt.tx = x;
      tilt.ty = y;
    },
    dispose() {
      renderer.dispose();
      pmrem.dispose();
      acetate.dispose();
      glass.dispose();
      scene.environment?.dispose();
      gltf.scene.traverse((o) => (o as T.Mesh).geometry?.dispose());
    },
  };
}

export type Stage = Awaited<ReturnType<typeof createStage>>;
