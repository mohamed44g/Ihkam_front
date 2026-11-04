"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";

type SceneMaterials = {
  walnut: THREE.MeshStandardMaterial;
  walnutDark: THREE.MeshStandardMaterial;
  leather: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
  marble: THREE.MeshStandardMaterial;
  floorWood: THREE.MeshStandardMaterial;
  burgundy: THREE.MeshStandardMaterial;
  paper: THREE.MeshStandardMaterial;
  green: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
};

type CameraFrame = {
  progress: number;
  position: THREE.Vector3;
  target: THREE.Vector3;
};

function addBox(
  parent: THREE.Object3D,
  size: [number, number, number],
  position: [number, number, number],
  material: THREE.Material,
  rotation: [number, number, number] = [0, 0, 0],
) {
  const shortestSide = Math.min(...size);
  const radius = Math.min(0.035, shortestSide * 0.12);
  const geometry = radius > 0.004
    ? new RoundedBoxGeometry(size[0], size[1], size[2], 2, radius)
    : new THREE.BoxGeometry(...size);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addCylinder(
  parent: THREE.Object3D,
  radiusTop: number,
  radiusBottom: number,
  height: number,
  position: [number, number, number],
  material: THREE.Material,
  radialSegments = 24,
) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radialSegments),
    material,
  );
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function createChair(
  parent: THREE.Object3D,
  position: [number, number, number],
  rotationY: number,
  materials: SceneMaterials,
) {
  const chair = new THREE.Group();
  chair.position.set(...position);
  chair.rotation.y = rotationY;
  parent.add(chair);

  addBox(chair, [1.08, 0.17, 1.02], [0, 0.78, 0], materials.leather);
  addBox(chair, [1.08, 1.18, 0.17], [0, 1.42, 0.43], materials.leather, [0.07, 0, 0]);
  addBox(chair, [0.14, 0.82, 0.14], [-0.42, 0.38, -0.34], materials.walnutDark);
  addBox(chair, [0.14, 0.82, 0.14], [0.42, 0.38, -0.34], materials.walnutDark);
  addBox(chair, [0.14, 0.82, 0.14], [-0.42, 0.38, 0.34], materials.walnutDark);
  addBox(chair, [0.14, 0.82, 0.14], [0.42, 0.38, 0.34], materials.walnutDark);
  addBox(chair, [0.13, 0.13, 1.02], [-0.61, 1.08, 0], materials.walnut);
  addBox(chair, [0.13, 0.13, 1.02], [0.61, 1.08, 0], materials.walnut);
  return chair;
}

function replaceChairWithModel(
  chair: THREE.Group,
  source: THREE.Object3D,
  targetHeight: number,
) {
  chair.clear();
  const model = source.clone(true);
  model.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });
  const initialBounds = new THREE.Box3().setFromObject(model);
  const size = initialBounds.getSize(new THREE.Vector3());
  const modelScale = targetHeight / Math.max(size.y, 0.001);
  model.scale.setScalar(modelScale);
  model.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(model);
  const center = bounds.getCenter(new THREE.Vector3());
  model.position.set(-center.x, -bounds.min.y, -center.z);
  chair.add(model);
}

function addFramedArtwork(
  parent: THREE.Object3D,
  source: THREE.Object3D,
  position: [number, number, number],
  rotationY: number,
) {
  const anchor = new THREE.Group();
  anchor.position.set(...position);
  anchor.rotation.y = rotationY;
  parent.add(anchor);

  const model = source.clone(true);
  model.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });
  const initialBounds = new THREE.Box3().setFromObject(model);
  const size = initialBounds.getSize(new THREE.Vector3());
  const modelScale = 1.55 / Math.max(size.y, 0.001);
  model.scale.setScalar(modelScale);
  model.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(model);
  const center = bounds.getCenter(new THREE.Vector3());
  model.position.set(-center.x, -center.y, -center.z);
  anchor.add(model);
}

