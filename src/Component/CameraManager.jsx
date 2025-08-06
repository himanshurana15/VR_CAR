import { useFrame } from "@react-three/fiber";
import { useThree } from "@react-three/fiber";
import React, { useEffect } from "react";
import * as THREE from "three";

const CameraManager = ({ view, carPosition }) => {
  const { camera, controls } = useThree();

  const interiorPosition = new THREE.Vector3(
    carPosition[0] + 0.85,
    carPosition[1] + 0.92,
    carPosition[2] - 0.7
  );
  const interiorTarget = new THREE.Vector3(
    carPosition[0] + 2,
    carPosition[1] - 0.9,
    carPosition[2] + 11
  );

  const exteriorPosition = new THREE.Vector3(8, 3, 12);
  const exteriorTarget = new THREE.Vector3(...carPosition);

  useFrame((state, delta) => {
    const targetPos = view === "interior" ? interiorPosition : exteriorPosition;
    const targetLookAt = view === "interior" ? interiorTarget : exteriorTarget;
    const lerpSpeed = view === "interior" ? delta * 3.0 : delta * 2.0;
    camera.position.lerp(targetPos, lerpSpeed);
    if (view === "interior") {
      camera.lookAt(interiorTarget);
    } else if (controls) {
      controls.target.lerp(targetLookAt, lerpSpeed);
    }
    if (controls) controls.update();
  });
  useEffect(() => {
    if (controls) {
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      if (view === "interior") {
        controls.minDistance = 0.1;
        controls.maxDistance = 2;
        controls.minPolarAngle = Math.PI / 2.5;
        controls.maxPolarAngle = Math.PI / 1.8;
        controls.enableDamping = true;
        controls.enableSmoothing = true;
      } else {
        controls.minDistance = 5;
        controls.maxDistance = 20;
        controls.minPolarAngle = 0;
        controls.maxPolarAngle = Math.PI;
      }
    }
  }, [view, controls]);

  return null;
};

export default CameraManager;
