"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function makeChain(
  material: THREE.Material,
  start: THREE.Vector3,
  end: THREE.Vector3,
) {
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = direction.length();
  const geometry = new THREE.CylinderGeometry(0.012, 0.012, length, 8);
  const chain = new THREE.Mesh(geometry, material);
  chain.position.copy(start).add(end).multiplyScalar(0.5);
  chain.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize(),
  );
  return chain;
}

export default function JusticeScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.35, 8.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.y = -0.1;
    scene.add(group);

    const gold = new THREE.MeshStandardMaterial({
      color: 0xc5a880,
      metalness: 0.86,
      roughness: 0.25,
      transparent: true,
    });
    const darkGold = new THREE.MeshStandardMaterial({
      color: 0x725b3f,
      metalness: 0.78,
      roughness: 0.34,
      transparent: true,
    });
    const shadow = new THREE.MeshStandardMaterial({
      color: 0x151b27,
      metalness: 0.58,
      roughness: 0.34,
      transparent: true,
    });

    const pedestalBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.2, 0.25, 64),
      shadow,
    );
    pedestalBottom.position.y = -1.75;
    group.add(pedestalBottom);

    const pedestalTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 1, 0.22, 64),
      gold,
    );
    pedestalTop.position.y = -1.52;
    group.add(pedestalTop);

    const column = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.2, 2.75, 32),
      gold,
    );
    column.position.y = -0.1;
    group.add(column);

    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 32, 24),
      gold,
    );
    crown.position.y = 1.42;
    group.add(crown);

    const beamPivot = new THREE.Group();
    beamPivot.position.y = 1.22;
    group.add(beamPivot);

    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.11, 0.16), gold);
    beamPivot.add(beam);

    const pans: THREE.Group[] = [];
    [-1.43, 1.43].forEach((x) => {
      const panGroup = new THREE.Group();
      panGroup.position.x = x;
      beamPivot.add(panGroup);
      pans.push(panGroup);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.61, 0.026, 12, 64),
        gold,
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = -1.07;
      panGroup.add(rim);

      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.47, 0.07, 64),
        darkGold,
      );
      plate.position.y = -1.09;
      panGroup.add(plate);

      const top = new THREE.Vector3(0, 0, 0);
      [
        new THREE.Vector3(-0.47, -1.02, 0),
        new THREE.Vector3(0.24, -1.02, 0.4),
        new THREE.Vector3(0.24, -1.02, -0.4),
      ].forEach((end) => panGroup.add(makeChain(gold, top, end)));
    });

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(2.48, 0.012, 8, 160),
      new THREE.MeshBasicMaterial({
        color: 0xc5a880,
        transparent: true,
        opacity: 0.32,
      }),
    );
    halo.rotation.x = Math.PI / 2.35;
    halo.rotation.z = 0.42;
    group.add(halo);

    // Stage two: a dimensional case file, evidence cards, and an analysis lens.
    const analysisGroup = new THREE.Group();
    analysisGroup.position.set(1.45, -0.05, 0);
    scene.add(analysisGroup);

    const analysisGold = new THREE.MeshStandardMaterial({
      color: 0xdfc299,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 0,
    });
    const analysisPaper = new THREE.MeshStandardMaterial({
      color: 0x202b3e,
      metalness: 0.22,
      roughness: 0.55,
      transparent: true,
      opacity: 0,
    });
    const analysisInk = new THREE.MeshBasicMaterial({
      color: 0xc5a880,
      transparent: true,
      opacity: 0,
    });

    [-0.24, 0, 0.24].forEach((offset, index) => {
      const page = new THREE.Mesh(
        new THREE.BoxGeometry(2.12, 2.75, 0.055),
        index === 1 ? analysisGold : analysisPaper,
      );
      page.position.set(offset * 1.65, offset * 0.55, -index * 0.18);
      page.rotation.set(-0.05 + index * 0.035, -0.28 + index * 0.16, offset * 0.24);
      analysisGroup.add(page);

      [0.52, 0.19, -0.14, -0.47].forEach((y, lineIndex) => {
        const line = new THREE.Mesh(
          new THREE.BoxGeometry(lineIndex === 0 ? 1.18 : 1.42, 0.025, 0.018),
          analysisInk,
        );
        line.position.set(offset * 1.65, y + offset * 0.55, 0.04 - index * 0.18);
        line.rotation.copy(page.rotation);
        analysisGroup.add(line);
      });
    });

    const lens = new THREE.Group();
    lens.position.set(0.86, 0.48, 0.48);
    lens.rotation.z = -0.16;
    analysisGroup.add(lens);

    const lensRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.065, 16, 80),
      analysisGold,
    );
    lens.add(lensRing);
    const lensGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.61, 64),
      new THREE.MeshBasicMaterial({
        color: 0x9eb0ca,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    lensGlass.position.z = -0.012;
    lens.add(lensGlass);
    const lensHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.095, 1.25, 20),
      analysisGold,
    );
    lensHandle.position.set(0.52, -0.67, 0);
    lensHandle.rotation.z = -0.68;
    lens.add(lensHandle);

    const nodePositions = [
      new THREE.Vector3(-1.62, 1.4, -0.2),
      new THREE.Vector3(1.72, 1.26, -0.25),
      new THREE.Vector3(-1.52, -1.36, -0.1),
      new THREE.Vector3(1.58, -1.45, -0.18),
    ];
    nodePositions.forEach((position) => {
      const node = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.12, 0),
        analysisGold,
      );
      node.position.copy(position);
      analysisGroup.add(node);

      const connection = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, -0.3),
        position,
      ]);
      analysisGroup.add(
        new THREE.Line(
          connection,
          new THREE.LineBasicMaterial({
            color: 0xc5a880,
            transparent: true,
            opacity: 0,
          }),
        ),
      );
    });

    // Stage three: a sculptural gavel replaces the analytical evidence system.
    const gavelGroup = new THREE.Group();
    gavelGroup.position.set(0.25, 0.05, 0);
    gavelGroup.rotation.set(-0.08, -0.32, -0.12);
    scene.add(gavelGroup);

    const gavelGold = new THREE.MeshStandardMaterial({
      color: 0xc5a880,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0,
    });
    const gavelDark = new THREE.MeshStandardMaterial({
      color: 0x20160f,
      metalness: 0.62,
      roughness: 0.3,
      transparent: true,
      opacity: 0,
    });

    const gavelHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.52, 1.72, 48),
      gavelGold,
    );
    gavelHead.position.set(0.22, 0.66, 0);
    gavelHead.rotation.z = Math.PI / 2;
    gavelGroup.add(gavelHead);

    [-0.66, 1.1].forEach((x) => {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.61, 0.61, 0.17, 48),
        gavelDark,
      );
      cap.position.set(x, 0.66, 0);
      cap.rotation.z = Math.PI / 2;
      gavelGroup.add(cap);
    });

    const gavelHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.17, 2.75, 32),
      gavelGold,
    );
    gavelHandle.position.set(-0.63, -0.46, 0);
    gavelHandle.rotation.z = -0.62;
    gavelGroup.add(gavelHandle);

    const strikeBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.12, 1.35, 0.24, 64),
      gavelDark,
    );
    strikeBase.position.set(-0.95, -1.57, 0);
    gavelGroup.add(strikeBase);
    const strikeRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.02, 0.035, 12, 80),
      gavelGold,
    );
    strikeRim.position.set(-0.95, -1.43, 0);
    strikeRim.rotation.x = Math.PI / 2;
    gavelGroup.add(strikeRim);

    const analysisMaterials = [analysisGold, analysisPaper, analysisInk];
    analysisGroup.traverse((object) => {
      if (object instanceof THREE.Line && object.material instanceof THREE.Material) {
        analysisMaterials.push(object.material as THREE.MeshBasicMaterial);
      }
    });
    const lensGlassMaterial = lensGlass.material as THREE.MeshBasicMaterial;
    analysisMaterials.push(lensGlassMaterial);
    const scaleMaterials = [
      gold,
      darkGold,
      shadow,
      halo.material as THREE.MeshBasicMaterial,
    ];
    const gavelMaterials = [gavelGold, gavelDark];

    const particleCount = 130;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const radius = 2.7 + ((index * 47) % 100) / 32;
      const angle = index * 2.39996;
      particlePositions[index * 3] = Math.cos(angle) * radius;
      particlePositions[index * 3 + 1] = ((index * 31) % 100) / 18 - 2.8;
      particlePositions[index * 3 + 2] = Math.sin(angle) * radius - 1;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3),
    );
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xdfc299,
        size: 0.022,
        transparent: true,
        opacity: 0.42,
        sizeAttenuation: true,
      }),
    );
    scene.add(particles);

    const keyLight = new THREE.DirectionalLight(0xffe0b6, 4.4);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x8ca6d5, 2.1);
    rimLight.position.set(-4, 1, -2);
    scene.add(rimLight);
    scene.add(new THREE.AmbientLight(0x3e475c, 1.35));

    let targetProgress = 0;
    let progress = 0;
    let frame = 0;
    const clock = new THREE.Clock();

    const onProgress = (event: Event) => {
      targetProgress = (event as CustomEvent<number>).detail;
    };

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    window.addEventListener("justice-progress", onProgress);
    resize();

    const render = () => {
      const elapsed = clock.getElapsedTime();
      progress += (targetProgress - progress) * 0.065;

      const scaleAlpha = 1 - THREE.MathUtils.smoothstep(progress, 0.21, 0.38);
      const analysisIn = THREE.MathUtils.smoothstep(progress, 0.25, 0.42);
      const analysisOut = 1 - THREE.MathUtils.smoothstep(progress, 0.58, 0.73);
      const analysisAlpha = analysisIn * analysisOut;
      const gavelAlpha = THREE.MathUtils.smoothstep(progress, 0.62, 0.82);

      scaleMaterials.forEach((material) => {
        material.opacity = scaleAlpha * (material === halo.material ? 0.32 : 1);
      });
      analysisMaterials.forEach((material) => {
        material.opacity =
          material === lensGlassMaterial ? analysisAlpha * 0.12 : analysisAlpha;
      });
      gavelMaterials.forEach((material) => {
        material.opacity = gavelAlpha;
      });

      group.rotation.y = -0.48 + progress * 1.3 + Math.sin(elapsed * 0.25) * 0.035;
      group.rotation.x = -0.06 + progress * 0.09;
      group.position.y = -0.1 + Math.sin(elapsed * 0.55) * 0.025;
      group.position.x = -1.55 - (1 - scaleAlpha) * 0.9;
      group.scale.setScalar(0.78 + scaleAlpha * 0.22);
      beamPivot.rotation.z = Math.sin(progress * Math.PI * 2.2) * 0.095;
      pans[0].rotation.z = -beamPivot.rotation.z;
      pans[1].rotation.z = -beamPivot.rotation.z;
      halo.rotation.z = 0.42 + progress * 1.55;

      analysisGroup.visible = analysisAlpha > 0.002;
      analysisGroup.scale.setScalar(0.58 + analysisAlpha * 0.42);
      analysisGroup.position.x = 1.45 + (1 - analysisIn) * 1.2;
      analysisGroup.rotation.y = -0.55 + analysisIn * 0.42;
      analysisGroup.rotation.z = Math.sin(elapsed * 0.34) * 0.018;
      lens.rotation.z = -0.16 + Math.sin(elapsed * 0.7) * 0.07;

      gavelGroup.visible = gavelAlpha > 0.002;
      gavelGroup.scale.setScalar(0.58 + gavelAlpha * 0.5);
      gavelGroup.position.y = 0.05 + (1 - gavelAlpha) * 1.4;
      gavelGroup.rotation.y = -0.32 + gavelAlpha * 0.56;
      gavelGroup.rotation.z = -0.12 - Math.sin(progress * Math.PI) * 0.08;
      particles.rotation.y = elapsed * 0.018 + progress * 0.16;

      camera.position.z = 8.5 - progress * 2.15;
      camera.position.x = Math.sin(progress * Math.PI) * 0.22;
      camera.lookAt(0, -0.1, 0);

      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("justice-progress", onProgress);
      observer.disconnect();
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Points ||
          object instanceof THREE.Line
        ) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-10 opacity-55 md:opacity-75"
      aria-hidden="true"
    />
  );
}