function createBookcase(
  parent: THREE.Object3D,
  position: [number, number, number],
  rotationY: number,
  materials: SceneMaterials,
) {
  const bookcase = new THREE.Group();
  bookcase.position.set(...position);
  bookcase.rotation.y = rotationY;
  parent.add(bookcase);

  const bookColors = [0x321a18, 0x5a2326, 0x26372e, 0x1d2938, 0x6a4932, 0x807052, 0x282728];
  const bookMaterials = bookColors.map((color, index) => new THREE.MeshStandardMaterial({
    color,
    roughness: 0.56 + (index % 3) * 0.08,
    metalness: 0.015,
  }));
  const pageEdgeMaterial = new THREE.MeshStandardMaterial({
    color: 0xcbbfa8,
    roughness: 0.92,
    metalness: 0,
  });
  const bookLabelMaterial = new THREE.MeshStandardMaterial({
    color: 0xc4a66f,
    roughness: 0.3,
    metalness: 0.56,
  });
  const shelfLightMaterial = new THREE.MeshStandardMaterial({
    color: 0xffe1ad,
    emissive: 0xffb65f,
    emissiveIntensity: 2.2,
    roughness: 0.34,
  });

  // A proper built-in carcass: recessed back, substantial sides and layered crown moulding.
  addBox(bookcase, [4.28, 4.02, 0.18], [0, 2.12, 0.08], materials.walnutDark);
  addBox(bookcase, [4.05, 3.76, 0.08], [0, 2.16, -0.035], materials.walnut);
  [-2.14, 2.14].forEach((x) => {
    addBox(bookcase, [0.27, 4.2, 0.68], [x, 2.16, -0.2], materials.walnutDark);
    addBox(bookcase, [0.075, 3.88, 0.73], [x * 0.958, 2.16, -0.25], materials.brass);
  });
  addBox(bookcase, [4.82, 0.22, 0.82], [0, 4.36, -0.18], materials.walnutDark);
  addBox(bookcase, [4.55, 0.12, 0.76], [0, 4.18, -0.22], materials.brass);
  addBox(bookcase, [4.64, 0.15, 0.76], [0, 0.1, -0.2], materials.walnutDark);

  // Lower cabinet doors give the unit believable weight and hide the visual clutter at desk height.
  addBox(bookcase, [4.1, 1.18, 0.48], [0, 0.72, -0.2], materials.walnutDark);
  [-1.53, -0.51, 0.51, 1.53].forEach((x, index) => {
    addBox(bookcase, [0.92, 0.91, 0.1], [x, 0.75, -0.51], materials.walnut);
    addBox(bookcase, [0.66, 0.64, 0.055], [x, 0.75, -0.585], materials.walnutDark);
    addBox(bookcase, [0.71, 0.035, 0.025], [x, 1.085, -0.63], materials.brass);
    addCylinder(
      bookcase,
      0.035,
      0.035,
      0.08,
      [x + (index < 2 ? 0.31 : -0.31), 0.75, -0.66],
      materials.brass,
      16,
    ).rotation.x = Math.PI / 2;
  });

  const shelfLevels = [1.34, 2.25, 3.16, 4.03];
  shelfLevels.forEach((y, index) => {
    addBox(bookcase, [4.12, 0.15, 0.63], [0, y, -0.28], materials.walnutDark);
    addBox(bookcase, [4.18, 0.035, 0.67], [0, y + 0.085, -0.3], materials.brass);
    if (index < shelfLevels.length - 1) {
      addBox(bookcase, [3.88, 0.018, 0.03], [0, y + 0.77, -0.565], shelfLightMaterial);
    }
  });
  [-0.69, 0.69].forEach((x) => {
    addBox(bookcase, [0.13, 2.72, 0.58], [x, 2.7, -0.26], materials.walnutDark);
    addBox(bookcase, [0.035, 2.62, 0.61], [x, 2.7, -0.585], materials.brass);
  });

  const addStandingBook = (
    x: number,
    baseY: number,
    width: number,
    height: number,
    depth: number,
    material: THREE.MeshStandardMaterial,
    tilt: number,
    decorated: boolean,
  ) => {
    const book = new THREE.Group();
    book.position.set(x, baseY, -0.34);
    book.rotation.z = tilt;
    bookcase.add(book);
    addBox(book, [width, height, depth], [0, height / 2, 0], material);
    addBox(book, [width * 0.76, 0.012, depth * 0.76], [0, height + 0.009, 0.01], pageEdgeMaterial);
    addBox(book, [width * 0.77, height * 0.9, 0.012], [0, height * 0.5, -depth / 2 - 0.011], material);
    if (decorated) {
      [-0.36, -0.25, 0.29, 0.4].forEach((ratio) => {
        addBox(book, [width * 0.8, 0.016, 0.018], [0, height * (0.5 + ratio), -depth / 2 - 0.019], bookLabelMaterial);
      });
      addBox(book, [width * 0.6, height * 0.13, 0.02], [0, height * 0.61, -depth / 2 - 0.021], bookLabelMaterial);
    }
  };

  // Dense, irregular clusters with subtle lean and deliberate gaps instead of floating identical blocks.
  for (let shelf = 0; shelf < 3; shelf += 1) {
    for (let bay = 0; bay < 3; bay += 1) {
      const bayLeft = -1.96 + bay * 1.38;
      let cursor = bayLeft + 0.08;
      const count = 6 + ((shelf + bay) % 2);
      for (let index = 0; index < count; index += 1) {
        const width = 0.12 + ((index * 5 + shelf * 3 + bay) % 4) * 0.025;
        const height = 0.54 + ((index * 7 + shelf * 2 + bay * 3) % 5) * 0.045;
        const depth = 0.34 + ((index + bay) % 3) * 0.035;
        const tilt = index === count - 1 && (shelf + bay) % 2 === 0
          ? (bay === 2 ? -0.075 : 0.075)
          : ((index % 5) - 2) * 0.006;
        addStandingBook(
          cursor + width / 2,
          shelfLevels[shelf] + 0.1,
          width,
          height,
          depth,
          bookMaterials[(Math.floor(index / 3) + shelf * 2 + bay) % bookMaterials.length],
          tilt,
          index % 3 === 0,
        );
        cursor += width + 0.018;
        if (index === 2 && (bay + shelf) % 2 === 1) cursor += 0.07;
      }

      if ((shelf + bay) % 3 === 1) {
        [0, 1, 2].forEach((stackIndex) => {
          const width = 0.42 - stackIndex * 0.035;
          const stackY = shelfLevels[shelf] + 0.145 + stackIndex * 0.095;
          const stackMaterial = bookMaterials[(shelf + bay + stackIndex + 3) % bookMaterials.length];
          addBox(
            bookcase,
            [width, 0.09, 0.37],
            [bayLeft + 1.06, stackY, -0.35],
            stackMaterial,
            [0, (stackIndex - 1) * 0.025, 0],
          );
          addBox(
            bookcase,
            [width * 0.86, 0.056, 0.382],
            [bayLeft + 1.06, stackY, -0.35],
            pageEdgeMaterial,
            [0, (stackIndex - 1) * 0.025, 0],
          );
          addBox(
            bookcase,
            [width, 0.014, 0.4],
            [bayLeft + 1.06, stackY + 0.047, -0.35],
            stackMaterial,
            [0, (stackIndex - 1) * 0.025, 0],
          );
        });
      }
    }
  }

  const warmShelfLight = new THREE.PointLight(0xffc783, 5.5, 4.2, 2);
  warmShelfLight.position.set(0, 3.45, -0.9);
  bookcase.add(warmShelfLight);
  return bookcase;
}

