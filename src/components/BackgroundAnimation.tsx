import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Object3D } from "three";
import * as THREE from "three";

interface ModelProps {
  sectionIndex: number;
}

const Model: React.FC<ModelProps> = ({ sectionIndex }) => {
  const ref = useRef<Object3D>(null);
  const gltf = useGLTF("/models/Star.glb", true);

  // Храним целевой угол (накапливаемый)
  const targetRotation = useRef(0);
  const lastSection = useRef(sectionIndex);

  // Центрируем модель один раз после загрузки
  useEffect(() => {
    if (!ref.current) return;

    const box = new THREE.Box3().setFromObject(ref.current);
    const center = box.getCenter(new THREE.Vector3());
    ref.current.position.sub(center); // смещаем pivot в центр
  }, [gltf]);

  // Если изменился sectionIndex → увеличиваем угол на 180°
  useEffect(() => {
    if (lastSection.current !== sectionIndex) {
      targetRotation.current += Math.PI; // добавляем 180°
      lastSection.current = sectionIndex;
    }
  }, [sectionIndex]);

  const getTargetX = () => {
    switch (sectionIndex) {
      case 0:
        return 2; // справа
      case 1:
        return -2; // слева
      case 2:
      default:
        return 0; // центр
    }
  };

  useFrame(() => {
    if (!ref.current) return;

    const targetX = getTargetX();
    const currentX = ref.current.position.x;

    // Плавное смещение
    ref.current.position.x = THREE.MathUtils.lerp(currentX, targetX, 0.1);

    // Плавное вращение к целевому углу (0 → 180 → 360 → 540 и т.д.)
    ref.current.rotation.y = THREE.MathUtils.lerp(
      ref.current.rotation.y,
      targetRotation.current,
      0.1
    );
  });

  return <primitive ref={ref} object={gltf.scene} scale={1.5} />;
};

const BackgroundAnimation: React.FC = () => {
  const [sectionIndex, setSectionIndex] = useState(0);

  useEffect(() => {
    const sectionsEls = document.querySelectorAll<HTMLElement>("[data-section]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-section"));
            setSectionIndex(index);
          }
        });
      },
      { threshold: 0.6 }
    );

    sectionsEls.forEach((el) => observer.observe(el));

    return () => {
      sectionsEls.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <Canvas
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
      camera={{ position: [0, 0, 5], fov: 50 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Model sectionIndex={sectionIndex} />
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
    </Canvas>
  );
};

export default BackgroundAnimation;
