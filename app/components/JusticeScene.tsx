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
    });
    const darkGold = new THREE.MeshStandardMaterial({
      color: 0x725b3f,
      metalness: 0.78,
      roughness: 0.34,
    });
    const shadow = new THREE.MeshStandardMaterial({
      color: 0x151b27,
      metalness: 0.58,
      roughness: 0.34,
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

      group.rotation.y = -0.48 + progress * 1.3 + Math.sin(elapsed * 0.25) * 0.035;
      group.rotation.x = -0.06 + progress * 0.09;
      group.position.y = -0.1 + Math.sin(elapsed * 0.55) * 0.025;
      beamPivot.rotation.z = Math.sin(progress * Math.PI * 2.2) * 0.095;
      pans[0].rotation.z = -beamPivot.rotation.z;
      pans[1].rotation.z = -beamPivot.rotation.z;
      halo.rotation.z = 0.42 + progress * 1.55;
      particles.rotation.y = elapsed * 0.018 + progress * 0.16;

      camera.position.z = 8.2 - progress * 2.5;
      camera.position.x = Math.sin(progress * Math.PI) * 0.38;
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
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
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