function createDesk(
  parent: THREE.Object3D,
  position: [number, number, number],
  rotationY: number,
  materials: SceneMaterials,
  wide = false,
) {
  const desk = new THREE.Group();
  desk.position.set(...position);
  desk.rotation.y = rotationY;
  parent.add(desk);
  const width = wide ? 4.5 : 3.6;

  addBox(desk, [width, 0.18, 1.55], [0, 1.15, 0], materials.walnut);
  addBox(desk, [width - 0.16, 0.055, 1.35], [0, 1.265, 0], materials.brass);
  addBox(desk, [0.5, 1.06, 1.3], [-width / 2 + 0.42, 0.57, 0], materials.walnutDark);
  addBox(desk, [0.5, 1.06, 1.3], [width / 2 - 0.42, 0.57, 0], materials.walnutDark);
  addBox(desk, [width - 0.92, 0.48, 0.15], [0, 0.82, 0.63], materials.walnutDark);
  [-0.82, 0, 0.82].forEach((x) => {
    addBox(desk, [0.62, 0.3, 0.05], [x, 0.86, 0.72], materials.leather);
    addCylinder(desk, 0.025, 0.025, 0.05, [x, 0.86, 0.76], materials.brass, 12).rotation.x = Math.PI / 2;
  });
  return desk;
}

function createRoomShell(
  scene: THREE.Scene,
  side: -1 | 1,
  centerZ: number,
  materials: SceneMaterials,
) {
  const room = new THREE.Group();
  scene.add(room);
  const centerX = side * 7.35;

  addBox(room, [6.6, 0.18, 6.4], [centerX, -0.08, centerZ], materials.floorWood);
  addBox(room, [6.6, 0.18, 6.4], [centerX, 5.05, centerZ], materials.plaster);
  addBox(room, [0.2, 5.1, 6.4], [side * 10.6, 2.5, centerZ], materials.plaster);
  addBox(room, [6.6, 5.1, 0.2], [centerX, 2.5, centerZ - 3.1], materials.plaster);
  addBox(room, [6.6, 5.1, 0.2], [centerX, 2.5, centerZ + 3.1], materials.plaster);
  addBox(room, [0.11, 1.55, 6.1], [side * 10.47, 0.78, centerZ], materials.walnut);
  addBox(room, [0.11, 0.08, 6.1], [side * 10.4, 1.57, centerZ], materials.brass);
  addBox(room, [6.2, 0.035, 0.035], [centerX, 0.04, centerZ - 2.8], materials.brass);
  addBox(room, [6.2, 0.035, 0.035], [centerX, 0.04, centerZ + 2.8], materials.brass);

  const roomLight = new THREE.PointLight(0xffd2a0, 22, 10, 2);
  roomLight.position.set(centerX, 3.8, centerZ);
  room.add(roomLight);
  return room;
}

function createDoor(
  scene: THREE.Scene,
  side: -1 | 1,
  centerZ: number,
  materials: SceneMaterials,
) {
  const hinge = new THREE.Group();
  hinge.position.set(side * 4.03, 0, centerZ - 1.18);
  scene.add(hinge);

  const door = addBox(hinge, [0.17, 3.55, 2.28], [0, 1.78, 1.14], materials.walnutDark);
  addBox(door, [0.06, 1.25, 0.74], [-0.12 * side, 0.34, 0], materials.walnut);
  addBox(door, [0.06, 1.25, 0.74], [-0.12 * side, -0.56, 0], materials.walnut);
  addBox(door, [0.065, 0.08, 1.92], [-0.125 * side, 0, 0], materials.brass);
  addCylinder(door, 0.08, 0.08, 0.11, [-0.13 * side, 0.05, -0.72], materials.brass, 18).rotation.z = Math.PI / 2;

  addBox(scene, [0.34, 3.92, 0.23], [side * 4.02, 1.96, centerZ - 1.32], materials.walnut);
  addBox(scene, [0.34, 3.92, 0.23], [side * 4.02, 1.96, centerZ + 1.32], materials.walnut);
  addBox(scene, [0.34, 0.26, 2.87], [side * 4.02, 3.88, centerZ], materials.walnut);
  addBox(scene, [0.38, 0.07, 3.05], [side * 3.88, 4.08, centerZ], materials.brass);
  return hinge;
}

function createChandelier(
  scene: THREE.Scene,
  z: number,
  materials: SceneMaterials,
  lightsEnabled: boolean,
) {
  const chandelier = new THREE.Group();
  chandelier.position.set(0, 4.82, z);
  scene.add(chandelier);
  addCylinder(chandelier, 0.025, 0.025, 1.05, [0, -0.5, 0], materials.brass, 12);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.035, 10, 48), materials.brass);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -1.03;
  chandelier.add(ring);
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * Math.PI * 2;
    const x = Math.cos(angle) * 0.68;
    const zOffset = Math.sin(angle) * 0.68;
    addCylinder(chandelier, 0.035, 0.035, 0.34, [x, -0.89, zOffset], materials.brass, 12);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.105, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xffd8a8 }),
    );
    bulb.position.set(x, -0.69, zOffset);
    chandelier.add(bulb);
  }
  if (lightsEnabled) {
    const light = new THREE.PointLight(0xffbf7e, 17, 9, 2);
    light.position.set(0, -0.7, 0);
    chandelier.add(light);
  }
}

function sampleCameraFrame(frames: CameraFrame[], progress: number) {
  let index = frames.length - 2;
  for (let frameIndex = 0; frameIndex < frames.length - 1; frameIndex += 1) {
    if (progress <= frames[frameIndex + 1].progress) {
      index = frameIndex;
      break;
    }
  }
  const from = frames[index];
  const to = frames[index + 1];
  const raw = THREE.MathUtils.clamp(
    (progress - from.progress) / Math.max(to.progress - from.progress, 0.001),
    0,
    1,
  );
  const eased = raw * raw * (3 - 2 * raw);
  return {
    position: from.position.clone().lerp(to.position, eased),
    target: from.target.clone().lerp(to.target, eased),
  };
}

function createVerseTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 720;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const background = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  background.addColorStop(0, "#14221f");
  background.addColorStop(0.5, "#1c2d28");
  background.addColorStop(1, "#101b18");
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 900; index += 1) {
    const x = (index * 83) % canvas.width;
    const y = (index * 137) % canvas.height;
    context.fillStyle = index % 2 === 0 ? "rgba(255,255,255,.012)" : "rgba(0,0,0,.025)";
    context.fillRect(x, y, 2, 2);
  }

  context.strokeStyle = "#b8955f";
  context.lineWidth = 7;
  context.strokeRect(38, 38, canvas.width - 76, canvas.height - 76);
  context.strokeStyle = "rgba(222,190,133,.5)";
  context.lineWidth = 2;
  context.strokeRect(60, 60, canvas.width - 120, canvas.height - 120);

  context.direction = "rtl";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#ead8b7";
  context.shadowColor = "rgba(0,0,0,.65)";
  context.shadowBlur = 16;
  context.font = '600 86px "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif';
  context.fillText("وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ", canvas.width / 2, 285);
  context.fillText("أَن تَحْكُمُوا بِالْعَدْلِ", canvas.width / 2, 425);
  context.shadowBlur = 0;

  context.fillStyle = "#b8955f";
  context.beginPath();
  context.arc(canvas.width / 2, 555, 7, 0, Math.PI * 2);
  context.fill();
  context.fillRect(canvas.width / 2 - 145, 553, 118, 3);
  context.fillRect(canvas.width / 2 + 27, 553, 118, 3);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export default function ClassicOfficeScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isCompact = window.matchMedia("(max-width: 767px)").matches;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080706);
    scene.fog = new THREE.FogExp2(0x080706, isCompact ? 0.035 : 0.025);

    const camera = new THREE.PerspectiveCamera(isCompact ? 47 : 42, 1, 0.1, 80);
    camera.position.set(0, 1.78, 10.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isCompact,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isCompact ? 1.2 : 1.65));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = !isCompact;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const materials: SceneMaterials = {
      walnut: new THREE.MeshStandardMaterial({ color: 0x4a2918, roughness: 0.42, metalness: 0.04 }),
      walnutDark: new THREE.MeshStandardMaterial({ color: 0x1c0e09, roughness: 0.34, metalness: 0.05 }),
      leather: new THREE.MeshStandardMaterial({ color: 0x301012, roughness: 0.47, metalness: 0.01 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xd0ad72, roughness: 0.2, metalness: 0.9 }),
      plaster: new THREE.MeshStandardMaterial({ color: 0xd8c9b3, roughness: 0.84, metalness: 0 }),
      marble: new THREE.MeshStandardMaterial({ color: 0x9a9288, roughness: 0.27, metalness: 0.06 }),
      floorWood: new THREE.MeshStandardMaterial({ color: 0x665041, roughness: 0.46, metalness: 0.02 }),
      burgundy: new THREE.MeshStandardMaterial({ color: 0x521c24, roughness: 0.72, metalness: 0.01 }),
      paper: new THREE.MeshStandardMaterial({ color: 0xeee3d1, roughness: 0.86, metalness: 0 }),
      green: new THREE.MeshStandardMaterial({ color: 0x193832, roughness: 0.42, metalness: 0.18 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x5d7480, roughness: 0.18, metalness: 0.2, transparent: true, opacity: 0.45 }),
    };
    let isDisposed = false;
    let environmentTexture: THREE.DataTexture | null = null;
    const loadedTextures: THREE.Texture[] = [];
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const loadPbrSet = async (
      baseName: string,
      repeat: [number, number],
    ) => {
      const loader = new THREE.TextureLoader();
      const [diffuse, normal, arm] = await Promise.all([
        loader.loadAsync(`/assets/office/textures/${baseName}_diff_1k.jpg`),
        loader.loadAsync(`/assets/office/textures/${baseName}_nor_gl_1k.jpg`),
        loader.loadAsync(`/assets/office/textures/${baseName}_arm_1k.jpg`),
      ]);
      diffuse.colorSpace = THREE.SRGBColorSpace;
      [diffuse, normal, arm].forEach((texture) => {
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(...repeat);
        texture.anisotropy = maxAnisotropy;
        loadedTextures.push(texture);
      });
      return { diffuse, normal, arm };
    };

    void Promise.all([
      loadPbrSet("wood_floor", [3.5, 4.2]),
      loadPbrSet("marble_01", [2.2, 10]),
    ]).then(([wood, marble]) => {
      if (isDisposed) return;
      const cloneWoodTexture = (texture: THREE.Texture, repeat: [number, number]) => {
        const clone = texture.clone();
        clone.wrapS = THREE.RepeatWrapping;
        clone.wrapT = THREE.RepeatWrapping;
        clone.repeat.set(...repeat);
        clone.anisotropy = maxAnisotropy;
        clone.needsUpdate = true;
        loadedTextures.push(clone);
        return clone;
      };
      materials.floorWood.color.set(0xffffff);
      materials.floorWood.map = wood.diffuse;
      materials.floorWood.normalMap = wood.normal;
      materials.floorWood.normalScale.set(0.38, 0.38);
      materials.floorWood.roughnessMap = wood.arm;
      materials.floorWood.metalnessMap = wood.arm;
      materials.floorWood.needsUpdate = true;

      materials.walnut.color.set(0x8a5f48);
      materials.walnut.map = cloneWoodTexture(wood.diffuse, [1.1, 2.4]);
      materials.walnut.normalMap = cloneWoodTexture(wood.normal, [1.1, 2.4]);
      materials.walnut.normalScale.set(0.22, 0.22);
      materials.walnut.roughnessMap = cloneWoodTexture(wood.arm, [1.1, 2.4]);
      materials.walnut.needsUpdate = true;

      materials.walnutDark.color.set(0x4c2b21);
      materials.walnutDark.map = cloneWoodTexture(wood.diffuse, [1.1, 2.4]);
      materials.walnutDark.normalMap = cloneWoodTexture(wood.normal, [1.1, 2.4]);
      materials.walnutDark.normalScale.set(0.2, 0.2);
      materials.walnutDark.roughnessMap = cloneWoodTexture(wood.arm, [1.1, 2.4]);
      materials.walnutDark.needsUpdate = true;

      materials.marble.color.set(0xffffff);
      materials.marble.map = marble.diffuse;
      materials.marble.normalMap = marble.normal;
      materials.marble.normalScale.set(0.24, 0.24);
      materials.marble.roughnessMap = marble.arm;
      materials.marble.metalnessMap = marble.arm;
      materials.marble.needsUpdate = true;
    }).catch(() => {
      // The procedural material remains as an offline-safe fallback.
    });

    void new HDRLoader()
      .loadAsync("/assets/office/poly_haven_studio_1k.hdr")
      .then((texture) => {
        if (isDisposed) {
          texture.dispose();
          return;
        }
        texture.mapping = THREE.EquirectangularReflectionMapping;
        environmentTexture = texture;
        scene.environment = texture;
        scene.environmentIntensity = 0.72;
      })
      .catch(() => {
        // Direct lights keep the tour usable if the HDRI is unavailable.
      });

    const corridor = new THREE.Group();
    scene.add(corridor);
    addBox(corridor, [8.35, 0.2, 34], [0, -0.12, -7.5], materials.marble);
    addBox(corridor, [8.35, 0.2, 34], [0, 5.12, -7.5], materials.plaster);
    addBox(corridor, [3.15, 0.045, 30.5], [0, 0.01, -8.1], materials.burgundy);
    addBox(corridor, [3.34, 0.028, 30.5], [0, 0, -8.1], materials.brass);
    addBox(corridor, [3.04, 0.055, 30.3], [0, 0.03, -8.1], materials.burgundy);

    for (let z = 5; z >= -23; z -= 2) {
      addBox(corridor, [8.1, 0.018, 0.025], [0, 0.005, z], materials.brass);
    }

    const sideDoors = {
      right: [-1.5, -14.5],
      left: [-8.2],
    };
    const buildWall = (side: -1 | 1, doorCenters: number[]) => {
      const wallStart = 6.2;
      const wallEnd = -24.2;
      const sorted = [...doorCenters].sort((a, b) => b - a);
      let cursor = wallStart;
      [...sorted, wallEnd - 1.2].forEach((doorCenter, index) => {
        const openingTop = index === sorted.length ? wallEnd : doorCenter + 1.3;
        const length = cursor - openingTop;
        if (length > 0.1) {
          const centerZ = cursor - length / 2;
          addBox(corridor, [0.26, 5.1, length], [side * 4.1, 2.5, centerZ], materials.plaster);
          addBox(corridor, [0.29, 1.58, length], [side * 3.95, 0.79, centerZ], materials.walnut);
          addBox(corridor, [0.31, 0.07, length], [side * 3.88, 1.6, centerZ], materials.brass);
          addBox(corridor, [0.31, 0.08, length], [side * 3.88, 4.62, centerZ], materials.brass);
        }
        cursor = index === sorted.length ? wallEnd : doorCenter - 1.3;
      });
    };
    buildWall(1, sideDoors.right);
    buildWall(-1, sideDoors.left);

    const verseTexture = createVerseTexture();
    if (verseTexture) {
      verseTexture.anisotropy = maxAnisotropy;
      loadedTextures.push(verseTexture);
      const versePlaque = new THREE.Group();
      versePlaque.position.set(3.82, 3.05, -7.1);
      versePlaque.rotation.y = -Math.PI / 2;
      corridor.add(versePlaque);
      addBox(versePlaque, [3.72, 1.82, 0.16], [0, 0, 0], materials.walnutDark);
      addBox(versePlaque, [3.5, 1.6, 0.09], [0, 0, 0.09], materials.brass);
      addBox(versePlaque, [3.35, 1.45, 0.055], [0, 0, 0.15], materials.walnutDark);
      const verseFace = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 1.3),
        new THREE.MeshStandardMaterial({
          map: verseTexture,
          roughness: 0.52,
          metalness: 0.02,
        }),
      );
      verseFace.position.z = 0.185;
      verseFace.receiveShadow = true;
      versePlaque.add(verseFace);
      addBox(versePlaque, [0.72, 0.07, 0.07], [0, 1.08, 0.18], materials.brass);

      const plaqueLight = new THREE.PointLight(0xffd29d, 4.2, 3.2, 2);
      plaqueLight.position.set(3.42, 4.08, -7.1);
      corridor.add(plaqueLight);
    }

    const entranceLeft = new THREE.Group();
    entranceLeft.position.set(-4.08, 0, 5.55);
    scene.add(entranceLeft);
    const entranceLeftPanel = addBox(entranceLeft, [4.02, 4.68, 0.2], [2.01, 2.34, 0], materials.walnutDark);
    [-0.98, 0.98].forEach((x) => {
      [-1.03, 1.03].forEach((y) => {
        addBox(entranceLeftPanel, [1.55, 1.7, 0.075], [x, y, -0.135], materials.walnut);
        addBox(entranceLeftPanel, [1.28, 1.43, 0.04], [x, y, -0.19], materials.walnutDark);
      });
    });
    addBox(entranceLeftPanel, [0.055, 4.22, 0.035], [1.78, 0, -0.205], materials.brass);

    const entranceRight = new THREE.Group();
    entranceRight.position.set(4.08, 0, 5.55);
    scene.add(entranceRight);
    const entranceRightPanel = addBox(entranceRight, [4.02, 4.68, 0.2], [-2.01, 2.34, 0], materials.walnutDark);
    [-0.98, 0.98].forEach((x) => {
      [-1.03, 1.03].forEach((y) => {
        addBox(entranceRightPanel, [1.55, 1.7, 0.075], [x, y, -0.135], materials.walnut);
        addBox(entranceRightPanel, [1.28, 1.43, 0.04], [x, y, -0.19], materials.walnutDark);
      });
    });
    addBox(entranceRightPanel, [0.055, 4.22, 0.035], [-1.78, 0, -0.205], materials.brass);
    addBox(scene, [8.7, 0.36, 0.45], [0, 4.46, 5.58], materials.walnut);
    addBox(scene, [0.42, 4.75, 0.45], [-4.18, 2.38, 5.58], materials.walnut);
    addBox(scene, [0.42, 4.75, 0.45], [4.18, 2.38, 5.58], materials.walnut);
    addBox(scene, [3.1, 0.09, 0.12], [0, 4.08, 5.38], materials.brass);
    const entranceEmblem = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.035, 12, 48), materials.brass);
    entranceEmblem.position.set(0, 4.08, 5.31);
    scene.add(entranceEmblem);

    const consultationRoom = createRoomShell(scene, 1, -1.5, materials);
    createBookcase(consultationRoom, [10.18, 0.02, -1.5], Math.PI / 2, materials);
    const consultationDesk = createDesk(consultationRoom, [7.18, 0, -1.5], Math.PI / 2, materials);
    const consultationChairs = [
      createChair(consultationRoom, [5.55, 0, -0.65], -Math.PI / 2, materials),
      createChair(consultationRoom, [5.55, 0, -2.35], -Math.PI / 2, materials),
      createChair(consultationRoom, [8.65, 0, -1.5], Math.PI / 2, materials),
    ];
    [-0.52, 0, 0.52].forEach((z, index) => {
      addBox(consultationDesk, [0.72, 0.025, 0.46], [-0.38 + index * 0.32, 1.37 + index * 0.012, z], materials.paper, [0, index * 0.06, -0.02]);
    });
    addCylinder(consultationDesk, 0.07, 0.12, 0.68, [0.86, 1.62, -0.42], materials.brass, 16);
    const deskLamp = new THREE.PointLight(0xffc981, 12, 4, 2);
    deskLamp.position.set(0.86, 2.02, -0.42);
    consultationDesk.add(deskLamp);

    const litigationRoom = createRoomShell(scene, -1, -8.2, materials);
    const feltMaterial = new THREE.MeshStandardMaterial({
      color: 0x2f3b33,
      roughness: 0.96,
      metalness: 0,
    });
    const photoBorderMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8cfbd,
      roughness: 0.88,
      metalness: 0,
    });
    const pinMaterial = new THREE.MeshStandardMaterial({
      color: 0xb13d3d,
      roughness: 0.3,
      metalness: 0.2,
    });
    const threadMaterial = new THREE.MeshStandardMaterial({
      color: 0x7f2529,
      roughness: 0.72,
      metalness: 0,
    });

    // Layered felt board with a deep walnut frame, bevels and a lower document ledge.
    addBox(litigationRoom, [0.2, 3.3, 5.08], [-10.38, 2.77, -8.2], materials.walnutDark);
    addBox(litigationRoom, [0.12, 2.98, 4.72], [-10.23, 2.77, -8.2], feltMaterial);
    [-10.62, -5.78].forEach((z) => {
      addBox(litigationRoom, [0.25, 3.22, 0.18], [-10.1, 2.77, z], materials.walnut);
      addBox(litigationRoom, [0.275, 2.98, 0.035], [-9.955, 2.77, z], materials.brass);
    });
    [1.22, 4.32].forEach((y) => {
      addBox(litigationRoom, [0.25, 0.18, 4.96], [-10.1, y, -8.2], materials.walnut);
      addBox(litigationRoom, [0.275, 0.035, 4.72], [-9.955, y, -8.2], materials.brass);
    });
    addBox(litigationRoom, [0.42, 0.14, 4.9], [-9.96, 1.12, -8.2], materials.walnutDark);
    addBox(litigationRoom, [0.12, 0.035, 4.62], [-9.72, 1.2, -8.2], materials.brass);

    const photoLayouts = [
      { y: 3.55, z: -7.05, width: 1.14, height: 0.78, rotation: -0.035 },
      { y: 3.42, z: -8.62, width: 1.08, height: 0.74, rotation: 0.045 },
      { y: 2.28, z: -6.92, width: 1.02, height: 0.72, rotation: 0.055 },
      { y: 2.17, z: -8.65, width: 1.18, height: 0.8, rotation: -0.028 },
    ];
    const evidencePhotoMaterials = photoLayouts.map(() => new THREE.MeshStandardMaterial({
      color: 0xc7c0b5,
      roughness: 0.74,
      metalness: 0,
    }));
    const pinPoints: THREE.Vector3[] = [];

    photoLayouts.forEach((photo, index) => {
      addBox(
        litigationRoom,
        [0.045, photo.height + 0.12, photo.width + 0.12],
        [-10.035, photo.y, photo.z],
        photoBorderMaterial,
        [photo.rotation, 0, 0],
      );
      addBox(
        litigationRoom,
        [0.035, photo.height, photo.width],
        [-9.995, photo.y, photo.z],
        evidencePhotoMaterials[index],
        [photo.rotation, 0, 0],
      );
      const pinPoint = new THREE.Vector3(-9.93, photo.y + photo.height * 0.42, photo.z);
      pinPoints.push(pinPoint);
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.052, 18, 12), pinMaterial);
      pin.position.copy(pinPoint);
      pin.castShadow = true;
      litigationRoom.add(pin);
    });

    const addThread = (from: THREE.Vector3, to: THREE.Vector3) => {
      const midpoint = from.clone().add(to).multiplyScalar(0.5);
      const direction = to.clone().sub(from);
      const thread = new THREE.Mesh(
        new THREE.CylinderGeometry(0.009, 0.009, direction.length(), 8),
        threadMaterial,
      );
      thread.position.copy(midpoint);
      thread.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      litigationRoom.add(thread);
    };
    addThread(pinPoints[0], pinPoints[1]);
    addThread(pinPoints[1], pinPoints[3]);
    addThread(pinPoints[3], pinPoints[2]);

    void new THREE.TextureLoader()
      .loadAsync("/assets/office/case-evidence-grid.png")
      .then((sheet) => {
        if (isDisposed) {
          sheet.dispose();
          return;
        }
        sheet.colorSpace = THREE.SRGBColorSpace;
        sheet.anisotropy = maxAnisotropy;
        loadedTextures.push(sheet);
        const cropOffsets: Array<[number, number]> = [
          [0, 0.5],
          [0.5, 0.5],
          [0, 0],
          [0.5, 0],
        ];
        evidencePhotoMaterials.forEach((material, index) => {
          const crop = sheet.clone();
          crop.repeat.set(0.5, 0.5);
          crop.offset.set(...cropOffsets[index]);
          crop.anisotropy = maxAnisotropy;
          crop.needsUpdate = true;
          loadedTextures.push(crop);
          material.color.set(0xffffff);
          material.map = crop;
          material.needsUpdate = true;
        });
      })
      .catch(() => {
        // Neutral photo cards remain if the generated sheet cannot load.
      });

    const litigationChairs = [
      createChair(litigationRoom, [-5.55, 0, -6.9], Math.PI / 2, materials),
      createChair(litigationRoom, [-5.55, 0, -9.45], Math.PI / 2, materials),
    ];

    const corporateRoom = createRoomShell(scene, 1, -14.5, materials);
    const partnershipTable = new THREE.Group();
    partnershipTable.position.set(7.4, 0, -14.5);
    corporateRoom.add(partnershipTable);
    const tableTop = addCylinder(partnershipTable, 1, 1, 0.2, [0, 1.16, 0], materials.walnut, 64);
    tableTop.scale.set(2.3, 1, 1.05);
    const tableInlay = addCylinder(partnershipTable, 0.92, 0.92, 0.035, [0, 1.275, 0], materials.brass, 64);
    tableInlay.scale.set(2.3, 1, 1.05);
    const tableLeather = addCylinder(partnershipTable, 0.84, 0.84, 0.03, [0, 1.3, 0], materials.leather, 64);
    tableLeather.scale.set(2.25, 1, 1.02);
    [-1.25, 1.25].forEach((x) => {
      addCylinder(partnershipTable, 0.34, 0.46, 1.05, [x, 0.57, 0], materials.walnutDark, 36);
      const foot = addCylinder(partnershipTable, 0.58, 0.72, 0.12, [x, 0.08, 0], materials.brass, 48);
      foot.scale.z = 0.72;
    });

    // A real signing setup: leather portfolio, open agreement, pen and seal.
    addBox(partnershipTable, [1.72, 0.035, 0.9], [-0.12, 1.34, 0.03], materials.burgundy, [0, 0.08, 0]);
    addBox(partnershipTable, [0.78, 0.025, 0.72], [-0.54, 1.37, 0.02], materials.paper, [0, 0.04, 0]);
    addBox(partnershipTable, [0.78, 0.025, 0.72], [0.3, 1.37, 0.08], materials.paper, [0, 0.12, 0]);
    [-0.2, 0.03, 0.26].forEach((z, index) => {
      addBox(partnershipTable, [0.48, 0.012, 0.018], [0.3, 1.395 + index * 0.002, z], materials.walnutDark, [0, 0.12, 0]);
    });
    const signingPen = addCylinder(partnershipTable, 0.025, 0.025, 0.72, [0.83, 1.42, -0.27], materials.brass, 18);
    signingPen.rotation.z = Math.PI / 2;
    signingPen.rotation.y = -0.15;
    addCylinder(partnershipTable, 0.12, 0.16, 0.26, [0.95, 1.46, 0.28], materials.walnutDark, 24);
    addCylinder(partnershipTable, 0.18, 0.18, 0.035, [0.95, 1.34, 0.28], materials.brass, 24);
    [-0.74, 0.72].forEach((z) => {
      const glass = addCylinder(partnershipTable, 0.1, 0.085, 0.27, [-1.25, 1.48, z], materials.glass, 24);
      glass.material.transparent = true;
    });

    const corporateChairs = [
      createChair(corporateRoom, [6.05, 0, -12.92], Math.PI, materials),
      createChair(corporateRoom, [8.2, 0, -12.92], Math.PI, materials),
      createChair(corporateRoom, [6.05, 0, -16.08], 0, materials),
      createChair(corporateRoom, [8.2, 0, -16.08], 0, materials),
    ];

    // The back wall now communicates partnership: agreement storage and framed signed documents.
    addBox(corporateRoom, [0.68, 1.04, 4.5], [10.18, 0.56, -14.5], materials.walnutDark);
    addBox(corporateRoom, [0.8, 0.1, 4.7], [10.12, 1.12, -14.5], materials.marble);
    [-16.12, -15.04, -13.96, -12.88].forEach((z, index) => {
      addBox(corporateRoom, [0.12, 0.78, 0.94], [9.82, 0.57, z], materials.walnut);
      addBox(corporateRoom, [0.045, 0.58, 0.7], [9.74, 0.57, z], materials.walnutDark);
      addCylinder(
        corporateRoom,
        0.03,
        0.03,
        0.1,
        [9.68, 0.57, z + (index % 2 === 0 ? 0.32 : -0.32)],
        materials.brass,
        14,
      ).rotation.z = Math.PI / 2;
    });
    [-15.9, -14.5, -13.1].forEach((z, frameIndex) => {
      addBox(corporateRoom, [0.14, 1.28, 1.06], [10.4, 3.02, z], materials.walnutDark);
      addBox(corporateRoom, [0.1, 1.08, 0.86], [10.3, 3.02, z], materials.brass);
      addBox(corporateRoom, [0.06, 0.94, 0.73], [10.23, 3.02, z], materials.paper);
      [-0.22, 0, 0.22].forEach((y) => {
        addBox(corporateRoom, [0.025, 0.025, 0.47], [10.19, 3.02 + y, z], materials.walnutDark);
      });
      addCylinder(corporateRoom, 0.055, 0.055, 0.025, [10.17, 2.7, z + (frameIndex - 1) * 0.03], materials.brass, 18).rotation.z = Math.PI / 2;
    });

    const consultationDoor = createDoor(scene, 1, -1.5, materials);
    const litigationDoor = createDoor(scene, -1, -8.2, materials);
    const corporateDoor = createDoor(scene, 1, -14.5, materials);

    const endLeft = new THREE.Group();
    endLeft.position.set(-2.05, 0, -23.15);
    scene.add(endLeft);
    addBox(endLeft, [2.0, 4.1, 0.18], [1, 2.05, 0], materials.walnutDark);
    const endRight = new THREE.Group();
    endRight.position.set(2.05, 0, -23.15);
    scene.add(endRight);
    addBox(endRight, [2.0, 4.1, 0.18], [-1, 2.05, 0], materials.walnutDark);
    const endGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 6),
      new THREE.MeshBasicMaterial({ color: 0xe1c39b }),
    );
    endGlow.position.set(0, 2.4, -23.5);
    scene.add(endGlow);

    [-0.3, -5.4, -11.1, -17.5].forEach((z) => createChandelier(scene, z, materials, !isCompact));

    const ambient = new THREE.AmbientLight(0x6d6256, isCompact ? 1.65 : 1.3);
    scene.add(ambient);
    const entranceLight = new THREE.DirectionalLight(0xffe0bb, 2.6);
    entranceLight.position.set(1.8, 6.5, 10);
    entranceLight.castShadow = !isCompact;
    entranceLight.shadow.mapSize.set(1024, 1024);
    entranceLight.shadow.camera.near = 0.1;
    entranceLight.shadow.camera.far = 45;
    scene.add(entranceLight);
    const blueFill = new THREE.DirectionalLight(0x6b8198, 1.15);
    blueFill.position.set(-5, 3, -20);
    scene.add(blueFill);

    const modelLoader = new GLTFLoader();
    void Promise.all([
      modelLoader.loadAsync("/assets/office/ArmChair_01.gltf"),
      modelLoader.loadAsync("/assets/office/WoodenChair_01.gltf"),
      modelLoader.loadAsync("/assets/office/fancy_picture_frame_01.gltf"),
    ]).then(([armchair, woodenChair, pictureFrame]) => {
      if (isDisposed) return;
      consultationChairs.forEach((chair) => replaceChairWithModel(chair, armchair.scene, 1.42));
      litigationChairs.forEach((chair) => replaceChairWithModel(chair, woodenChair.scene, 1.48));
      corporateChairs.forEach((chair) => replaceChairWithModel(chair, armchair.scene, 1.42));

      addFramedArtwork(consultationRoom, pictureFrame.scene, [7.4, 2.85, -4.47], 0);
      addFramedArtwork(litigationRoom, pictureFrame.scene, [-7.4, 2.85, -11.17], 0);
      addFramedArtwork(corporateRoom, pictureFrame.scene, [7.4, 2.85, -17.47], 0);
    }).catch(() => {
      // Geometry placeholders preserve the composition when a model cannot load.
    });

    const cameraFrames: CameraFrame[] = [
      { progress: 0, position: new THREE.Vector3(1.35, 1.9, 11.15), target: new THREE.Vector3(-0.2, 2.15, 5.45) },
      { progress: 0.13, position: new THREE.Vector3(0.35, 1.82, 6.7), target: new THREE.Vector3(0, 1.85, 1.5) },
      { progress: 0.22, position: new THREE.Vector3(0, 1.78, 2.7), target: new THREE.Vector3(3.7, 1.72, -1.5) },
      { progress: 0.34, position: new THREE.Vector3(2.45, 1.78, -0.15), target: new THREE.Vector3(7.6, 1.7, -1.5) },
      { progress: 0.43, position: new THREE.Vector3(0, 1.78, -4.7), target: new THREE.Vector3(-3.6, 1.75, -8.2) },
      { progress: 0.54, position: new THREE.Vector3(-2.55, 1.82, -6.65), target: new THREE.Vector3(-9.05, 2.45, -8.2) },
      { progress: 0.6, position: new THREE.Vector3(-2.7, 1.86, -6.85), target: new THREE.Vector3(-9.45, 2.58, -8.2) },
      { progress: 0.65, position: new THREE.Vector3(0, 1.78, -11.2), target: new THREE.Vector3(3.7, 1.72, -14.5) },
      { progress: 0.8, position: new THREE.Vector3(2.45, 1.82, -12.8), target: new THREE.Vector3(7.55, 1.72, -14.5) },
      { progress: 0.9, position: new THREE.Vector3(2.75, 1.82, -13.5), target: new THREE.Vector3(7.7, 1.8, -14.5) },
      { progress: 0.96, position: new THREE.Vector3(0, 1.82, -18.4), target: new THREE.Vector3(0, 1.9, -23.1) },
      { progress: 1, position: new THREE.Vector3(0, 1.85, -21.1), target: new THREE.Vector3(0, 2, -25) },
    ];

    let targetProgress = 0;
    let progress = 0;
    let animationFrame = 0;
    const lookTarget = new THREE.Vector3();
    const onProgress = (event: Event) => {
      targetProgress = THREE.MathUtils.clamp((event as CustomEvent<number>).detail, 0, 1);
    };

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("justice-progress", onProgress);
    resize();

    const render = () => {
      progress += (targetProgress - progress) * 0.07;
      const sampled = sampleCameraFrame(cameraFrames, progress);
      camera.position.lerp(sampled.position, 0.16);
      lookTarget.lerp(sampled.target, 0.14);
      camera.lookAt(lookTarget);

      const entranceOpen = THREE.MathUtils.smoothstep(progress, 0.035, 0.13);
      entranceLeft.rotation.y = 0.075 + entranceOpen * 1.265;
      entranceRight.rotation.y = -0.075 - entranceOpen * 1.265;
      consultationDoor.rotation.y = THREE.MathUtils.smoothstep(progress, 0.18, 0.29) * Math.PI * 0.54;
      litigationDoor.rotation.y = -THREE.MathUtils.smoothstep(progress, 0.41, 0.53) * Math.PI * 0.54;
      corporateDoor.rotation.y = THREE.MathUtils.smoothstep(progress, 0.63, 0.76) * Math.PI * 0.54;
      const endOpen = THREE.MathUtils.smoothstep(progress, 0.94, 0.995);
      endLeft.rotation.y = endOpen * 1.28;
      endRight.rotation.y = -endOpen * 1.28;

      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("justice-progress", onProgress);
      resizeObserver.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
          objectMaterials.forEach((material) => material.dispose());
        }
      });
      loadedTextures.forEach((texture) => texture.dispose());
      environmentTexture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true" />;
}
