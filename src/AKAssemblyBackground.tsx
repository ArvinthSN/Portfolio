import { useEffect, useRef } from "react";
import * as THREE from "three";

type Part = {
  mesh: THREE.Mesh;
  from: THREE.Vector3;
  to: THREE.Vector3;
  fromRotation: THREE.Quaternion;
  toRotation: THREE.Quaternion;
  axis: THREE.Vector3;
  start: number;
  end: number;
  scale: number;
};

export default function AKAssemblyBackground() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const violetColor = 0x9a1cff;
    const limeColor = 0xc6ff00;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    // Studio-light environment from the supplied AK assembly HTML.
    const environment = new THREE.Scene();
    environment.background = new THREE.Color(0x3a3d44);
    const strip = (w: number, h: number, x: number, y: number, z: number, color: number, intensity: number) => {
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      });
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
      panel.position.set(x, y, z);
      panel.lookAt(0, 0, 0);
      environment.add(panel);
    };
    strip(10, 3, 0, 6, 0, 0xffffff, 6);
    strip(3, 10, -7, 0, 2, 0xffffff, 5);
    strip(3, 10, 7, 0, -2, 0xffffff, 5);
    strip(8, 3, 0, -5, 3, 0xffffff, 2.5);
    strip(6, 6, 0, 2, 8, 0xffffff, 4);
    strip(4, 4, 0, 0, -8, 0xffffff, 3);
    strip(3, 6, 5, 3, 5, violetColor, 1.5);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(environment).texture;
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));
    const key = new THREE.DirectionalLight(0xffffff, 0.95);
    key.position.set(2, 4, 5);
    scene.add(key);
    const rimViolet = new THREE.PointLight(violetColor, 3, 18);
    rimViolet.position.set(-4, 1, -2);
    scene.add(rimViolet);
    const rimLime = new THREE.PointLight(limeColor, 1.4, 18);
    rimLime.position.set(4, -1, 3);
    scene.add(rimLime);

    const metal = new THREE.MeshStandardMaterial({
      color: 0xeef1f5, flatShading: true, metalness: 1, roughness: 0.16, envMapIntensity: 1.8,
    });
    const lime = new THREE.MeshBasicMaterial({ color: limeColor });
    const visorMaterial = new THREE.MeshBasicMaterial({ color: 0x2a0059 });
    const root = new THREE.Group();
    root.position.y = -0.22;
    scene.add(root);

    const parts: Part[] = [];
    let seed = 7;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const addPart = (
      geometry: THREE.BufferGeometry,
      material: THREE.Material,
      x: number, y: number, z: number,
      start: number, end: number,
      rotation = new THREE.Euler(),
    ) => {
      const mesh = new THREE.Mesh(geometry, material);
      if (material === metal) {
        const edges = new THREE.EdgesGeometry(geometry);
        const lines = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x30343b }));
        mesh.add(lines);
      }
      const from = new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5)
        .normalize().multiplyScalar(5 + random() * 4);
      const axis = new THREE.Vector3(random(), random(), random()).normalize();
      const fromRotation = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(random() * 6, random() * 6, random() * 6),
      );
      const toRotation = new THREE.Quaternion().setFromEuler(rotation);
      mesh.position.copy(from);
      root.add(mesh);
      parts.push({ mesh, from, to: new THREE.Vector3(x, y, z), fromRotation, toRotation, axis, start, end, scale: 1 });
      return mesh;
    };
    const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

    addPart(new THREE.OctahedronGeometry(0.34), lime, 0, 0.6, 0.05, 0, 0.14);
    addPart(box(1.5, 1.5, 0.9), metal, 0, 0.55, 0, 0.1, 0.32);
    addPart(box(1.1, 0.5, 0.8), metal, 0, -0.45, 0, 0.14, 0.34);
    for (let i = 0; i < 3; i++) addPart(box(0.9, 0.06, 0.06), lime, 0, 0.95 - i * 0.18, 0.47, 0.26, 0.38);
    [-1, 1].forEach((side) => {
      addPart(box(0.55, 0.5, 0.55), metal, side * 1.05, 1.05, 0, 0.3, 0.46);
      addPart(box(0.4, 0.9, 0.4), metal, side * 1.15, 0.45, 0, 0.34, 0.5);
      addPart(box(0.36, 0.85, 0.36), metal, side * 1.2, -0.45, 0.05, 0.38, 0.54);
      addPart(box(0.42, 0.3, 0.42), metal, side * 1.2, -1.05, 0.05, 0.42, 0.58);
      addPart(box(0.5, 0.95, 0.5), metal, side * 0.35, -1.2, 0, 0.4, 0.58);
      addPart(box(0.44, 0.9, 0.44), metal, side * 0.35, -2.1, 0, 0.44, 0.62);
      addPart(box(0.55, 0.2, 0.8), metal, side * 0.35, -2.65, 0.15, 0.48, 0.66);
      addPart(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 10), metal, side * 0.62, 2.05, 0, 0.6, 0.76, new THREE.Euler(0, 0, Math.PI / 2));
      addPart(box(0.12, 0.6, 0.5), metal, side * 0.4, 1, -0.6, 0.52, 0.7, new THREE.Euler(-0.4, 0, -side * 0.2));
    });
    addPart(new THREE.CylinderGeometry(0.22, 0.28, 0.35, 8), metal, 0, 1.5, 0, 0.5, 0.66);
    addPart(box(1.1, 1, 1), metal, 0, 2.05, 0, 0.58, 0.8);
    const visor = addPart(box(0.95, 0.28, 0.08), visorMaterial, 0, 2.1, 0.52, 0.72, 0.86);
    const scan = new THREE.Mesh(box(0.06, 0.3, 0.1), lime);
    scan.position.z = 0.02;
    visor.add(scan);
    addPart(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 6), metal, 0, 2.85, 0, 0.78, 0.9);
    const antennaTip = addPart(new THREE.SphereGeometry(0.1, 10, 8), lime, 0, 3.2, 0, 0.82, 0.92);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.022, 8, 100), lime);
    halo.position.y = 2.05;
    halo.rotation.x = 1.35;
    halo.scale.setScalar(0.001);
    root.add(halo);

    let targetProgress = 0;
    let progress = 0;
    let pointerX = 0;
    let online = false;
    let frame = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const smooth = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); };
    const back = (v: number) => { const c = 1.4; return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2); };
    const readScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = max > 0 ? clamp(window.scrollY / max) : 0;
    };
    const onPointer = (event: PointerEvent) => { pointerX = event.clientX / window.innerWidth * 2 - 1; };
    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = Math.max(9.8, 4.4 / (0.6887 * camera.aspect));
      camera.updateProjectionMatrix();
    };
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    readScroll();

    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      progress += (targetProgress - progress) * 0.08;
      parts.forEach((part) => {
        const k = clamp((progress - part.start) / (part.end - part.start));
        part.mesh.position.copy(part.from).lerp(part.to, back(k));
        part.mesh.position.y += Math.sin(time * 0.8 + part.axis.x * 6) * 0.25 * (1 - k);
        part.mesh.quaternion.copy(part.fromRotation).slerp(part.toRotation, smooth(k));
        const spin = new THREE.Quaternion().setFromAxisAngle(part.axis, time * 0.7 * (1 - k));
        part.mesh.quaternion.multiply(spin);
        part.mesh.scale.setScalar(0.5 + 0.5 * k);
      });
      const assembled = smooth((progress - 0.9) / 0.08);
      halo.scale.setScalar(Math.max(0.001, assembled));
      halo.rotation.z = time * 0.9;
      root.rotation.y = (1 - smooth(progress)) * Math.PI * 2.4 + pointerX * 0.25;
      key.position.set(Math.sin(time * 0.9) * 5 + progress * 3, 3 + Math.sin(time * 0.5) * 2, 5);
      rimLime.position.set(Math.cos(time * 0.7) * 5, -1, 3 + Math.sin(time) * 2);
      visorMaterial.color.setHex(0x2a0059).lerp(new THREE.Color(violetColor), smooth((progress - 0.84) / 0.1));
      scan.position.x = Math.sin(time * 2.4) * 0.38;
      antennaTip.mesh.scale.setScalar((0.5 + 0.5 * clamp((progress - 0.82) / 0.1)) * (1 + Math.sin(time * 6) * 0.2 * assembled));
      const nowOnline = progress > 0.93;
      if (nowOnline !== online) {
        online = nowOnline;
        host.dataset.online = online ? "true" : "false";
      }
      renderer.render(scene, camera);
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) { targetProgress = 1; progress = 1; }
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      parts.forEach(({ mesh }) => {
        mesh.geometry.dispose();
        mesh.children.forEach((child) => {
          if (child instanceof THREE.LineSegments) {
            child.geometry.dispose();
            (child.material as THREE.Material).dispose();
          }
        });
      });
      halo.geometry.dispose();
      pmrem.dispose();
      environment.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          (object.material as THREE.Material).dispose();
        }
      });
      [metal, lime, visorMaterial].forEach((material) => material.dispose());
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="ai-assembly-background" ref={hostRef} aria-hidden="true">
      <div className="ai-assembly-wordmark">AK</div>
      <div className="ai-assembly-status"><span>AK / AGENT ASSEMBLY</span><span>SCROLL TO BUILD</span></div>
    </div>
  );
}
