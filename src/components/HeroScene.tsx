'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.z = 5;

    // Dot grid background
    const dotsGeo = new THREE.BufferGeometry();
    const dotCount = 2000;
    const dotPositions = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      dotPositions[i * 3] = (Math.random() - 0.5) * 20;
      dotPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      dotPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2;
    }
    dotsGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotsMat = new THREE.PointsMaterial({ color: 0x00fff0, size: 0.025, transparent: true, opacity: 0.4 });
    const dots = new THREE.Points(dotsGeo, dotsMat);
    scene.add(dots);

    // Shapes
    const shapes: { mesh: THREE.Mesh; speed: THREE.Vector3; rotSpeed: THREE.Vector3; basePos: THREE.Vector3 }[] = [];
    const shapeConfigs = [
      { geo: new THREE.IcosahedronGeometry(0.6, 0), color: 0x00fff0, pos: [-2.5, 1, -1] },
      { geo: new THREE.TorusGeometry(0.5, 0.15, 16, 32), color: 0x9d00ff, pos: [2.5, -0.5, -0.5] },
      { geo: new THREE.OctahedronGeometry(0.55), color: 0x00ccff, pos: [0.5, 1.8, -2] },
      { geo: new THREE.IcosahedronGeometry(0.35, 0), color: 0x9d00ff, pos: [-1.5, -1.5, 0.5] },
      { geo: new THREE.TorusGeometry(0.3, 0.08, 12, 24), color: 0x00fff0, pos: [1.8, 1.2, 1] },
    ];

    shapeConfigs.forEach(({ geo, color, pos }) => {
      const mat = new THREE.MeshBasicMaterial({ color, wireframe: true });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      scene.add(mesh);
      shapes.push({
        mesh,
        speed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.001,
          (Math.random() - 0.5) * 0.001,
          0
        ),
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.008,
          (Math.random() - 0.5) * 0.004
        ),
        basePos: new THREE.Vector3(pos[0], pos[1], pos[2]),
      });
    });

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let raf: number;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      shapes.forEach((s, i) => {
        s.mesh.rotation.x += s.rotSpeed.x;
        s.mesh.rotation.y += s.rotSpeed.y;
        s.mesh.rotation.z += s.rotSpeed.z;

        s.mesh.position.x = s.basePos.x + Math.sin(t * 0.3 + i) * 0.15 + mouseRef.current.x * 0.2;
        s.mesh.position.y = s.basePos.y + Math.cos(t * 0.2 + i) * 0.12 + mouseRef.current.y * 0.15;
      });

      dots.rotation.y = t * 0.02 + mouseRef.current.x * 0.05;
      dots.rotation.x = mouseRef.current.y * 0.03;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" style={{ zIndex: 0 }} />;
}
