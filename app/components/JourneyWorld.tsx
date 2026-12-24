"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Sky } from "three/examples/jsm/objects/Sky.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { SSAOPass } from "three/examples/jsm/postprocessing/SSAOPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

type Props = { progress: number; selectedFile: number; lite: boolean; onSelect: (index: number) => void };
type V = [number, number, number];
type CarSpot = { x: number; z: number; angle: number; color: number };

export default function JourneyWorld({ progress, selectedFile, lite, onSelect }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef({ progress, selectedFile, lite, onSelect });
  useEffect(() => { state.current = { progress, selectedFile, lite, onSelect }; }, [progress, selectedFile, lite, onSelect]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let disposed = false;
    let renderer: T.WebGLRenderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); }
    catch { return; }
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .92;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    element.appendChild(renderer.domElement);
    const scene = new T.Scene();
    scene.fog = new T.FogExp2(0xc8bfb2, .0024);
    const camera = new T.PerspectiveCamera(52, 1, .08, 1500);
    const textures = new Set<T.Texture>();
    const materials = new Set<T.Material>();
    const mat = (color: number, roughness = .6, metalness = 0) => {
      const material = new T.MeshStandardMaterial({ color, roughness, metalness });
      materials.add(material); return material;
    };
    const brass = mat(0xb49a68, .28, .8), stone = mat(0xc5bdab, .82), concrete = mat(0xb8b4aa);
    const wood = mat(0x77604c, .38), leather = mat(0x1b2927, .75), paper = mat(0xf0e6d4, .9);
    const glass = new T.MeshPhysicalMaterial({ color: 0x78919a, transparent: true, opacity: .42, roughness: .1, metalness: .22, depthWrite: false });
    materials.add(glass);
    function box(size: V, position: V, material: T.Material, parent: T.Object3D = scene, bevel = 0) {
      const geometry = bevel ? new RoundedBoxGeometry(...size, 2, bevel) : new T.BoxGeometry(...size);
      const mesh = new T.Mesh(geometry, material); mesh.position.set(...position);
      mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
    }
    function cylinder(radius: number, height: number, position: V, material: T.Material, parent: T.Object3D = scene) {
      const mesh = new T.Mesh(new T.CylinderGeometry(radius, radius, height, 24), material);
      mesh.position.set(...position); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
    }
    const textureLoader = new T.TextureLoader();
    function pbr(material: T.MeshStandardMaterial, base: string, repeat: [number, number]) {
      for (const [suffix, slot] of [["diff", "map"], ["nor_gl", "normalMap"], ["arm", "roughnessMap"]] as const) {
        textureLoader.load("/assets/office/textures/" + base + "_" + suffix + "_1k.jpg", texture => {
          if (disposed) { texture.dispose(); return; }
          texture.wrapS = texture.wrapT = T.RepeatWrapping; texture.repeat.set(...repeat);
          texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          if (slot === "map") texture.colorSpace = T.SRGBColorSpace;
          textures.add(texture); material[slot] = texture; material.needsUpdate = true;
        });
      }
    }
    const marble = mat(0xd3c7b4, .35);
    const scheduleIdle = (callback: () => void, timeout: number) => {
      const idleWindow = window as Window & { requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number };
      if (idleWindow.requestIdleCallback) idleWindow.requestIdleCallback(callback, { timeout });
      else window.setTimeout(callback, timeout);
    };
    scheduleIdle(() => { if (!disposed) { pbr(wood, "wood_floor", [3, 2]); pbr(marble, "marble_01", [5, 5]); } }, 1200);
    // Poly Haven Evening Road 01 Pure Sky (CC0), 1K to keep the initial download modest.
    const loadEnvironment = () => new HDRLoader().load("/assets/jeddah-golden-hour-1k.hdr", texture => {
      if (disposed) { texture.dispose(); return; }
      texture.mapping = T.EquirectangularReflectionMapping; textures.add(texture);
      scene.environment = texture; scene.environmentIntensity = .5;
      scene.background = texture; scene.backgroundIntensity = .9;
      scene.backgroundRotation.y = 1.85;
      scene.environmentRotation.y = 1.85;
      sky.visible = false;
    });
    scheduleIdle(loadEnvironment, 900);
    const sky = new Sky(); sky.scale.setScalar(900); scene.add(sky);
    sky.material.uniforms.turbidity.value = 5;
    sky.material.uniforms.rayleigh.value = 1.1;
    const sunPosition = new T.Vector3(-75, 31, -42);
    sky.material.uniforms.sunPosition.value.copy(sunPosition);
    const sun = new T.DirectionalLight(0xffb967, 4.2);
    sun.position.copy(sunPosition); sun.target.position.set(-9, 0, 16);
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -78, right: 78, top: 78, bottom: -78, near: 1, far: 210 });
    sun.shadow.bias = -.00012; sun.shadow.normalBias = .045; sun.shadow.radius = 3; scene.add(sun, sun.target);
    scene.add(new T.HemisphereLight(0xc6d8e1, 0x8c8272, .4));

    // All geometry shares this world: plaza + façade + boardroom. Nothing swaps on scroll.
    const ground = mat(0xd9dad3, 1);
    const groundCanvas = document.createElement("canvas"); groundCanvas.width = groundCanvas.height = 512;
    const groundContext = groundCanvas.getContext("2d")!;
    groundContext.fillStyle = "#9a9f9a"; groundContext.fillRect(0, 0, 512, 512);
    const siteTones = ["#858d89", "#b0b2a9", "#8e9891", "#b8b7ad", "#777f7c"];
    for (let i = 0; i < 5200; i++) {
      const x = Math.random() * 512, y = Math.random() * 512;
      const radius = 3 + Math.random() * 18;
      groundContext.globalAlpha = .055 + Math.random() * .105;
      groundContext.fillStyle = siteTones[i % siteTones.length];
      groundContext.beginPath(); groundContext.ellipse(x, y, radius, radius * (.4 + Math.random()), Math.random() * Math.PI, 0, Math.PI * 2); groundContext.fill();
    }
    groundContext.globalAlpha = .14;
    for (let i = 0; i < 18000; i++) {
      groundContext.fillStyle = i % 2 ? "#e1e4df" : "#4f5654";
      groundContext.fillRect(Math.random() * 512, Math.random() * 512, 1, 1);
    }
    groundContext.globalAlpha = 1;
    const groundMap = new T.CanvasTexture(groundCanvas); groundMap.colorSpace = T.SRGBColorSpace;
    groundMap.wrapS = groundMap.wrapT = T.RepeatWrapping; groundMap.repeat.set(18, 18);
    groundMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.add(groundMap); ground.map = groundMap;
    const groundMesh = box([900, .3, 900], [0, -.5, 80], ground);
    groundMesh.castShadow = false;
    const sea = box([320, .05, 180], [-230, -.28, 80], mat(0x4c8594, .2, .3));
    sea.castShadow = false;
    const asphalt = mat(0x858785, .96);
    textureLoader.load("/assets/jeddah-asphalt.webp", texture => {
      if (disposed) { texture.dispose(); return; }
      texture.colorSpace = T.SRGBColorSpace;
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.repeat.set(1.1, 1.1);
      textures.add(texture); asphalt.map = texture; asphalt.needsUpdate = true;
    });
    const approachRoad = box([12, .06, 45], [0, -.25, 20], asphalt);
    approachRoad.castShadow = false;

    const CITY = {
      walls: [0xd8cdb8, 0xcfc3ab, 0xc9bfae, 0xd3c8b4, 0xbfb6a6],
      glass: [0x7f969f, 0x6c838d, 0x5e717a],
      frame: 0x8a8478,
    };
    type CityRing = 0 | 1 | 2;
    const hash = (x: number, z: number) => { const value = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return value - Math.floor(value); };
    const cityRing = (x: number, z: number): CityRing => {
      const fromPlaza = Math.hypot(x + 18, z - 33);
      const distance = Math.min(Math.hypot(x, z + 12), fromPlaza);
      const inOpeningForeground = (x + 18) * -34 + (z - 33) * 52 > 0 && fromPlaza < 125;
      return distance < 86 || inOpeningForeground ? 0 : distance < 150 ? 1 : 2;
    };
    function pickCityStyle(x: number, z: number, ring: CityRing) {
      const choice = hash(x + 11, z + 3);
      if (ring === 2) return choice < .7 ? 4 : choice < .9 ? 2 : 1;
      if (ring === 1) return choice < .28 ? 0 : choice < .52 ? 3 : choice < .7 ? 1 : choice < .85 ? 2 : 4;
      return choice < .38 ? 0 : choice < .73 ? 3 : choice < .93 ? 1 : 2;
    }
    const css = (color: number) => "#" + new T.Color(color).getHexString();
    function makeFacadeTexture(ring: CityRing, style: number) {
      const size = 256, floors = [4, 9, 14][ring], bays = [3, 4, 5][ring];
      const wall = ring === 2 ? [0xb8c0c0, 0xb5bcb9, 0xaeb9bd, 0xb9bfc0, 0xaab4ba][style] : CITY.walls[style];
      const glazing = ring === 2 ? CITY.glass[style % 3] : ring === 1 ? CITY.glass[0] : 0x7f969f;
      const glassRatio = ring === 0 ? (style === 1 || style === 2 ? .52 : .47) : ring === 1 ? .58 : .82;
      const windowHeight = ring === 0 ? .62 : ring === 1 ? .67 : .78;
      const colorCanvas = document.createElement("canvas"), glowCanvas = document.createElement("canvas");
      colorCanvas.width = colorCanvas.height = glowCanvas.width = glowCanvas.height = size;
      const context = colorCanvas.getContext("2d")!, glow = glowCanvas.getContext("2d")!;
      context.fillStyle = css(wall); context.fillRect(0, 0, size, size);
      for (let i = 0; i < 1700; i++) {
        context.fillStyle = hash(i + style * 31, ring * 19) > .5 ? "rgba(255,255,255,.07)" : "rgba(75,70,63,.055)";
        context.fillRect(hash(i, style + ring) * size, hash(style - i, ring + 7) * size, 1.4, 1.4);
      }
      const floorHeight = size / floors, bayWidth = size / bays;
      for (let floor = 0; floor < floors; floor++) {
        const level = floor * floorHeight;
        context.fillStyle = "rgba(60,59,55,.16)"; context.fillRect(0, level, size, ring === 2 ? 1.3 : 2.2);
        context.fillStyle = "rgba(255,255,255,.18)"; context.fillRect(0, level + 2, size, 1.4);
        for (let bay = 0; bay < bays; bay++) {
          const width = bayWidth * glassRatio, height = floorHeight * windowHeight;
          const x = bay * bayWidth + (bayWidth - width) / 2, y = level + floorHeight * .18;
          context.fillStyle = css(CITY.frame); context.fillRect(x - 2, y - 2, width + 4, height + 4);
          const reflected = context.createLinearGradient(x, y, x + width * .35, y + height);
          reflected.addColorStop(0, "#c2cbd0"); reflected.addColorStop(.3, css(glazing));
          reflected.addColorStop(1, css(new T.Color(glazing).multiplyScalar(.78).getHex()));
          context.fillStyle = reflected; context.fillRect(x, y, width, height);
          context.fillStyle = "rgba(245,247,247,.2)"; context.fillRect(x + width * .16, y + 1, Math.max(1, width * .12), height - 2);
          context.fillStyle = "rgba(255,255,255,.2)"; context.fillRect(x - 3, y + height + 2, width + 6, 1.5);
          if ((floor * 17 + bay * 31 + style * 7 + ring * 3) % 10 < 3) {
            glow.fillStyle = "#a89578"; glow.fillRect(x + 1, y + 1, width - 2, height - 2);
          }
        }
      }
      const color = new T.CanvasTexture(colorCanvas), glowMap = new T.CanvasTexture(glowCanvas);
      for (const texture of [color, glowMap]) {
        texture.colorSpace = T.SRGBColorSpace; texture.wrapS = texture.wrapT = T.RepeatWrapping;
        texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); textures.add(texture);
      }
      return { color, glowMap };
    }
    const ringMaterials = ([0, 1, 2] as CityRing[]).map(ring => {
      const mapped: T.MeshStandardMaterial[] = [], blocks: T.MeshStandardMaterial[] = [];
      for (let style = 0; style < 5; style++) {
        const { color, glowMap } = makeFacadeTexture(ring, style);
        const mappedColor = color.clone(), mappedGlow = glowMap.clone();
        mappedColor.repeat.set(.16, .13); mappedGlow.repeat.set(.16, .13);
        mappedColor.needsUpdate = mappedGlow.needsUpdate = true;
        textures.add(mappedColor); textures.add(mappedGlow);
        for (const [target, map, emissiveMap] of [[blocks, color, glowMap], [mapped, mappedColor, mappedGlow]] as const) {
          const material = new T.MeshStandardMaterial({ map, emissiveMap, emissive: 0xffdfb9,
            emissiveIntensity: 0, roughness: ring === 2 ? .46 : .82, metalness: ring === 2 ? .14 : .04 });
          materials.add(material); target.push(material);
        }
      }
      return { mapped, blocks };
    });
    const cityRoof = mat(0xc8c5be, .94);
    const cityModelPairs: { detailed: T.InstancedMesh; fallback: T.Object3D }[] = [];
    let startCityModels = () => {};
    let parkedCars: CarSpot[] = [];
    let parkingFallback: T.Group | null = null;
    let towerModel: T.Object3D | null = null;
    function recolorCityAtlas(source: T.Texture, wall: number, skyline: boolean) {
      const image = source.image as CanvasImageSource & { width: number; height: number };
      const canvas = document.createElement("canvas");
      canvas.width = image.width; canvas.height = image.height;
      const context = canvas.getContext("2d", { willReadFrequently: true })!;
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      const wallColor = new T.Color(wall).convertLinearToSRGB(), glassColor = new T.Color(skyline ? 0x7f969f : 0x8299a1).convertLinearToSRGB();
      const frameColor = new T.Color(skyline ? 0x78868a : 0x8a8478).convertLinearToSRGB();
      for (let i = 0; i < pixels.data.length; i += 4) {
        const r = pixels.data[i], g = pixels.data[i + 1], b = pixels.data[i + 2];
        const lightness = (r * .3 + g * .59 + b * .11) / 255;
        const blue = b > r + 11 && b > g + 3;
        const green = g > r + 17 && g > b + 7;
        const dark = lightness < .41;
        const target = blue ? glassColor : dark || green ? frameColor : wallColor;
        const shade = skyline ? .74 + lightness * .35 : .72 + lightness * .42;
        pixels.data[i] = Math.min(255, target.r * 255 * shade);
        pixels.data[i + 1] = Math.min(255, target.g * 255 * shade);
        pixels.data[i + 2] = Math.min(255, target.b * 255 * shade);
      }
      context.putImageData(pixels, 0, 0);
      const texture = new T.CanvasTexture(canvas);
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      textures.add(texture);
      return texture;
    }
    type MapWay = { type: "building" | "road"; kind: string; height?: string; levels?: string; points: [number, number][] };
    // A five-to-one city scale preserves recognizable street blocks in the first aerial shot.
    const project = ([lon, lat]: [number, number]): [number, number] => [(lon - 39.1697306) * 103500 / 5 - 18, (21.5075639 - lat) * 111000 / 5 + 33];
    const marking = new T.MeshBasicMaterial({ color: 0xe9e7db, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    materials.add(marking);
    const pavement = mat(0x96948f, .95);
    const roadVertices = { verge: [] as number[], asphalt: [] as number[], service: [] as number[], marking: [] as number[] };
    const roadUvs = { verge: [] as number[], asphalt: [] as number[], service: [] as number[], marking: [] as number[] };
    function roadSegment(a: [number, number], b: [number, number], width: number, layer: keyof typeof roadVertices, y: number) {
      const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
      if (length < .08) return;
      const normalX = -dz / length * width / 2, normalZ = dx / length * width / 2;
      const ax = a[0] + normalX, az = a[1] + normalZ;
      const bx = b[0] + normalX, bz = b[1] + normalZ;
      const cx = b[0] - normalX, cz = b[1] - normalZ;
      const dx2 = a[0] - normalX, dz2 = a[1] - normalZ;
      roadVertices[layer].push(ax,y,az, bx,y,bz, cx,y,cz, ax,y,az, cx,y,cz, dx2,y,dz2);
      roadUvs[layer].push(ax * .18,az * .18, bx * .18,bz * .18, cx * .18,cz * .18,
        ax * .18,az * .18, cx * .18,cz * .18, dx2 * .18,dz2 * .18);
    }
    fetch("/assets/jeddah-osm.json").then(response => response.json()).then((ways: MapWay[]) => {
      scheduleIdle(() => {
      if (disposed) return;
      const rooftopUnits: { x: number; y: number; z: number; width: number; depth: number }[] = [];
      const parapetVertices: number[] = [];
      const nearbyMapped: { x: number; z: number; width: number; depth: number; height: number; variant: number; fallback: T.Mesh }[] = [];
      const occupied: { x: number; z: number; radius: number }[] = [];
      const streets: { ax: number; az: number; bx: number; bz: number; width: number }[] = [];
      const lampSites: { x: number; z: number; angle: number }[] = [];
      for (let wayIndex = 0; wayIndex < ways.length; wayIndex++) {
        const way = ways[wayIndex];
        const points = way.points.map(project);
        if (way.type === "road") {
          if (way.kind === "service") {
            let pathLength = 0;
            for (let i = 1; i < points.length; i++) pathLength += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
            const middle = points[Math.floor(points.length / 2)];
            // Tiny mapped service loops read as floating polygons beside the modeled plaza parking.
            if (middle && pathLength < 16 && Math.hypot(middle[0] + 18, middle[1] - 33) < 55) continue;
          }
          const width = way.kind === "primary" || way.kind === "trunk" ? 6 : way.kind === "secondary" ? 3.6 : 2.1;
          for (let i = 1; i < points.length; i++) {
            streets.push({ ax: points[i - 1][0], az: points[i - 1][1], bx: points[i][0], bz: points[i][1], width });
            if (width === 6 && wayIndex % 3 === 0) roadSegment(points[i - 1], points[i], width + 3.2, "verge", -.31);
            roadSegment(points[i - 1], points[i], width, way.kind === "service" || way.kind === "footway" || way.kind === "track" ? "service" : "asphalt", -.27);
            if (width >= 3.6) {
              const a = points[i - 1], b = points[i];
              const dx = b[0] - a[0], dz = b[1] - a[1], length = Math.hypot(dx, dz);
              for (let distance = 0; distance + .55 < length; distance += 1.8) {
                const start = distance / length, end = (distance + .55) / length;
                for (const offset of width === 6 ? [-1.55, 1.55] : [0]) {
                  const nx = -dz / length * offset, nz = dx / length * offset;
                  roadSegment([a[0] + dx * start + nx, a[1] + dz * start + nz],
                    [a[0] + dx * end + nx, a[1] + dz * end + nz], .045, "marking", -.225);
                }
              }
              if (width === 6 && lampSites.length < 100) {
                for (let distance = 9; distance < length; distance += 13) {
                  const side = wayIndex % 2 ? 1 : -1;
                  const x = a[0] + dx * distance / length - dz / length * side * 4.1;
                  const z = a[1] + dz * distance / length + dx / length * side * 4.1;
                  if (Math.abs(x) < 120 && z > -75 && z < 155 && Math.hypot(x + 18, z - 33) > 22) {
                    lampSites.push({ x, z, angle: Math.atan2(dz, dx) });
                  }
                }
              }
            }
          }
        } else if (points.length >= 4) {
          const centerX = points.reduce((sum, point) => sum + point[0], 0) / points.length;
          const centerZ = points.reduce((sum, point) => sum + point[1], 0) / points.length;
          if ((Math.abs(centerX) < 18 && centerZ > -30 && centerZ < 20) || Math.hypot(centerX + 18, centerZ - 33) < 17) continue;
          const shape = new T.Shape();
          shape.moveTo(points[0][0], -points[0][1]);
          for (const point of points.slice(1)) shape.lineTo(point[0], -point[1]);
          const measuredHeight = Number.parseFloat(way.height ?? "") / 5;
          const levelsHeight = Number.parseFloat(way.levels ?? "") * .8;
          const variation = (Math.sin(wayIndex * 91.73) + 1) * 1.45;
          const originalHeight = Math.max(1.5, Math.min(Number.isFinite(measuredHeight) ? measuredHeight : Number.isFinite(levelsHeight) ? levelsHeight : 2.7 + variation, 22));
          const spanX = Math.max(...points.map(p => p[0])) - Math.min(...points.map(p => p[0]));
          const spanZ = Math.max(...points.map(p => p[1])) - Math.min(...points.map(p => p[1]));
          const ring = cityRing(centerX, centerZ);
          const height = ring === 0 ? T.MathUtils.clamp(originalHeight * 1.6, 8, 13.5)
            : ring === 1 ? T.MathUtils.clamp(originalHeight * 2 + 6 + hash(centerX, centerZ) * 4, 16, 28)
              : T.MathUtils.clamp(originalHeight * 2.5 + 17 + hash(centerX, centerZ) * 8, 25, 45);
          occupied.push({ x: centerX, z: centerZ, radius: Math.min(15, Math.max(spanX, spanZ) * .65) });
          const geometry = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
          geometry.rotateX(-Math.PI / 2);
          const style = pickCityStyle(centerX, centerZ, ring);
          const building = new T.Mesh(geometry, [cityRoof, ringMaterials[ring].mapped[style]]);
          building.position.y = -.34;
          building.castShadow = ring === 0; building.receiveShadow = ring === 0; scene.add(building);
          if (ring === 0 && spanX >= 2 && spanZ >= 2) {
            const columns = spanX >= 18 ? 2 : 1, rows = spanZ >= 18 ? 2 : 1;
            for (let column = 0; column < columns; column++) for (let row = 0; row < rows; row++) {
              const x = centerX + (column - (columns - 1) / 2) * spanX / columns;
              const z = centerZ + (row - (rows - 1) / 2) * spanZ / rows;
              nearbyMapped.push({ x, z, width: spanX / columns - .3, depth: spanZ / rows - .3, height,
                variant: Math.floor(hash(x + 41, z - 29) * 4), fallback: building });
            }
            continue;
          }
          // Roof edges and small mechanical units give the aerial view a legible scale.
          if (ring < 2 && Math.abs(centerX) < 140 && centerZ > -100 && centerZ < 150) {
            for (let j = 1; j < points.length; j++) {
              const a = points[j - 1], b = points[j];
              parapetVertices.push(a[0], height - .22, a[1], b[0], height - .22, b[1]);
            }
            if (spanX > 2.1 && spanZ > 2.1) rooftopUnits.push({ x: centerX, y: height - .09, z: centerZ, width: Math.min(spanX * .3, 1.3), depth: Math.min(spanZ * .25, .9) });
          }
        }
      }
      if (parapetVertices.length) {
        const edgeGeometry = new T.BufferGeometry();
        edgeGeometry.setAttribute("position", new T.Float32BufferAttribute(parapetVertices, 3));
        const edges = new T.LineSegments(edgeGeometry, new T.LineBasicMaterial({ color: 0xaaa394, transparent: true, opacity: .85 }));
        scene.add(edges);
      }
      if (rooftopUnits.length) {
        const unitGeometry = new T.BoxGeometry(1, 1, 1);
        const units = new T.InstancedMesh(unitGeometry, concrete, rooftopUnits.length);
        const transform = new T.Object3D();
        rooftopUnits.forEach((unit, i) => {
          transform.position.set(unit.x, unit.y, unit.z);
          transform.scale.set(unit.width, .5, unit.depth);
          transform.rotation.y = i * 1.71;
          transform.updateMatrix(); units.setMatrixAt(i, transform.matrix);
        });
        scene.add(units);
      }
      // Sparse OSM blocks are filled by pooled instances in three distance rings.
      const generated: { x: number; z: number; width: number; depth: number; height: number; style: number; ring: CityRing; setback: boolean }[] = [];
      const parks: { x: number; z: number; width: number; depth: number }[] = [];
      const pavedLots: { x: number; z: number; width: number; depth: number }[] = [];
      for (let x = -145; x <= 145; x += 9) for (let z = -85; z <= 175; z += 9) {
        const px = x + (hash(x, z) - .5) * 2.5, pz = z + (hash(z, x) - .5) * 2.5;
        if (Math.hypot(px + 18, pz - 33) < 22) continue;
        const distanceFromFlag = Math.hypot(px + 18, pz - 33);
        const towardInitialCamera = (px + 18) * -34 + (pz - 33) * 52;
        if (Math.abs(px) < 19 && pz > -31 && pz < 5) continue;
        if (occupied.some(site => Math.hypot(px - site.x, pz - site.z) < site.radius + 4.2)) continue;
        if (streets.some(street => {
          const clearance = street.width / 2 + 3.35;
          if (px < Math.min(street.ax, street.bx) - clearance || px > Math.max(street.ax, street.bx) + clearance ||
              pz < Math.min(street.az, street.bz) - clearance || pz > Math.max(street.az, street.bz) + clearance) return false;
          const dx = street.bx - street.ax, dz = street.bz - street.az;
          const t = T.MathUtils.clamp(((px - street.ax) * dx + (pz - street.az) * dz) / (dx * dx + dz * dz || 1), 0, 1);
          return Math.hypot(px - street.ax - t * dx, pz - street.az - t * dz) < clearance;
        })) continue;
        if (towardInitialCamera > 0 && distanceFromFlag < 125) {
          const landUse = hash(x + 5, z);
          if (landUse < .23) parks.push({ x: px, z: pz, width: 6.8, depth: 6.7 });
          else pavedLots.push({ x: px, z: pz, width: 6.15 + hash(x + 22, z) * .35, depth: 5.8 + hash(x, z + 13) * .35 });
          continue;
        }
        if (hash(x + 5, z) < .18) {
          parks.push({ x: px, z: pz, width: 5.3 + hash(x + 9, z) * 1.4, depth: 5 + hash(x + 4, z) * 1.5 });
          continue;
        }
        const ring = cityRing(px, pz);
        const rightCluster = px > 20 && pz > -60 && pz < 95;
        const clearParcel = hash(x - 13, z + 19) < [.18, .25, .32][ring] + (rightCluster ? .24 : 0);
        if (clearParcel) {
          if (hash(x + 34, z - 7) < .7) parks.push({ x: px, z: pz, width: 6.2, depth: 6.1 });
          else pavedLots.push({ x: px, z: pz, width: 6.1, depth: 5.9 });
          continue;
        }
        const height = ring === 0 ? 8.2 + hash(x + 3, z + 7) * 5.1
          : ring === 1 ? 16.5 + hash(x + 3, z + 7) * 11.5
            : 25 + hash(x + 3, z + 7) * 16;
        generated.push({ x: px, z: pz,
          width: 3.7 + hash(x + 1, z) * (ring === 0 ? 2.4 : ring === 1 ? 2.9 : 4.0),
          depth: 3.6 + hash(x, z + 1) * (ring === 0 ? 2.5 : ring === 1 ? 3.0 : 4.1),
          height, style: pickCityStyle(px, pz, ring), ring,
          setback: ring === 1 && hash(x + 19, z - 13) > .79 });
      }
      // Reserve one background parcel for the supplied architectural tower model.
      const towerIndex = generated.reduce((best, block, index) => {
        if (block.ring === 0) return best;
        if (best < 0) return index;
        const distance = Math.hypot(block.x - 75, block.z + 35);
        const previous = generated[best];
        return distance < Math.hypot(previous.x - 75, previous.z + 35) ? index : best;
      }, -1);
      const towerSite = towerIndex < 0 ? null : generated.splice(towerIndex, 1)[0];
      const blockGeometry = new T.BoxGeometry(1, 1, 1);
      const roofMaterial = cityRoof;
      const transform = new T.Object3D();
      const plots = new T.InstancedMesh(blockGeometry, [concrete, concrete, stone, concrete, concrete, concrete], generated.length);
      generated.forEach((block, i) => {
        transform.position.set(block.x, -.27, block.z);
        transform.scale.set(block.width + 1.35, .13, block.depth + 1.35);
        transform.rotation.y = (hash(block.x, block.z + 6) - .5) * .14;
        transform.updateMatrix(); plots.setMatrixAt(i, transform.matrix);
      });
      plots.receiveShadow = true; scene.add(plots);
      if (pavedLots.length) {
        const parkingCurb = mat(0x9b9b95, .97);
        const parkingSurface = mat(0x777e7b, .97);
        const parkingMarking = new T.MeshBasicMaterial({ color: 0xc7cac4 }); materials.add(parkingMarking);
        const lots = new T.InstancedMesh(new T.BoxGeometry(1, .1, 1), parkingCurb, pavedLots.length);
        const surfaces = new T.InstancedMesh(new T.BoxGeometry(1, .05, 1), parkingSurface, pavedLots.length);
        pavedLots.forEach((lot, i) => {
          transform.position.set(lot.x, -.3, lot.z);
          transform.rotation.set(0, 0, 0);
          transform.scale.set(lot.width, 1, lot.depth);
          transform.updateMatrix(); lots.setMatrixAt(i, transform.matrix);
          transform.position.y = -.225;
          transform.scale.set(lot.width - .38, 1, lot.depth - .38);
          transform.updateMatrix(); surfaces.setMatrixAt(i, transform.matrix);
        });
        lots.receiveShadow = true; surfaces.receiveShadow = true; scene.add(lots, surfaces);
        const stripes = new T.InstancedMesh(new T.BoxGeometry(.025, .006, 2.1), parkingMarking, pavedLots.length * 5);
        pavedLots.forEach((lot, i) => {
          for (let stripe = 0; stripe < 5; stripe++) {
            transform.position.set(lot.x - 2.4 + stripe * 1.2, -.185, lot.z);
            transform.rotation.set(0, 0, 0); transform.scale.set(1, 1, 1);
            transform.updateMatrix(); stripes.setMatrixAt(i * 5 + stripe, transform.matrix);
          }
        });
        scene.add(stripes);
        const parked: CarSpot[] = [];
        const carColors = [0xc7c5bf, 0x606d72, 0x30393d, 0x9aaba8, 0x8a8277];
        pavedLots.forEach((lot, lotIndex) => {
          for (let slot = 0; slot < 4; slot++) {
            if (hash(lot.x + slot * 5, lot.z + 7) < .3) continue;
            parked.push({ x: lot.x - 1.8 + slot * 1.2, z: lot.z + (hash(lot.x, lot.z + slot) - .5) * .35,
              angle: hash(lot.x + slot, lot.z) > .5 ? Math.PI : 0, color: carColors[(lotIndex + slot * 2) % carColors.length] });
          }
        });
        const bodies = new T.InstancedMesh(new T.BoxGeometry(.63, .17, 1.15), mat(0xffffff, .47), parked.length);
        const cabins = new T.InstancedMesh(new T.BoxGeometry(.51, .12, .56), mat(0x45595f, .28, .16), parked.length);
        parked.forEach((car, i) => {
          transform.position.set(car.x, -.095, car.z);
          transform.rotation.set(0, car.angle, 0); transform.scale.set(1, 1, 1);
          transform.updateMatrix(); bodies.setMatrixAt(i, transform.matrix);
          bodies.setColorAt(i, new T.Color(car.color));
          transform.position.y = .06; transform.updateMatrix(); cabins.setMatrixAt(i, transform.matrix);
        });
        if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
        bodies.castShadow = false; cabins.castShadow = false;
        parkingFallback = new T.Group(); parkingFallback.add(bodies, cabins); scene.add(parkingFallback);
        parkedCars = parked;
      }
      const nearFallbacks: (T.InstancedMesh | undefined)[] = [];
      const skylineCandidates = generated.filter(block => block.ring === 2 && hash(block.x + 29, block.z - 17) > .68);
      const skylineChoice = (block: typeof generated[number]) => skylineCandidates.indexOf(block) < 0 ? -1 : skylineCandidates.indexOf(block) % 2;
      for (const ring of [0, 1, 2] as CityRing[]) {
        for (let style = 0; style < 5; style++) {
          const blocks = generated.filter(block => block.style === style && block.ring === ring && skylineChoice(block) < 0);
          if (!blocks.length) continue;
          const wall = ringMaterials[ring].blocks[style];
          const mesh = new T.InstancedMesh(blockGeometry, [wall, wall, roofMaterial, roofMaterial, wall, wall], blocks.length);
          blocks.forEach((block, i) => {
            const bodyHeight = block.setback ? block.height * .72 : block.height;
            transform.position.set(block.x, bodyHeight / 2 - .34, block.z);
            transform.scale.set(block.width, bodyHeight, block.depth);
            transform.rotation.y = (hash(block.x, block.z + 6) - .5) * .14;
            transform.updateMatrix(); mesh.setMatrixAt(i, transform.matrix);
          });
          mesh.castShadow = ring === 0; mesh.receiveShadow = ring === 0; scene.add(mesh);
          if (ring === 0) nearFallbacks[style] = mesh;
          if (ring === 1) {
            const stepped = blocks.filter(block => block.setback);
            if (stepped.length) {
              const upper = new T.InstancedMesh(blockGeometry, [wall, wall, roofMaterial, roofMaterial, wall, wall], stepped.length);
              stepped.forEach((block, i) => {
                const lower = block.height * .72, upperHeight = block.height - lower;
                transform.position.set(block.x, lower + upperHeight / 2 - .34, block.z);
                transform.scale.set(block.width * .78, upperHeight, block.depth * .78);
                transform.rotation.y = (hash(block.x, block.z + 6) - .5) * .14;
                transform.updateMatrix(); upper.setMatrixAt(i, transform.matrix);
              });
              scene.add(upper);
            }
          }
        }
      }
      const skylineFallbacks: (T.InstancedMesh | undefined)[] = [];
      for (const variant of [0, 1]) {
        const towers = generated.filter(block => skylineChoice(block) === variant);
        if (!towers.length) continue;
        const wall = ringMaterials[2].blocks[4];
        const fallback = new T.InstancedMesh(blockGeometry, [wall, wall, roofMaterial, roofMaterial, wall, wall], towers.length);
        towers.forEach((block, i) => {
          transform.position.set(block.x, block.height / 2 - .34, block.z);
          transform.scale.set(block.width, block.height, block.depth);
          transform.rotation.y = (hash(block.x, block.z + 6) - .5) * .14;
          transform.updateMatrix(); fallback.setMatrixAt(i, transform.matrix);
        });
        fallback.castShadow = false; fallback.receiveShadow = false; scene.add(fallback);
        skylineFallbacks[variant] = fallback;
      }
      let cityModelsStarted = false;
      startCityModels = () => {
        if (cityModelsStarted || disposed) return;
        cityModelsStarted = true;
        const loader = new GLTFLoader();
        const atlasPromise = textureLoader.loadAsync("/assets/city/colormap.png");
        const variants = ["building_i", "building_j", "building_l", "building_n", "building_skyscraper_a", "building_skyscraper_c"];
        variants.forEach((name, variant) => {
          const near = variant < 4;
          const blocks = near ? generated.filter(block => block.ring === 0 && block.style === variant)
            : generated.filter(block => skylineChoice(block) === variant - 4);
          const mapped = near ? nearbyMapped.filter(block => block.variant === variant) : [];
          const generatedFallback = near ? nearFallbacks[variant] : skylineFallbacks[variant - 4];
          if (!blocks.length && !mapped.length) return;
          const fallback = new T.Group();
          if (generatedFallback) fallback.add(generatedFallback);
          for (const block of mapped) fallback.add(block.fallback);
          scene.add(fallback);
          loader.load(`/assets/city/${name}.glb`, gltf => {
            const source = gltf.scene.getObjectByProperty("type", "Mesh") as T.Mesh | undefined;
            if (!source) return;
            const sourceMaterial = source.material as T.MeshStandardMaterial;
            if (disposed) { source.geometry.dispose(); sourceMaterial.map?.dispose(); sourceMaterial.dispose(); return; }
            source.geometry.computeBoundingBox();
            const bounds = source.geometry.boundingBox!;
            const size = new T.Vector3(); bounds.getSize(size);
            if (!size.x || !size.y || !size.z) return;
            materials.add(sourceMaterial);
            void atlasPromise.then(atlas => {
              if (disposed) { source.geometry.dispose(); return; }
              textures.add(atlas);
              const wall = near ? CITY.walls[variant] : 0xaab4ba;
              const modelMaterial = new T.MeshStandardMaterial({
                map: recolorCityAtlas(atlas, wall, !near),
                roughness: near ? .74 : .39, metalness: near ? .05 : .24,
                envMapIntensity: near ? .6 : .85,
              });
              materials.add(modelMaterial);
              const detailed = new T.InstancedMesh(source.geometry, modelMaterial, blocks.length + mapped.length);
              [...blocks, ...mapped].forEach((block, i) => {
                transform.position.set(block.x, -.34 - bounds.min.y * block.height / size.y, block.z);
                transform.scale.set(block.width / size.x, block.height / size.y, block.depth / size.z);
                transform.rotation.y = (hash(block.x, block.z + 6) - .5) * .14;
                transform.updateMatrix(); detailed.setMatrixAt(i, transform.matrix);
                if (!near) detailed.setColorAt(i, new T.Color([0xe2e5e2, 0xd5dddf, 0xc6d1d5][Math.floor(hash(block.x, block.z) * 3)]));
              });
              detailed.castShadow = near; detailed.receiveShadow = near;
              detailed.frustumCulled = false;
              scene.add(detailed);
              cityModelPairs.push({ detailed, fallback });
              detailed.visible = !state.current.lite; fallback.visible = state.current.lite;
            }).catch(() => { /* Retain the procedural building if the palette cannot load. */ });
          }, undefined, () => { /* Keep the procedural building when a model cannot load. */ });
        });
        if (towerSite) loader.load("/assets/warehouse/tower.glb", gltf => {
          if (disposed) {
            gltf.scene.traverse(object => { if (object instanceof T.Mesh) object.geometry.dispose(); });
            return;
          }
          const bounds = new T.Box3().setFromObject(gltf.scene);
          const size = bounds.getSize(new T.Vector3());
          const center = bounds.getCenter(new T.Vector3());
          if (size.x < .1 || size.y < .1 || size.z < .1) return;
          const scale = new T.Vector3(10 / size.x, 38 / size.y, 10 / size.z);
          gltf.scene.scale.copy(scale);
          gltf.scene.position.set(towerSite.x - center.x * scale.x, -.34 - bounds.min.y * scale.y, towerSite.z - center.z * scale.z);
          gltf.scene.traverse(object => { if (object instanceof T.Mesh) { object.castShadow = false; object.receiveShadow = false; } });
          scene.add(gltf.scene); towerModel = gltf.scene;
          towerModel.visible = !state.current.lite;
        }, undefined, () => { /* The distant skyline remains usable without the optional tower. */ });
      };
      if (!state.current.lite) startCityModels();
      const warmBands: { x: number; y: number; z: number; width: number; depth: number }[] = [];
      const coolBands: typeof warmBands = [];
      const storefronts: { x: number; z: number; width: number; depth: number }[] = [];
      const generatedRoofUnits: { x: number; y: number; z: number; width: number; depth: number }[] = [];
      const waterTanks: { x: number; y: number; z: number }[] = [];
      for (const block of generated) {
        if (block.ring !== 0) continue;
        const bands = block.style === 2 || block.style === 4 ? coolBands : warmBands;
        for (let y = 2.65; y < block.height - .55; y += 2.65) {
          bands.push({ x: block.x, y: y - .34, z: block.z, width: block.width + .13, depth: block.depth + .13 });
        }
        if ((block.style === 1 || block.style === 2) && block.height > 4.2) {
          storefronts.push({ x: block.x, z: block.z, width: block.width + .07, depth: block.depth + .07 });
        }
        if (hash(block.x - 8, block.z + 4) > .62 && block.width > 3.8) {
          generatedRoofUnits.push({ x: block.x + block.width * .17, y: block.height - .08, z: block.z - block.depth * .12,
            width: Math.min(1.15, block.width * .26), depth: Math.min(.95, block.depth * .25) });
        }
        if (hash(block.x + 5, block.z - 9) > .87) {
          waterTanks.push({ x: block.x - block.width * .18, y: block.height + .06, z: block.z + block.depth * .17 });
        }
      }
      for (const [bands, material] of [[warmBands, mat(0xd7cdbd, .92)], [coolBands, mat(0xc8cdd0, .87)]] as const) {
        if (!bands.length) continue;
        const mesh = new T.InstancedMesh(blockGeometry, material, bands.length);
        bands.forEach((band, i) => {
          transform.position.set(band.x, band.y, band.z);
          transform.rotation.set(0, 0, 0); transform.scale.set(band.width, .12, band.depth);
          transform.updateMatrix(); mesh.setMatrixAt(i, transform.matrix);
        });
        scene.add(mesh);
      }
      if (storefronts.length) {
        const shopGlass = mat(0x83979d, .33, .18);
        const shops = new T.InstancedMesh(blockGeometry, shopGlass, storefronts.length);
        storefronts.forEach((front, i) => {
          transform.position.set(front.x, .44, front.z);
          transform.rotation.set(0, 0, 0); transform.scale.set(front.width, 1.55, front.depth);
          transform.updateMatrix(); shops.setMatrixAt(i, transform.matrix);
        });
        scene.add(shops);
      }
      if (generatedRoofUnits.length) {
        const units = new T.InstancedMesh(blockGeometry, concrete, generatedRoofUnits.length);
        generatedRoofUnits.forEach((unit, i) => {
          transform.position.set(unit.x, unit.y, unit.z);
          transform.rotation.set(0, i * .7, 0); transform.scale.set(unit.width, .44, unit.depth);
          transform.updateMatrix(); units.setMatrixAt(i, transform.matrix);
        });
        scene.add(units);
      }
      if (waterTanks.length) {
        const tanks = new T.InstancedMesh(new T.CylinderGeometry(.3, .3, .55, 9), mat(0xb9bcb9, .81), waterTanks.length);
        waterTanks.forEach((tank, i) => {
          transform.position.set(tank.x, tank.y, tank.z);
          transform.rotation.set(0, 0, 0); transform.scale.set(1, 1, 1);
          transform.updateMatrix(); tanks.setMatrixAt(i, transform.matrix);
        });
        scene.add(tanks);
      }
      const screenVertical: { x: number; y: number; z: number; height: number }[] = [];
      const screenHorizontal: { x: number; y: number; z: number; width: number }[] = [];
      for (const block of generated) {
        if (block.ring === 2 || hash(block.x + 41, block.z - 13) < .8) continue;
        const span = Math.min(2.1, block.width * .42);
        const height = Math.min(4.1, block.height * .34);
        const centerX = block.x + block.width * .17, centerY = block.height * .48;
        const frontZ = block.z + block.depth / 2 + .11;
        for (let slat = 0; slat < 5; slat++) {
          screenVertical.push({ x: centerX - span / 2 + span * slat / 4, y: centerY, z: frontZ, height });
        }
        for (let rail = 0; rail < 3; rail++) {
          screenHorizontal.push({ x: centerX, y: centerY - height / 2 + height * (rail + 1) / 4, z: frontZ, width: span });
        }
      }
      const screenStone = mat(0xbfb6a6, .91);
      if (screenVertical.length) {
        const slats = new T.InstancedMesh(blockGeometry, screenStone, screenVertical.length);
        screenVertical.forEach((slat, i) => {
          transform.position.set(slat.x, slat.y, slat.z);
          transform.rotation.set(0, 0, 0); transform.scale.set(.075, slat.height, .11);
          transform.updateMatrix(); slats.setMatrixAt(i, transform.matrix);
        });
        scene.add(slats);
      }
      if (screenHorizontal.length) {
        const rails = new T.InstancedMesh(blockGeometry, screenStone, screenHorizontal.length);
        screenHorizontal.forEach((rail, i) => {
          transform.position.set(rail.x, rail.y, rail.z);
          transform.rotation.set(0, 0, 0); transform.scale.set(rail.width, .065, .11);
          transform.updateMatrix(); rails.setMatrixAt(i, transform.matrix);
        });
        scene.add(rails);
      }
      if (parks.length) {
        const lawns = new T.InstancedMesh(new T.BoxGeometry(1, .045, 1), grass, parks.length);
        parks.forEach((park, i) => {
          transform.position.set(park.x, -.24, park.z);
          transform.rotation.set(0, hash(park.x, park.z) * .18, 0);
          transform.scale.set(park.width, 1, park.depth);
          transform.updateMatrix(); lawns.setMatrixAt(i, transform.matrix);
          if (i % 6 === 0) addPalm(park.x, park.z, .72);
        });
        lawns.receiveShadow = true;
        scene.add(lawns);
      }
      const safeLamps = lampSites.filter(site =>
        !occupied.some(building => Math.hypot(site.x - building.x, site.z - building.z) < building.radius + 1) &&
        !generated.some(building => Math.abs(site.x - building.x) < building.width / 2 + .7 && Math.abs(site.z - building.z) < building.depth / 2 + .7) &&
        Math.abs(site.x) > 17,
      ).slice(0, 64);
      const darkMetal = mat(0x5e625f, .42, .5);
      const lampGlow = new T.MeshStandardMaterial({ color: 0xffe6bc, emissive: 0xffd6a2, emissiveIntensity: .35, roughness: .38 });
      materials.add(lampGlow);
      const poles = new T.InstancedMesh(new T.CylinderGeometry(.035, .045, 3.7, 8), darkMetal, safeLamps.length);
      const heads = new T.InstancedMesh(new T.BoxGeometry(.7, .09, .18), lampGlow, safeLamps.length);
      safeLamps.forEach((site, i) => {
        transform.position.set(site.x, 1.55, site.z); transform.rotation.set(0, 0, 0);
        transform.scale.set(1, 1, 1); transform.updateMatrix(); poles.setMatrixAt(i, transform.matrix);
        transform.position.set(site.x, 3.36, site.z);
        transform.rotation.set(0, site.angle, 0); transform.updateMatrix(); heads.setMatrixAt(i, transform.matrix);
      });
      scene.add(poles, heads);
      for (const [layer, material] of [["verge", grass], ["asphalt", asphalt], ["service", pavement], ["marking", marking]] as const) {
        const geometry = new T.BufferGeometry();
        geometry.setAttribute("position", new T.Float32BufferAttribute(roadVertices[layer], 3));
        geometry.setAttribute("uv", new T.Float32BufferAttribute(roadUvs[layer], 2));
        geometry.computeVertexNormals();
        const mesh = new T.Mesh(geometry, material);
        mesh.material.side = T.DoubleSide;
        scene.add(mesh);
      }
      }, 2400);
    }).catch(() => { /* Keep the office journey usable if map data is unavailable. */ });
    // The King Abdullah Flagpole plaza: circular roadway, concentric paving and planted swirls.
    const flagCenter = new T.Vector3(-18, 0, 33);
    const grass = mat(0xffffff, .98), palePaving = mat(0xd2cab9, .9), darkPaving = mat(0x777b75, .88);
    const lawnCanvas = document.createElement("canvas"); lawnCanvas.width = lawnCanvas.height = 256;
    const lawnContext = lawnCanvas.getContext("2d")!;
    lawnContext.fillStyle = "#3f6242"; lawnContext.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 9000; i++) {
      lawnContext.fillStyle = ["#315639", "#6e8050", "#4f6c42", "#7c845d"][i % 4];
      lawnContext.globalAlpha = .08 + Math.random() * .24;
      lawnContext.fillRect(Math.random() * 256, Math.random() * 256, .3 + Math.random() * 1.5, 1 + Math.random() * 5);
    }
    lawnContext.globalAlpha = 1;
    const lawnMap = new T.CanvasTexture(lawnCanvas); lawnMap.colorSpace = T.SRGBColorSpace;
    lawnMap.wrapS = lawnMap.wrapT = T.RepeatWrapping; lawnMap.repeat.set(3, 3);
    lawnMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.add(lawnMap); grass.map = lawnMap; grass.needsUpdate = true;
    const flagPole = mat(0xe4e3de, .31, .45);
    function ring(inner: number, outer: number, y: number, material: T.Material) {
      const mesh = new T.Mesh(new T.RingGeometry(inner, outer, 96), material);
      mesh.rotation.x = -Math.PI / 2; mesh.position.set(flagCenter.x, y, flagCenter.z);
      mesh.receiveShadow = true; scene.add(mesh); return mesh;
    }
    ring(12.4, 15.4, -.22, asphalt);
    ring(12.3, 12.4, -.19, marking);
    ring(15.35, 15.45, -.19, marking);
    ring(15.45, 15.7, -.18, pavement);
    ring(15.55, 18.3, -.24, grass);
    ring(0, 12.3, -.17, palePaving);
    ring(10.8, 11.6, -.15, darkPaving);
    ring(9.3, 10.3, -.14, grass);
    ring(7.7, 8.2, -.13, darkPaving);
    ring(1.4, 2, -.1, darkPaving);
    for (let segment = 0; segment < 12; segment++) {
      const start = segment * Math.PI / 6 + .04;
      const end = start + Math.PI / 6 - .11;
      const shape = new T.Shape();
      shape.moveTo(Math.cos(start) * 2.1, Math.sin(start) * 2.1);
      for (let step = 0; step <= 12; step++) {
        const angle = start + (end - start) * step / 12;
        shape.lineTo(Math.cos(angle) * (segment % 3 === 0 ? 8.8 : 7.2), Math.sin(angle) * (segment % 3 === 0 ? 8.8 : 7.2));
      }
      for (let step = 12; step >= 0; step--) {
        const angle = start + (end - start) * step / 12;
        shape.lineTo(Math.cos(angle) * 2.1, Math.sin(angle) * 2.1);
      }
      const bed = new T.Mesh(new T.ShapeGeometry(shape), grass);
      bed.rotation.x = -Math.PI / 2; bed.position.set(flagCenter.x, -.115, flagCenter.z);
      bed.receiveShadow = true; scene.add(bed);
    }
    // CC0 palm asset: https://mint.gg/free-3d-models/palm-tree
    // Only place trunks on planted surfaces, never on mapped traffic lanes.
    const palmLocations: { x: number; z: number; scale: number }[] = [];
    let nearPalms: T.InstancedMesh | null = null;
    let farPalms: T.InstancedMesh | null = null;
    let palmHeight = 1;
    let palmBase = 0;
    const palmTransform = new T.Object3D();
    function placePalm(location: { x: number; z: number; scale: number }) {
      const target = Math.hypot(location.x + 9, location.z - 16) < 72 ? nearPalms : farPalms;
      if (!target || target.count >= target.instanceMatrix.count) return;
      const size = 3.2 * location.scale / palmHeight;
      palmTransform.scale.setScalar(size);
      palmTransform.position.set(location.x, -.24 - palmBase * size, location.z);
      palmTransform.rotation.y = (location.x * 7.13 + location.z * 3.77) % (Math.PI * 2);
      palmTransform.updateMatrix(); target.setMatrixAt(target.count++, palmTransform.matrix);
      target.instanceMatrix.needsUpdate = true;
    }
    function addPalm(x: number, z: number, scale: number) {
      const location = { x, z, scale };
      palmLocations.push(location);
      placePalm(location);
    }
    new GLTFLoader().load("/assets/jeddah-palm-geometry.glb", gltf => {
      if (disposed) { gltf.scene.traverse(object => { if (object instanceof T.Mesh) object.geometry.dispose(); }); return; }
      gltf.scene.traverse(object => {
        if (object instanceof T.Mesh && object.material instanceof T.MeshStandardMaterial) {
          object.material.metalness = 0;
          object.material.roughness = .92;
          object.material.envMapIntensity = .3;
          object.material.side = T.DoubleSide;
          object.material.needsUpdate = true;
        }
      });
      textureLoader.load("/assets/jeddah-palm-color.jpg", texture => {
        if (disposed) { texture.dispose(); return; }
        texture.colorSpace = T.SRGBColorSpace;
        texture.flipY = false;
        textures.add(texture);
        gltf.scene.traverse(object => {
          if (object instanceof T.Mesh && object.material instanceof T.MeshStandardMaterial) {
            object.material.map = texture;
            object.material.needsUpdate = true;
          }
        });
        gltf.scene.updateMatrixWorld(true);
        const source = gltf.scene.getObjectByProperty("isMesh", true) as T.Mesh<T.BufferGeometry, T.MeshStandardMaterial> | undefined;
        if (!source) return;
        const geometry = source.geometry.clone(); geometry.applyMatrix4(source.matrixWorld);
        geometry.computeBoundingBox();
        const bounds = geometry.boundingBox!;
        palmHeight = bounds.max.y - bounds.min.y;
        palmBase = bounds.min.y;
        nearPalms = new T.InstancedMesh(geometry, source.material, 128);
        farPalms = new T.InstancedMesh(geometry, source.material, 128);
        for (const palms of [nearPalms, farPalms]) { palms.count = 0; palms.frustumCulled = false; scene.add(palms); }
        nearPalms.castShadow = true;
        source.geometry.dispose();
        palmLocations.forEach(placePalm);
      });
    });
    for (let i = 0; i < 18; i++) {
      const angle = i * Math.PI * 2 / 18;
      addPalm(flagCenter.x + Math.cos(angle) * 17.2, flagCenter.z + Math.sin(angle) * 17.2, .8 + (i % 4) * .07);
    }
    const traffic: { car: T.Group; angle: number; speed: number }[] = [];
    const carPaint = [mat(0xf5f1e8, .32), mat(0x777e82, .35, .25), mat(0x252b2c, .36), mat(0xb9aa8a, .4)];
    const windscreen = mat(0x35444a, .2, .28);
    for (let i = 0; i < 14; i++) {
      const car = new T.Group(); scene.add(car);
      box([.51, .2, 1], [0, 0, 0], carPaint[i % carPaint.length], car, .07);
      box([.43, .11, .5], [0, .14, -.03], windscreen, car, .045);
      traffic.push({ car, angle: i * Math.PI * 2 / 14, speed: .09 + (i % 4) * .008 });
    }
    type VehicleBatch = { meshes: T.InstancedMesh[]; moving: { trafficIndex: number; instanceIndex: number }[] };
    const vehicleBatches: VehicleBatch[] = [];
    let vehicleModelsStarted = false;
    let vehicleModelsReady = false;
    const carTransform = new T.Object3D();
    function startVehicleModels() {
      if (vehicleModelsStarted || !parkedCars.length || disposed) return;
      vehicleModelsStarted = true;
      const loader = new GLTFLoader();
      Promise.all([
        loader.loadAsync("/assets/warehouse/audi.glb"),
        loader.loadAsync("/assets/warehouse/bmw.glb"),
        loader.loadAsync("/assets/warehouse/ferrari.glb"),
      ]).then(assets => {
        if (disposed) {
          assets.forEach(asset => asset.scene.traverse(object => { if (object instanceof T.Mesh) object.geometry.dispose(); }));
          return;
        }
        const featuredParked = parkedCars
          .filter(car => Math.hypot(car.x + 18, car.z - 33) < 115)
          .sort((a, b) => Math.hypot(a.x + 18, a.z - 33) - Math.hypot(b.x + 18, b.z - 33))
          .slice(0, 64);
        const modelForCar = (index: number) => index % 16 === 0 ? 2 : index % 4 === 0 ? 1 : 0;
        assets.forEach((asset, variant) => {
          const parked = featuredParked.filter((_, index) => modelForCar(index) === variant);
          const moving = traffic.map((_, index) => index).filter(index => modelForCar(index) === variant);
          asset.scene.updateMatrixWorld(true);
          const bounds = new T.Box3().setFromObject(asset.scene);
          const size = bounds.getSize(new T.Vector3());
          const center = bounds.getCenter(new T.Vector3());
          const scale = new T.Vector3(.58 / size.x, .34 / size.y, 1.08 / size.z);
          const sourceMeshes: T.Mesh[] = [];
          asset.scene.traverse(object => { if (object instanceof T.Mesh) sourceMeshes.push(object); });
          const meshes: T.InstancedMesh[] = [];
          for (const source of sourceMeshes) {
            const geometry = source.geometry.clone();
            geometry.applyMatrix4(source.matrixWorld);
            geometry.translate(-center.x, -bounds.min.y, -center.z);
            geometry.scale(scale.x, scale.y, scale.z);
            const mesh = new T.InstancedMesh(geometry, source.material, parked.length + moving.length);
            mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false;
            parked.forEach((car, index) => {
              carTransform.position.set(car.x, -.18, car.z);
              carTransform.rotation.set(0, car.angle, 0); carTransform.scale.set(1, 1, 1);
              carTransform.updateMatrix(); mesh.setMatrixAt(index, carTransform.matrix);
            });
            moving.forEach((trafficIndex, index) => {
              const vehicle = traffic[trafficIndex];
              carTransform.position.copy(vehicle.car.position);
              carTransform.position.y = -.18;
              carTransform.rotation.set(0, vehicle.car.rotation.y, 0);
              carTransform.updateMatrix(); mesh.setMatrixAt(parked.length + index, carTransform.matrix);
            });
            mesh.instanceMatrix.needsUpdate = true;
            scene.add(mesh); meshes.push(mesh);
          }
          sourceMeshes.forEach(source => source.geometry.dispose());
          vehicleBatches.push({ meshes, moving: moving.map((trafficIndex, index) => ({ trafficIndex, instanceIndex: parked.length + index })) });
        });
        vehicleModelsReady = true;
      }).catch(() => { /* Keep the lightweight vehicles when model loading fails. */ });
    }
    const base = new T.Mesh(new T.CylinderGeometry(.74, 1.1, .7, 48), darkPaving);
    base.position.set(flagCenter.x, .2, flagCenter.z); base.castShadow = true; scene.add(base);
    cylinder(.095, 29, [-18, 14.8, 33], flagPole);
    const flagCanvas = document.createElement("canvas"); flagCanvas.width = 1024; flagCanvas.height = 512;
    const f = flagCanvas.getContext("2d")!; f.fillStyle = "#07683a"; f.fillRect(0, 0, 1024, 512);
    f.fillStyle = "white"; f.textAlign = "center"; f.font = "bold 75px serif"; f.fillText("لا إله إلا الله محمد رسول الله", 512, 235);
    f.fillRect(300, 335, 430, 8);
    const flagMap = new T.CanvasTexture(flagCanvas); flagMap.colorSpace = T.SRGBColorSpace; textures.add(flagMap);
    const flagMaterial = new T.MeshStandardMaterial({ map: flagMap, side: T.DoubleSide, roughness: .9,
      emissive: 0x197244, emissiveIntensity: .38 }); materials.add(flagMaterial);
    const flag = new T.Mesh(new T.PlaneGeometry(7, 3.5, 32, 16), flagMaterial);
    flag.position.set(-14.5, 26, 33); scene.add(flag);

    // Four-storey stone wings frame a glass atrium. The central ground-floor opening
    // remains unobstructed so the same scroll camera can pass into the boardroom.
    const facadeStone = mat(0xd5cbb9, .86), accentStone = mat(0xbcb29f, .82);
    const darkStone = mat(0x4e4b46, .88), mullion = mat(0x555d5b, .34, .42);
    const wingWindow = mat(0x617b82, .22, .32);
    const architecturalGold = mat(0xb18e50, .3, .82);
    const forecourtStone = mat(0xffffff, .92);
    const pavingCanvas = document.createElement("canvas"); pavingCanvas.width = 512; pavingCanvas.height = 256;
    const pavingContext = pavingCanvas.getContext("2d")!;
    pavingContext.fillStyle = "#c9c0b1"; pavingContext.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 7000; i++) {
      pavingContext.fillStyle = i % 2 ? "rgba(255,247,226,.07)" : "rgba(85,78,69,.055)";
      pavingContext.fillRect(Math.random() * 512, Math.random() * 256, 1 + Math.random() * 3, 1 + Math.random() * 3);
    }
    pavingContext.strokeStyle = "rgba(83,77,66,.23)"; pavingContext.lineWidth = 1.4;
    for (let row = 0; row <= 8; row++) {
      const y = row * 32;
      pavingContext.beginPath(); pavingContext.moveTo(0, y); pavingContext.lineTo(512, y); pavingContext.stroke();
      for (let x = (row % 2) * 32; x < 512; x += 64) {
        pavingContext.beginPath(); pavingContext.moveTo(x, y); pavingContext.lineTo(x, y + 32); pavingContext.stroke();
      }
    }
    const pavingMap = new T.CanvasTexture(pavingCanvas); pavingMap.colorSpace = T.SRGBColorSpace;
    pavingMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.add(pavingMap); forecourtStone.map = pavingMap;
    box([32, .14, 14], [0, -.25, 7.2], forecourtStone).castShadow = false;
    const interior = { walnut: mat(0x4a3626, .58), stone: mat(0xe6dfd0, .3), navy: mat(0x0e1621, .76),
      gold: mat(0xb8975a, .3, .8), leather: mat(0x5a4332, .68), linen: mat(0xd9d2c2, .95) };
    pbr(interior.stone, "marble_01", [4, 3]);
    box([28, .3, 26], [0, -.05, -12], interior.stone);
    for (const side of [-1, 1]) {
      box([1.4, 15.1, 26], [side * 14.3, 7.4, -12], facadeStone);
      box([7.6, 14.9, 1.2], [side * 10.5, 7.4, -.4], facadeStone);
      for (const floorY of [2.0, 5.5, 9.0, 12.5]) {
        for (const windowX of [8.9, 12.15]) {
          const x = side * windowX;
          box([1.75, 2.15, .095], [x, floorY, .24], mullion);
          box([1.55, 1.95, .105], [x, floorY, .32], wingWindow).castShadow = false;
          box([1.85, .12, .25], [x, floorY - 1.15, .37], accentStone);
        }
        for (const z of [-4.3, -9.2, -14.1, -19.0]) {
          box([.095, 2.18, 2.12], [side * 15.04, floorY, z], mullion);
          box([.11, 1.93, 1.86], [side * 15.1, floorY, z], wingWindow).castShadow = false;
        }
      }
      for (const finX of [7.45, 10.55, 13.8]) {
        box([.42, 14.4, .82], [side * finX, 7.45, .6], accentStone);
        box([.66, .22, 1.04], [side * finX, 14.58, .66], facadeStone);
      }
      for (const y of [3.75, 7.4, 11.05]) box([7.7, .22, .95], [side * 10.5, y, .08], accentStone);
      for (const z of [-1.2, -6.7, -12.2, -17.7, -23.2]) box([.33, 14.5, .46], [side * 15.16, 7.4, z], accentStone);
      for (const y of [3.75, 7.4, 11.05]) box([.3, .2, 26], [side * 15.15, y, -12], accentStone);
    }
    box([29, 15, .85], [0, 7.4, -25], facadeStone);
    // The rear wall and ceiling are deliberately below the roof, visible from the camera inside.
    box([22, 5.6, .18], [0, 2.8, -24.44], interior.walnut);
    for (let x = -10.6; x <= 10.6; x += .72) box([.035, 5.5, .08], [x, 2.8, -24.31], darkStone).castShadow = false;
    box([22, .24, 23], [0, 6.0, -12.3], interior.stone);
    const ceilingGlow = new T.MeshBasicMaterial({ color: 0xffe6b7 }); materials.add(ceilingGlow);
    for (const x of [-5.5, 5.5]) {
      box([2.25, .2, 19], [x, 5.78, -12.2], interior.walnut);
      box([.055, .025, 17.5], [x, 5.65, -12.2], ceilingGlow).castShadow = false;
    }
    box([13.2, 9.2, .08], [0, 9.75, -.05], glass).castShadow = false;
    for (const x of [-6.45, -3.2, 0, 3.2, 6.45]) box([.16, 9.35, .28], [x, 9.8, .08], mullion);
    for (const y of [5.3, 8.55, 11.8, 14.4]) box([13.2, .18, .38], [0, y, .13], architecturalGold);
    for (const x of [-5.25, 5.25]) box([2.1, 4.3, .07], [x, 2.15, .16], glass).castShadow = false;
    for (const x of [-4.05, 4.05]) box([.54, 4.75, .95], [x, 2.35, .45], facadeStone);
    box([32, 1.05, 30], [0, 15.1, -12], facadeStone);
    box([32.5, .2, 30.4], [0, 15.75, -12], accentStone);
    box([31.5, .13, .75], [0, 14.43, 2.92], architecturalGold).castShadow = false;
    for (const x of [-15.5, 15.5]) box([.65, .7, 27.8], [x, 14.63, -12], accentStone);

    // Shallow, broad stairs align with the existing interior floor and camera path.
    for (let step = 0; step < 4; step++) {
      const rise = .08 + step * .065;
      box([13.4 - step * .38, rise, 1.17], [0, -.18 + rise / 2, 7.0 - step * 1.06], facadeStone);
      box([13.5 - step * .38, .045, 1.2], [0, -.16 + rise, 7.0 - step * 1.06], accentStone).castShadow = false;
    }
    box([17.4, .58, 5.5], [0, 5.28, 2.8], facadeStone);
    box([18.0, .17, 5.8], [0, 5.62, 2.8], accentStone);
    box([17.2, .09, .2], [0, 5.04, 5.57], architecturalGold).castShadow = false;
    for (const x of [-7.2, 7.2]) {
      box([1.28, 5.25, 1.28], [x, 2.48, 4.15], facadeStone);
      box([1.65, .32, 1.65], [x, .15, 4.15], accentStone);
      box([1.55, .32, 1.55], [x, 4.95, 4.15], accentStone);
    }
    box([10.3, 3.25, .36], [0, 8.25, .83], darkStone);
    box([10.6, .075, .47], [0, 9.91, .9], architecturalGold).castShadow = false;
    box([10.6, .075, .47], [0, 6.6, .9], architecturalGold).castShadow = false;
    const facadeGlow = new T.MeshStandardMaterial({ color: 0xffddab, emissive: 0xffd19a, emissiveIntensity: 1.25, roughness: .4 });
    materials.add(facadeGlow);
    const lightBand = box([9.5, .055, .1], [0, 6.68, 1.08], facadeGlow); lightBand.castShadow = false;
    const featureLight = new T.SpotLight(0xffd9aa, 150, 26, Math.PI / 6, .7, 2);
    featureLight.position.set(-2, 11.7, 7); featureLight.target.position.set(0, 8.4, .9);
    scene.add(featureLight, featureLight.target);
    const uplights: T.PointLight[] = [];
    for (const x of [-7.2, 7.2]) {
      const uplight = new T.PointLight(0xffd3a0, 10, 7, 2);
      uplight.position.set(x, .32, 5.45); scene.add(uplight); uplights.push(uplight);
    }
    const doorLeft = box([1.95, 4.8, .06], [-1, 2.4, 0], glass);
    const doorRight = box([1.95, 4.8, .06], [1, 2.4, 0], glass);
    for (const door of [doorLeft, doorRight]) box([.05, 1.1, .08], [0, 0, .1], architecturalGold, door);
    textureLoader.load("/assets/branding/ehkam-law-firm-logo-light.png", map => {
      if (disposed) { map.dispose(); return; }
      textures.add(map); map.colorSpace = T.SRGBColorSpace;
      const mark = map.clone(); mark.repeat.set(1, .7); mark.offset.set(0, .3); mark.needsUpdate = true; textures.add(mark);
      const material = new T.MeshStandardMaterial({ map: mark, color: 0xffefd2, transparent: true, depthWrite: false,
        emissive: 0xb8975a, emissiveMap: mark, emissiveIntensity: .9, roughness: .31, metalness: .4 }); materials.add(material);
      const sign = new T.Mesh(new T.PlaneGeometry(3.8, 2.38), material); sign.position.set(0, 8.75, 1.055); scene.add(sign);
      const interiorSign = new T.Mesh(new T.PlaneGeometry(3.3, 2.05), material.clone());
      interiorSign.position.set(0, 3.55, -24.18); scene.add(interiorSign);
      const nameCanvas = document.createElement("canvas"); nameCanvas.width = 1024; nameCanvas.height = 128;
      const nameContext = nameCanvas.getContext("2d")!;
      const metallic = nameContext.createLinearGradient(0, 0, 0, 128);
      metallic.addColorStop(0, "#f1d49b"); metallic.addColorStop(.45, "#b8975a"); metallic.addColorStop(1, "#74552e");
      nameContext.font = "600 72px Georgia"; nameContext.textAlign = "center"; nameContext.textBaseline = "middle";
      nameContext.shadowColor = "#21170d"; nameContext.shadowOffsetY = 5; nameContext.shadowBlur = 2;
      nameContext.fillStyle = metallic; nameContext.fillText("EHKAM LAW FIRM", 512, 61);
      const nameMap = new T.CanvasTexture(nameCanvas); nameMap.colorSpace = T.SRGBColorSpace; textures.add(nameMap);
      const nameMaterial = new T.MeshStandardMaterial({ map: nameMap, transparent: true, depthWrite: false,
        emissive: 0xb8975a, emissiveMap: nameMap, emissiveIntensity: .7, metalness: .65, roughness: .28 }); materials.add(nameMaterial);
      const letters = new T.Mesh(new T.PlaneGeometry(8.4, .88), nameMaterial); letters.position.set(0, 7.12, 1.058); scene.add(letters);
    });
    const water = mat(0x4d7580, .2, .28);
    for (const side of [-1, 1]) {
      const x = side * 11.65;
      box([3.15, .17, 4.2], [x, -.12, 8.7], accentStone).castShadow = false;
      box([2.75, .025, 3.8], [x, -.015, 8.7], water).castShadow = false;
      for (const z of [3.2, 12.5]) {
        box([.38, .65, .38], [side * 16.1, .15, z], facadeStone);
      }
      box([.12, .3, 9.4], [side * 16.1, .12, 7.85], architecturalGold).castShadow = false;
      for (const z of [7.4, 12.2]) addPalm(side * 15.1, z, .8);
    }
    box([11.4, .045, 7.2], [0, .14, -11], interior.navy).castShadow = false;
    box([10.2, .28, 3.45], [0, 1.2, -11], interior.walnut, scene, .1);
    box([.045, .012, 3.25], [0, 1.352, -11], interior.gold).castShadow = false;
    for (const x of [-3.65, 3.65]) box([.32, 1.1, 2.4], [x, .55, -11], interior.walnut);
    // Law library on both side walls: recessed shelves and a restrained mix of bindings.
    for (const side of [-1, 1]) {
      for (const z of [-7.2, -12.3, -17.4]) {
        box([.45, 4.1, 3.55], [side * 12.15, 2.05, z], interior.walnut);
        for (const shelfY of [.7, 1.55, 2.4, 3.25]) {
          box([.68, .09, 3.45], [side * 11.95, shelfY, z], interior.walnut);
          for (let book = 0; book < 15; book++) {
            const binding = [interior.leather, interior.navy, darkStone, interior.linen][(book + Math.round(z)) & 3];
            box([.22, .56 + (book % 4) * .045, .15], [side * 11.82, shelfY + .34, z - 1.53 + book * .21], binding).castShadow = false;
          }
        }
      }
    }
    // Linen drapes frame the front glazing without closing the view of Jeddah.
    const curtain = new T.MeshStandardMaterial({ color: 0xd9d2c2, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false }); materials.add(curtain);
    for (const x of [-5.75, 5.75]) box([.65, 4.8, .025], [x, 2.4, -.35], curtain).castShadow = false;
    for (const z of [-19, -3.3]) {
      cylinder(.16, 1.55, [9.6, .84, z], interior.walnut);
      for (let leaf = 0; leaf < 6; leaf++) {
        const frond = box([.65, .7, .16], [9.6 + Math.sin(leaf * 2.4) * .5, 1.6 + (leaf % 3) * .26, z + Math.cos(leaf * 2.4) * .4], mat(0x45634b, .9));
        frond.rotation.z = Math.sin(leaf * 2.4) * .5;
      }
    }
    cylinder(.028, 3.2, [-9.5, 1.6, -20.2], flagPole);
    const indoorFlag = new T.Mesh(new T.PlaneGeometry(1.35, .85), flagMaterial);
    indoorFlag.position.set(-8.8, 2.65, -20.2); scene.add(indoorFlag);
    const interiorLights: T.PointLight[] = [];
    for (const x of [-6, 6]) for (const z of [-6, -16]) {
      const lamp = new T.PointLight(0xffd5a4, 35, 17, 2); lamp.position.set(x, 6.4, z); scene.add(lamp); interiorLights.push(lamp);
      box([.8, .08, .8], [x, 7.85, z], new T.MeshStandardMaterial({ color: 0xffddb0, emissive: 0xffddb0, emissiveIntensity: 2 }));
    }
    const tableSpot = new T.SpotLight(0xffe2b0, 46, 16, .62, .8, 1);
    tableSpot.position.set(0, 5.7, -10.5); tableSpot.target.position.set(0, 1, -11);
    scene.add(tableSpot, tableSpot.target);
    const wallWash = new T.PointLight(0xb8975a, 8, 8);
    wallWash.position.set(0, 4.3, -22.5); scene.add(wallWash);
    for (const z of [-8, -14]) box([3.1, .035, .055], [0, 5.66, z], ceilingGlow).castShadow = false;
    const modelLoader = new GLTFLoader();
    modelLoader.load("/assets/office/ArmChair_01.glb", gltf => {
      if (disposed) { gltf.scene.traverse(object => { if (object instanceof T.Mesh) object.geometry.dispose(); }); return; }
      const bounds = new T.Box3().setFromObject(gltf.scene); const size = bounds.getSize(new T.Vector3());
      gltf.scene.scale.setScalar(1.2 / size.y);
      const scaled = new T.Box3().setFromObject(gltf.scene);
      gltf.scene.position.y = -scaled.min.y;
      for (let i = 0; i < 10; i++) {
        const wrapper = new T.Group(); const chair = gltf.scene.clone(true);
        wrapper.add(chair); wrapper.position.set((i % 5 - 2) * 1.85, 0, i < 5 ? -8.5 : -13.5);
        wrapper.rotation.y = i < 5 ? Math.PI : 0; scene.add(wrapper);
        chair.traverse(object => { if (object instanceof T.Mesh) { object.castShadow = true; object.receiveShadow = true; } });
      }
    });
    // Three real pickable folders with a hinged cover and paper stacks.
    const folders: T.Group[] = [], covers: T.Group[] = [], pickables: T.Object3D[] = [];
    for (let i = 0; i < 3; i++) {
      const folder = new T.Group(); folder.position.set((i - 1) * 2.1, 1.37, -10.8); scene.add(folder); folders.push(folder);
      const body = box([1.55, .08, 1.1], [0, 0, 0], leather, folder, .02); body.userData.file = i; pickables.push(body);
      box([1.43, .045, 1], [0, .06, 0], paper, folder);
      const cover = new T.Group(); cover.position.set(-.775, .095, 0); folder.add(cover); covers.push(cover);
      const lid = box([1.55, .04, 1.1], [.775, 0, 0], leather, cover, .012); lid.userData.file = i; pickables.push(lid);
      box([.35, .01, .04], [.775, .03, .25], brass, cover);
      for (let line = 0; line < 5; line++) box([.8 - line * .06, .002, .012], [.12, .086, -.3 + line * .14], brass, folder);
    }
    const models = [new T.Group(), new T.Group(), new T.Group()];
    models.forEach((group, i) => { group.position.set((i - 1) * 2.1, 1.6, -10.8); scene.add(group); });
    box([1.4, .06, 1.1], [0, .02, 0], interior.stone, models[0]);
    box([.78, 1.05, .58], [0, .57, 0], wingWindow, models[0]);
    for (let floor = 0; floor < 5; floor++) {
      const y = .15 + floor * .2;
      box([.85, .035, .65], [0, y, 0], interior.stone, models[0]);
      for (const x of [-.23, .23]) box([.055, .16, .02], [x, y + .1, .31], interior.stone, models[0]);
    }
    const contract = box([1.1, .025, .8], [0, .3, 0], paper, models[1]); contract.rotation.x = .25;
    const contractLines: T.Mesh[] = [];
    for (let i = 0; i < 4; i++) contractLines.push(box([.65, .006, .014], [0, .33, -.24 + i * .12], interior.gold, models[1]));
    box([.2, .01, .2], [.31, .345, .22], interior.gold, models[1]);
    cylinder(.035, .9, [0, .45, 0], brass, models[2]);
    const balance = new T.Group(); balance.position.y = .88; models[2].add(balance);
    box([1.25, .04, .04], [0, 0, 0], brass, balance);
    for (const x of [-.54, .54]) {
      cylinder(.008, .4, [x, -.2, 0], brass, balance);
      cylinder(.22, .035, [x, -.4, 0], brass, balance);
    }
    // Continuous spline position AND gaze: façade crossing never replaces the scene.
    const path = new T.CatmullRomCurve3([
      new T.Vector3(-52, 17, 85), new T.Vector3(-33, 11, 61), new T.Vector3(-8, 6, 26),
      new T.Vector3(0, 3, 9), new T.Vector3(0, 2.8, -2), new T.Vector3(0, 3.3, -6),
      new T.Vector3(2.5, 3.1, -7), new T.Vector3(6, 3, -13), new T.Vector3(3, 2.8, -18),
      new T.Vector3(0, 3.2, -14),
    ], false, "catmullrom", .25);
    const gaze = new T.CatmullRomCurve3([
      new T.Vector3(-14, 7, 25), new T.Vector3(-6, 5, 0), new T.Vector3(0, 4, -3),
      new T.Vector3(0, 3, -9), new T.Vector3(0, 1.4, -11), new T.Vector3(0, 1.5, -11),
      new T.Vector3(0, 1.6, -11), new T.Vector3(0, 2, -8), new T.Vector3(-8, 8, 30),
      new T.Vector3(-18, 13, 33),
    ], false, "catmullrom", .25);
    const raycaster = new T.Raycaster(), mouse = new T.Vector2();
    function hit(event: PointerEvent) {
      const bounds = element!.getBoundingClientRect(); mouse.set((event.clientX - bounds.left) / bounds.width * 2 - 1, -(event.clientY - bounds.top) / bounds.height * 2 + 1);
      raycaster.setFromCamera(mouse, camera);
      return raycaster.intersectObjects(pickables)[0]?.object.userData.file as number | undefined;
    }
    let hoveredFile: number | undefined;
    const move = (event: PointerEvent) => { hoveredFile = hit(event); element!.style.cursor = hoveredFile === undefined ? "default" : "pointer"; };
    const leave = () => { hoveredFile = undefined; element!.style.cursor = "default"; };
    const click = (event: PointerEvent) => { const index = hit(event); if (index !== undefined) state.current.onSelect(index); };
    element.addEventListener("pointermove", move); element.addEventListener("pointerleave", leave); element.addEventListener("pointerdown", click);
    let current = state.current.progress, frame = 0, previousTime = 0, lastRenderTime = 0, currentQuality = !state.current.lite;
    let cityModelsScheduled = false;
    let vehicleModelsScheduled = false;
    let composer: EffectComposer | null = null;
    let aoPass: SSAOPass | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    function createPostProcessing() {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const ao = new SSAOPass(scene, camera, element!.clientWidth, element!.clientHeight, 6);
      ao.kernelRadius = 2.5; ao.minDistance = .001; ao.maxDistance = .14;
      aoPass = ao;
      composer.addPass(ao);
      bloomPass = new UnrealBloomPass(new T.Vector2(element!.clientWidth, element!.clientHeight), .12, .45, .92);
      bloomPass.enabled = false;
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());
      composer.setPixelRatio(Math.min(devicePixelRatio, 1.25));
      composer.setSize(element!.clientWidth, element!.clientHeight);
    }
    const resize = () => {
      renderer.setPixelRatio(state.current.lite ? 1 : Math.min(devicePixelRatio, 1.25));
      renderer.setSize(element.clientWidth, element.clientHeight);
      camera.aspect = element.clientWidth / element.clientHeight; camera.updateProjectionMatrix();
      composer?.setSize(element.clientWidth, element.clientHeight);
    };
    const observer = new ResizeObserver(resize); observer.observe(element); resize();
    let visible = true; const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }); intersection.observe(element);
    function render(time: number) {
      frame = requestAnimationFrame(render);
      if (!visible || document.hidden) return;
      if (time - lastRenderTime < 1000 / 30) return;
      lastRenderTime = time;
      const delta = Math.min((time - previousTime) / 1000 || .016, .1); previousTime = time;
      const input = state.current;
       if (!input.lite) {
         if (!cityModelsScheduled) {
           cityModelsScheduled = true;
           scheduleIdle(startCityModels, 2200);
         }
         if (input.progress > .08 && !vehicleModelsScheduled) {
           vehicleModelsScheduled = true;
           scheduleIdle(startVehicleModels, 4500);
         }
       }
       for (const pair of cityModelPairs) {
         pair.detailed.visible = !input.lite;
         pair.fallback.visible = input.lite;
       }
      if (towerModel) towerModel.visible = !input.lite;
      if (parkingFallback) parkingFallback.visible = !vehicleModelsReady || input.lite;
      traffic.forEach(vehicle => { vehicle.car.visible = !vehicleModelsReady || input.lite; });
      vehicleBatches.forEach(batch => batch.meshes.forEach(mesh => { mesh.visible = !input.lite; }));
      if (currentQuality !== input.lite) { currentQuality = input.lite; renderer.shadowMap.enabled = !input.lite; resize(); }
      current = T.MathUtils.damp(current, input.progress, 5, delta);
      camera.position.copy(path.getPoint(current)); camera.lookAt(gaze.getPoint(current));
      const open = T.MathUtils.smoothstep(current, .27, .38);
      doorLeft.position.x = -1 - open * 2; doorRight.position.x = 1 + open * 2;
      const night = T.MathUtils.smoothstep(current, .83, 1);
      sun.intensity = 4.2 - night * 3.6;
      sky.material.uniforms.sunPosition.value.y = 33 - night * 31;
      scene.backgroundIntensity = .85 - night * .62;
      ringMaterials.forEach((ring, index) => {
        const glow = night * [.22, .11, .035][index];
        for (const material of [...ring.mapped, ...ring.blocks]) material.emissiveIntensity = glow;
      });
      featureLight.intensity = 150 + night * 110;
      uplights.forEach(light => { light.intensity = 10 + night * 28; });
      interiorLights.forEach(light => { light.intensity = 35 + night * 20; });
      const inspect = T.MathUtils.smoothstep(current, .48, .55) * (1 - T.MathUtils.smoothstep(current, .73, .79));
      covers.forEach((cover, i) => { cover.rotation.z = T.MathUtils.damp(cover.rotation.z, i === input.selectedFile ? inspect * 1.8 : 0, 5, delta); });
      folders.forEach((folder, i) => { folder.position.y = T.MathUtils.damp(folder.position.y, 1.37 + (hoveredFile === i ? .13 : 0), 8, delta); });
      models.forEach((model, i) => { const size = i === input.selectedFile ? inspect : 0; model.scale.lerp(new T.Vector3(size, size, size), .09); });
      balance.rotation.z = .32 * (1 - inspect) + Math.sin(time * .003) * .04 * inspect;
      contractLines.forEach((line, i) => { line.material = Math.floor(time / 650) % contractLines.length === i && inspect > .2 ? interior.gold : brass; });
      for (const vehicle of traffic) {
        const angle = vehicle.angle + time * .001 * vehicle.speed;
        vehicle.car.position.set(flagCenter.x + Math.cos(angle) * 13.8, -.08, flagCenter.z + Math.sin(angle) * 13.8);
        vehicle.car.rotation.y = -angle;
      }
      if (vehicleModelsReady && !input.lite) for (const batch of vehicleBatches) {
        for (const { trafficIndex, instanceIndex } of batch.moving) {
          const vehicle = traffic[trafficIndex];
          carTransform.position.copy(vehicle.car.position); carTransform.position.y = -.18;
          carTransform.rotation.set(0, vehicle.car.rotation.y, 0);
          carTransform.updateMatrix();
          for (const mesh of batch.meshes) mesh.setMatrixAt(instanceIndex, carTransform.matrix);
        }
        for (const mesh of batch.meshes) mesh.instanceMatrix.needsUpdate = true;
      }
      const points = flag.geometry.attributes.position;
      for (let i = 0; i < points.count; i++) {
        const x = points.getX(i), y = points.getY(i), reach = x + 3.5;
        points.setZ(i, reach * (Math.sin(x * 1.45 - time * .0018) * .13 + Math.sin(y * 2.1 - time * .00115) * .035));
      }
      points.needsUpdate = true; flag.geometry.computeVertexNormals();
      if (!input.lite && element!.clientWidth >= 1024 && renderer.capabilities.isWebGL2) {
        if (!composer) createPostProcessing();
        if (aoPass) aoPass.enabled = current > .3 && current < .85;
        if (bloomPass) bloomPass.enabled = night > .55;
        if (bloomPass) bloomPass.strength = .07 + night * .17;
        composer!.render();
      } else renderer.render(scene, camera);
    }
    frame = requestAnimationFrame(render);
    return () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect();
      element.removeEventListener("pointermove", move); element.removeEventListener("pointerleave", leave); element.removeEventListener("pointerdown", click);
      const geometries = new Set<T.BufferGeometry>();
      scene.traverse(object => { if (object instanceof T.Mesh || object instanceof T.LineSegments) { geometries.add(object.geometry); for (const material of Array.isArray(object.material) ? object.material : [object.material]) { materials.add(material); for (const value of Object.values(material)) if (value instanceof T.Texture) textures.add(value); } } });
      geometries.forEach(geometry => geometry.dispose()); textures.forEach(texture => texture.dispose()); materials.forEach(material => material.dispose());
      composer?.dispose(); renderer.dispose(); element.removeChild(renderer.domElement);
    };
  }, []);
  return <div ref={host} className="absolute inset-0 bg-[#253741]" aria-hidden="true" />;
}
