import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AKAssemblyBackground() {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    camera.position.set(0, 0, 10.8);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(3, 5, 6); scene.add(key);
    const violet = new THREE.PointLight(0x9a1cff, 2.2, 20); violet.position.set(-4, 1, -2); scene.add(violet);
    const lime = new THREE.PointLight(0xc6ff00, 1.4, 18); lime.position.set(4, -2, 4); scene.add(lime);
    const metal = new THREE.MeshStandardMaterial({ color: 0xd9ddd2, metalness: 0.78, roughness: 0.28, flatShading: true, transparent: true, opacity: 0.8 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x252923, metalness: 0.6, roughness: 0.32, transparent: true, opacity: 0.82 });
    const neon = new THREE.MeshBasicMaterial({ color: 0xc6ff00, transparent: true, opacity: 0.9 });
    const purple = new THREE.MeshBasicMaterial({ color: 0x9a1cff, transparent: true, opacity: 0.8 });
    const root = new THREE.Group(); root.position.y = -0.1; scene.add(root);
    const pieces: { mesh: THREE.Mesh; target: THREE.Vector3; start: THREE.Vector3; rotation: THREE.Euler; scale: number }[] = [];
    let seed = 19;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, scale = 1, rx = 0, ry = 0, rz = 0) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: 0x454b3d, transparent: true, opacity: 0.38 })));
      const target = new THREE.Vector3(x, y, z);
      const start = new THREE.Vector3((random() - 0.5) * 11, (random() - 0.5) * 9, (random() - 0.5) * 5);
      mesh.position.copy(start); mesh.scale.setScalar(0.01); root.add(mesh);
      pieces.push({ mesh, target, start, rotation: new THREE.Euler(rx, ry, rz), scale });
      return mesh;
    };
    const box = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number, scale = 1, rz = 0) =>
      add(new THREE.BoxGeometry(w, h, d), material, x, y, z, scale, 0, 0, rz);
    // Torso, arms and legs assemble into one compact agent silhouette.
    box(1.45, 1.35, 0.82, metal, 0, 0.45, 0);
    box(1.08, 0.42, 0.76, dark, 0, -0.48, 0);
    box(0.48, 0.48, 0.5, neon, 0, 0.48, 0.47, 0.65);
    [-1, 1].forEach(side => {
      box(0.48, 0.52, 0.52, metal, side * 0.98, 0.9, 0, 0.92, side * -0.12);
      box(0.38, 0.78, 0.4, dark, side * 1.08, 0.28, 0, 0.95, side * -0.08);
      box(0.34, 0.72, 0.36, metal, side * 1.12, -0.48, 0.03, 0.95);
      box(0.48, 0.24, 0.48, dark, side * 1.12, -0.98, 0.08);
      box(0.48, 0.78, 0.48, metal, side * 0.38, -1.15, 0, 0.95);
      box(0.42, 0.72, 0.42, dark, side * 0.38, -1.88, 0, 0.95);
      box(0.58, 0.2, 0.78, metal, side * 0.38, -2.34, 0.16);
      add(new THREE.CylinderGeometry(0.25, 0.25, 0.18, 10), metal, side * 0.96, 1.42, 0, 0.9, 0, 0, Math.PI / 2);
    });
    box(0.36, 0.35, 0.36, metal, 0, 1.35, 0);
    box(1.08, 0.92, 0.88, metal, 0, 2.02, 0);
    box(0.94, 0.26, 0.08, purple, 0, 2.06, 0.49);
    box(0.07, 0.27, 0.1, neon, 0, 2.06, 0.55);
    add(new THREE.CylinderGeometry(0.035, 0.035, 0.58, 7), metal, 0, 2.8, 0);
    add(new THREE.SphereGeometry(0.11, 10, 8), neon, 0, 3.18, 0);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.018, 8, 90), neon);
    halo.position.y = 2.02; halo.rotation.x = 1.3; halo.scale.setScalar(0.001); root.add(halo);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.009, 6, 100), purple);
    ring.rotation.set(1.2, 0.1, -0.25); root.add(ring);
    let progress = 0, targetProgress = 0, frame = 0, pointerX = 0;
    const readScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    };
    const onPointer = (event: PointerEvent) => { pointerX = (event.clientX / window.innerWidth - 0.5) * 0.18; };
    const resize = () => { const w = window.innerWidth, h = window.innerHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.position.z = w < 700 ? 12.4 : 10.8; camera.updateProjectionMatrix(); };
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    const observer = new ResizeObserver(resize); observer.observe(host); resize(); readScroll();
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime(); progress += (targetProgress - progress) * 0.045;
      const ease = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
      pieces.forEach((piece, index) => {
        const k = ease((progress - 0.02) / 0.72);
        piece.mesh.position.copy(piece.start).lerp(piece.target, k);
        piece.mesh.position.y += Math.sin(t * 0.65 + index) * 0.09 * (1 - k);
        piece.mesh.rotation.set(piece.rotation.x + (1-k) * t * 0.22, piece.rotation.y + (1-k) * t * 0.3, piece.rotation.z);
        piece.mesh.scale.setScalar(piece.scale * (0.25 + 0.75 * k));
      });
      const assembled = ease((progress - 0.68) / 0.18);
      halo.scale.setScalar(Math.max(0.001, assembled)); halo.rotation.z = t * 0.28;
      ring.rotation.z = -0.25 + t * 0.035;
      root.rotation.y += (pointerX + Math.sin(t * 0.22) * 0.035 - root.rotation.y) * 0.025;
      root.position.y = -0.1 + Math.sin(t * 0.7) * 0.045;
      renderer.render(scene, camera);
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) { targetProgress = 1; progress = 1; }
    animate();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      window.removeEventListener("scroll", readScroll); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onPointer);
      pieces.forEach(p => { p.mesh.geometry.dispose(); });
      renderer.dispose(); host.removeChild(renderer.domElement);
      [metal, dark, neon, purple].forEach(m => m.dispose());
    };
  }, []);
  return <div className="ai-assembly-background" ref={hostRef} aria-hidden="true" />;
}
