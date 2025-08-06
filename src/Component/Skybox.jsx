import { useCubeTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import React from "react";

const Skybox = () => {
  const { scene } = useThree();
  const cubeMap = useCubeTexture(
    ["px.png", "nx.png", "py.png", "ny.png", "pz.png", "nz.png"],
    { path: "/" }
  );

  scene.background = cubeMap;

  return null;
};

export default Skybox;
