"use client";

import { forwardRef, useImperativeHandle, useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./long-exp.module.css";

export type PhysicalStampPose = {
  lift: number;
  tiltX: number;
  tiltZ: number;
  turnY: number;
  press: number;
};

export type PhysicalStamp3DHandle = {
  root: HTMLDivElement | null;
  setPose: (pose: Partial<PhysicalStampPose>) => void;
};

const DEFAULT_POSE: PhysicalStampPose = {
  lift: 1.7,
  tiltX: -0.12,
  tiltZ: -0.18,
  turnY: -0.34,
  press: 0,
};

function createWoodTexture(renderer: THREE.WebGLRenderer) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const base = context.createLinearGradient(0, 0, canvas.width, 0);
  base.addColorStop(0, "#38150d");
  base.addColorStop(.32, "#8d3921");
  base.addColorStop(.57, "#b85b32");
  base.addColorStop(.82, "#642315");
  base.addColorStop(1, "#2a0d08");
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 74; index += 1) {
    const phase = index * 1.618;
    const x = (index / 73) * canvas.width;
    const sway = Math.sin(phase) * 9;
    context.beginPath();
    context.moveTo(x, -12);
    context.bezierCurveTo(x + sway, 132, x - sway * .65, 346, x + Math.cos(phase) * 6, 524);
    context.strokeStyle = index % 4 === 0 ? "rgba(29,7,4,.28)" : "rgba(255,178,112,.08)";
    context.lineWidth = index % 5 === 0 ? 2.2 : .65;
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.25, 1.7);
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  texture.needsUpdate = true;
  return texture;
}

export const PhysicalStamp3D = forwardRef<PhysicalStamp3DHandle>(function PhysicalStamp3D(_, forwardedRef) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const poseRef = useRef<PhysicalStampPose>({ ...DEFAULT_POSE });
  const applyPoseRef = useRef<(pose: PhysicalStampPose) => void>(() => undefined);

  useImperativeHandle(forwardedRef, () => ({
    get root() {
      return rootRef.current;
    },
    setPose(nextPose) {
      poseRef.current = { ...poseRef.current, ...nextPose };
      applyPoseRef.current(poseRef.current);
    },
  }), []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      root.dataset.webgl = "unavailable";
      return;
    }

    root.dataset.webgl = "ready";
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 40);
    camera.position.set(6.7, 4.7, 9.4);
    camera.lookAt(0, 2.35, 0);

    const woodTexture = createWoodTexture(renderer);
    const woodMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x8d341e,
      map: woodTexture,
      roughness: .34,
      metalness: 0,
      clearcoat: .58,
      clearcoatRoughness: .24,
    });
    const brassMaterial = new THREE.MeshStandardMaterial({
      color: 0xc7953e,
      roughness: .27,
      metalness: .88,
    });
    const brassDarkMaterial = new THREE.MeshStandardMaterial({
      color: 0x7b481c,
      roughness: .36,
      metalness: .8,
    });
    const rubberMaterial = new THREE.MeshStandardMaterial({
      color: 0x52120f,
      roughness: .86,
      metalness: .02,
    });

    const stamp = new THREE.Group();
    scene.add(stamp);

    const rubber = new THREE.Mesh(new THREE.CylinderGeometry(1.17, 1.2, .18, 64), rubberMaterial);
    rubber.position.y = .11;
    rubber.castShadow = true;
    stamp.add(rubber);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.31, .42, 64), brassMaterial);
    base.position.y = .39;
    base.castShadow = true;
    stamp.add(base);

    const lowerBand = new THREE.Mesh(new THREE.TorusGeometry(1.29, .085, 14, 64), brassDarkMaterial);
    lowerBand.position.y = .22;
    lowerBand.rotation.x = Math.PI / 2;
    lowerBand.castShadow = true;
    stamp.add(lowerBand);

    const upperBand = new THREE.Mesh(new THREE.TorusGeometry(1.2, .075, 14, 64), brassMaterial);
    upperBand.position.y = .61;
    upperBand.rotation.x = Math.PI / 2;
    upperBand.castShadow = true;
    stamp.add(upperBand);

    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(.55, .84, .66, 48), brassMaterial);
    shoulder.position.y = .91;
    shoulder.castShadow = true;
    stamp.add(shoulder);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(.53, .075, 12, 48), brassDarkMaterial);
    collar.position.y = 1.22;
    collar.rotation.x = Math.PI / 2;
    collar.castShadow = true;
    stamp.add(collar);

    const handleProfile = [
      new THREE.Vector2(0, 1.19),
      new THREE.Vector2(.48, 1.19),
      new THREE.Vector2(.56, 1.39),
      new THREE.Vector2(.46, 1.72),
      new THREE.Vector2(.61, 1.98),
      new THREE.Vector2(.88, 2.2),
      new THREE.Vector2(1.03, 2.66),
      new THREE.Vector2(1.1, 3.35),
      new THREE.Vector2(1.01, 4.07),
      new THREE.Vector2(.76, 4.57),
      new THREE.Vector2(.42, 4.88),
      new THREE.Vector2(.12, 5.02),
      new THREE.Vector2(0, 5.03),
    ];
    const handle = new THREE.Mesh(new THREE.LatheGeometry(handleProfile, 64), woodMaterial);
    handle.castShadow = true;
    stamp.add(handle);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(.42, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), woodMaterial);
    cap.position.y = 4.99;
    cap.scale.set(1, .42, 1);
    cap.castShadow = true;
    stamp.add(cap);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 6),
      new THREE.ShadowMaterial({ color: 0x160804, opacity: .46, transparent: true }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -.01;
    ground.receiveShadow = true;
    scene.add(ground);

    scene.add(new THREE.HemisphereLight(0xffe4be, 0x24100b, 1.6));
    const key = new THREE.DirectionalLight(0xffe0a8, 5.1);
    key.position.set(-4.2, 7.5, 6.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 7;
    key.shadow.camera.bottom = -2;
    key.shadow.camera.near = .5;
    key.shadow.camera.far = 18;
    key.shadow.bias = -.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd6b9ff, 1.3);
    rim.position.set(5, 3, -4);
    scene.add(rim);

    const render = () => renderer.render(scene, camera);
    const resize = () => {
      const width = Math.max(1, root.clientWidth);
      const height = Math.max(1, root.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    };

    applyPoseRef.current = (pose) => {
      stamp.position.y = pose.lift;
      stamp.rotation.set(pose.tiltX, pose.turnY, pose.tiltZ);
      stamp.scale.set(1 + pose.press * .008, 1 - pose.press * .016, 1 + pose.press * .008);
      rubber.scale.y = 1 - pose.press * .26;
      rubber.position.y = .11 - pose.press * .02;
      render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    resize();
    applyPoseRef.current(poseRef.current);

    return () => {
      resizeObserver.disconnect();
      applyPoseRef.current = () => undefined;
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      });
      woodTexture?.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.physicalStamp} data-physical-stamp="true" data-webgl="loading" aria-hidden="true">
      <canvas ref={canvasRef} className={styles.physicalStampCanvas} />
    </div>
  );
});
