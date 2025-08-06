import React, { useMemo, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

const EXTERIOR_MATERIAL_NAMES = ['han0001', 'han0002'];
const HEADLIGHT_MATERIAL_NAMES = ['han0015', 'han0027'];
const INTERIOR_MATERIAL_NAMES = ['han0005','han0006' , 'han0007' ]; 

export function Untitled({ exteriorColor,interiorColor, doorsOpen, headlightsOn, ...props }) {
  
  const { nodes, materials } = useGLTF('/Untitled.glb')
  const exteriorMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(exteriorColor),
    metalness: 0.8,
    roughness: 0.2,
  }), [exteriorColor]);

  const interiorMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(interiorColor),
    metalness: 0.8,
    roughness: 0.2,
  }), [interiorColor]);

  // This material is for the glowing headlights when they are turned on.
  const headlightMaterial = useMemo(() => new THREE.MeshStandardMaterial({
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 5,
      toneMapped: false
  }), []);
  

  const getMaterial = (originalMaterial) => {
    if (EXTERIOR_MATERIAL_NAMES.includes(originalMaterial.name)) {
      return exteriorMaterial;
    }
    if (INTERIOR_MATERIAL_NAMES.includes(originalMaterial.name)) {
      return interiorMaterial;
    }
    if (HEADLIGHT_MATERIAL_NAMES.includes(originalMaterial.name)) {
      return headlightsOn ? headlightMaterial : originalMaterial;
    }
    // For all other parts, return the original material
    return originalMaterial;
  };  // --- Door Animation Logic ---

  const frontLeftHinge = useRef();
  const frontRightHinge = useRef();
  const rearLeftHinge = useRef();
  const rearRightHinge = useRef();

  useFrame((state, delta) => {
    // 70 degrees in radians
    const openRotation = THREE.MathUtils.degToRad(-40); 
    const closedRotation = 0;
    const animationSpeed = delta * 5;
    
    // Animate each hinge group
    if(frontLeftHinge.current) frontLeftHinge.current.rotation.y = THREE.MathUtils.lerp(frontLeftHinge.current.rotation.y, doorsOpen ? openRotation : closedRotation, animationSpeed);
    if(frontRightHinge.current) frontRightHinge.current.rotation.y = THREE.MathUtils.lerp(frontRightHinge.current.rotation.y, doorsOpen ? -openRotation : closedRotation, animationSpeed);
    if(rearLeftHinge.current) rearLeftHinge.current.rotation.y = THREE.MathUtils.lerp(rearLeftHinge.current.rotation.y, doorsOpen ? openRotation : closedRotation, animationSpeed);
    if(rearRightHinge.current) rearRightHinge.current.rotation.y = THREE.MathUtils.lerp(rearRightHinge.current.rotation.y, doorsOpen ? -openRotation : closedRotation, animationSpeed);
  });
  
  const hingeFL = new THREE.Vector3(1.30, 3.4, 0.65);  // Front-Left
  const hingeFR = new THREE.Vector3(-0.55, 0.4, 0.59); // Front-Right
  const hingeRL = new THREE.Vector3(1.22, 3.4, -0.55);  // Rear-Left
  const hingeRR = new THREE.Vector3(-0.50, 0.4, -0.70); // Rear-Right
  // -----------------------

  return (
    <group {...props} dispose={null}>
      
      {/* --- Animated Door Groups --- */}
      {/* Each group acts as a hinge. The parts inside are positioned RELATIVE to the hinge. */}
      
      <group ref={frontLeftHinge} position={hingeFL}>
        {/* The inner group offsets the door parts so the hinge is at the correct pivot point */}
        <group position={[-hingeFL.x, -hingeFL.y, -hingeFL.z]}>
          <mesh geometry={nodes.han0444.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0464.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0440.geometry} material={getMaterial(materials.han0009)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0443.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0465.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0479.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0460.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          {/* <mesh geometry={nodes.han0466.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
          <mesh geometry={nodes.han0441.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0459.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0456.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0457.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0458.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0461.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0455.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0454.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0447.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0446.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0448.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0451.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0462.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0463.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0442.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0475.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0453.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0476.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0439.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0452.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
        </group>
      </group>

      <group ref={frontRightHinge} position={hingeFR}>
        <group position={[-hingeFR.x, -hingeFR.y, -hingeFR.z]}>
          <mesh geometry={nodes.han0351.geometry} material={getMaterial(materials.han0009)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0354.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0376.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0353.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0375.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0374.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0373.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0370.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0369.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0372.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0368.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0367.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0364.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0363.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0362.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0352.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0350.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0349.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0348.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0346.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0344.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0343.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0342.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0341.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0339.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0338.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0365.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
        </group>
      </group>

      <group ref={rearLeftHinge} position={hingeRL}>
        <group position={[-hingeRL.x, -hingeRL.y, -hingeRL.z]}>
          <mesh geometry={nodes.han0434.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0412.geometry} material={getMaterial(materials.han0008)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0417.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0416.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0423.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0419.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0414.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0422.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0415.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0427.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0432.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0430.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0429.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0424.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0413.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0418.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0426.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0411.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
          <mesh geometry={nodes.han0410.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
        </group>
      </group>

      <group ref={rearRightHinge} position={hingeRR}>
        <group position={[-hingeRR.x, -hingeRR.y, -hingeRR.z]}>
          <mesh geometry={nodes.han0391.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0389.geometry} material={getMaterial(materials.han0008)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0384.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0387.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0386.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0383.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0382.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0381.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0390.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0396.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0394.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0395.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0393.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0399.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0403.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0402.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0405.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0406.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0407.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
          <mesh geometry={nodes.han0398.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
        </group>
      </group>


      <mesh geometry={nodes.han0003.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0004.geometry} material={getMaterial(materials.han0003)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0005.geometry} material={getMaterial(materials.han0004)} position={[0.241, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0006.geometry} material={getMaterial(materials.han0004)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0007.geometry} material={getMaterial(materials.han0005)} position={[0.395, 0.686, -1.763]} scale={0.01} />
      <mesh geometry={nodes.han0008.geometry} material={getMaterial(materials.han0006)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0009.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0010.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0011.geometry} material={getMaterial(materials.han0008)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0012.geometry} material={getMaterial(materials.han0009)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0013.geometry} material={getMaterial(materials.han0008)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0014.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0015.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0001.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0016.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0017.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0018.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0019.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0020.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0021.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0022.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0023.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0024.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0025.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0026.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0027.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0028.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0029.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0030.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0031.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0032.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0033.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0034.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0035.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0036.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0037.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0038.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0039.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0040.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0041.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0042.geometry} material={getMaterial(materials.han0006)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0043.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0044.geometry} material={getMaterial(materials.han0005)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0045.geometry} material={getMaterial(materials.han0005)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0046.geometry} material={getMaterial(materials.han0005)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0047.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0048.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0049.geometry} material={getMaterial(materials.han0012)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0050.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0051.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0052.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0053.geometry} material={getMaterial(materials.han0013)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0054.geometry} material={getMaterial(materials.han0013)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0055.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0056.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0057.geometry} material={getMaterial(materials.han0013)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0058.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0059.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0060.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0061.geometry} material={getMaterial(materials.han0013)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0062.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0063.geometry} material={getMaterial(materials.han0004)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0064.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0065.geometry} material={getMaterial(materials.han0004)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0066.geometry} material={getMaterial(materials.han0014)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0067.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0068.geometry} material={getMaterial(materials.han0015)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0069.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0070.geometry} material={getMaterial(materials.han0014)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0071.geometry} material={getMaterial(materials.han0014)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0072.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0073.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0075.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0076.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0077.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0078.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0079.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0080.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.212]} scale={0.01} />
      <mesh geometry={nodes.han0081.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0082.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0083.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0084.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0085.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0086.geometry} material={getMaterial(materials.han0014)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0087.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0088.geometry} material={getMaterial(materials.han0016)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0089.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0090.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0091.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0092.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0093.geometry} material={getMaterial(materials.han0005)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0094.geometry} material={getMaterial(materials.han0003)} position={[0.234, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0095.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0096.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0097.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0098.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0099.geometry} material={getMaterial(materials.han0016)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0100.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0101.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0102.geometry} material={getMaterial(materials.han0016)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0103.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0104.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0105.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0106.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0107.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0108.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0109.geometry} material={getMaterial(materials.han0016)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0110.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0111.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0112.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0113.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0114.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0115.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0116.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0117.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0118.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0119.geometry} material={getMaterial(materials.han0004)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0120.geometry} material={getMaterial(materials.han0016)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0121.geometry} material={getMaterial(materials.han0016)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0122.geometry} material={getMaterial(materials.han0011)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0123.geometry} material={getMaterial(materials.han0017)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0124.geometry} material={getMaterial(materials.han0017)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0125.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0126.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0127.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0128.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0129.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0130.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0131.geometry} material={getMaterial(materials.han0016)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0132.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0133.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0134.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0135.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0136.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0137.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0138.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0139.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0140.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0141.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0142.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0143.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0144.geometry} material={getMaterial(materials.han0017)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0145.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0146.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0147.geometry} material={getMaterial(materials.han0017)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0148.geometry} material={getMaterial(materials.han0017)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0149.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0150.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0151.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0152.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0153.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0154.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0155.geometry} material={getMaterial(materials.han0002)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0156.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0157.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0158.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0159.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0160.geometry} material={getMaterial(materials.han0017)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0161.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0162.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0163.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0164.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0165.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0166.geometry} material={getMaterial(materials.han0017)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0167.geometry} material={getMaterial(materials.han0017)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0168.geometry} material={getMaterial(materials.han0017)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0169.geometry} material={getMaterial(materials.han0017)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0170.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0171.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0172.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0173.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0174.geometry} material={getMaterial(materials.han0008)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0175.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0176.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0177.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0178.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0179.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0180.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0181.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0182.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0183.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0184.geometry} material={getMaterial(materials.han0015)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0185.geometry} material={getMaterial(materials.han0018)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0186.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0187.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0188.geometry} material={getMaterial(materials.han0013)} position={[0.424, 3.06, 31.978]} scale={0.01} />
      <mesh geometry={nodes.han0189.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0190.geometry} material={getMaterial(materials.han0013)} position={[0.168, 3.006, 32.35]} scale={0.01} />
      <mesh geometry={nodes.han0191.geometry} material={getMaterial(materials.han0013)} position={[0.048, 2.983, 32.444]} scale={0.01} />
      <mesh geometry={nodes.han0192.geometry} material={getMaterial(materials.han0011)} position={[0.048, 2.983, 32.444]} scale={0.01} />
      <mesh geometry={nodes.han0193.geometry} material={getMaterial(materials.han0019)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0194.geometry} material={getMaterial(materials.han0018)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0195.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0196.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0197.geometry} material={getMaterial(materials.han0020)} position={[0.47, -0.113, -0.12]} rotation={[1.546, 0, 0.007]} scale={0.009} />
      <mesh geometry={nodes.han0198.geometry} material={getMaterial(materials.han0020)} position={[0.303, -0.175, 1.615]} rotation={[1.669, 0.004, -3.096]} scale={0.009} />
      <mesh geometry={nodes.han0199.geometry} material={getMaterial(materials.han0003)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0200.geometry} material={getMaterial(materials.han0016)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0201.geometry} material={getMaterial(materials.han0003)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0202.geometry} material={getMaterial(materials.han0011)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0203.geometry} material={getMaterial(materials.han0011)} position={[-0.119, 0.654, 2.001]} scale={0.01} />
      <mesh geometry={nodes.han0204.geometry} material={getMaterial(materials.han0013)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0205.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0206.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0207.geometry} material={getMaterial(materials.han0013)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0208.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0209.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0210.geometry} material={getMaterial(materials.han0015)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0211.geometry} material={getMaterial(materials.han0011)} position={[0.515, 0.952, -2.828]} rotation={[0.072, -0.522, 0]} scale={0.01} />
      <mesh geometry={nodes.han0212.geometry} material={getMaterial(materials.han0011)} position={[-0.369, 0.913, -2.466]} scale={0.01} />
      <mesh geometry={nodes.han0213.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0214.geometry} material={getMaterial(materials.han0021)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0215.geometry} material={getMaterial(materials.han0021)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0216.geometry} material={getMaterial(materials.han0021)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0217.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0218.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0219.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0220.geometry} material={getMaterial(materials.han0013)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0221.geometry} material={getMaterial(materials.han0003)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0222.geometry} material={getMaterial(materials.han0004)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0223.geometry} material={getMaterial(materials.han0002)} position={[0.776, 0.475, 0.649]} scale={0.01} />
      <mesh geometry={nodes.han0224.geometry} material={getMaterial(materials.han0002)} position={[0.938, 0.375, 0.573]} scale={0.01} />
      <mesh geometry={nodes.han0225.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0231.geometry} material={getMaterial(materials.han0022)} position={[-0.389, 0.37, 0.303]} rotation={[Math.PI, 0, Math.PI]} scale={0.01} />
      <mesh geometry={nodes.han0232.geometry} material={getMaterial(materials.han0022)} position={[-0.389, 0.37, -0.676]} rotation={[Math.PI, 0, Math.PI]} scale={0.01} />
      <mesh geometry={nodes.han0233.geometry} material={getMaterial(materials.han0022)} position={[-0.383, 0.348, 0.115]} rotation={[0, 0, -Math.PI]} scale={-0.01} />
      <mesh geometry={nodes.han0234.geometry} material={getMaterial(materials.han0022)} position={[-0.383, 0.345, -0.856]} rotation={[0, 0, -Math.PI]} scale={-0.01} />
      <mesh geometry={nodes.han0235.geometry} material={getMaterial(materials.han0014)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0236.geometry} material={getMaterial(materials.han0011)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0237.geometry} material={getMaterial(materials.han0016)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0238.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0239.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0240.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0241.geometry} material={getMaterial(materials.han0011)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0242.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0243.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0244.geometry} material={getMaterial(materials.han0011)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0245.geometry} material={getMaterial(materials.han0011)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0246.geometry} material={getMaterial(materials.han0003)} position={[0.233, 3.017, 32.201]} scale={0.01} />
      <mesh geometry={nodes.han0247.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0248.geometry} material={getMaterial(materials.han0012)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0249.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0250.geometry} material={getMaterial(materials.han0012)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0251.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0252.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0253.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0254.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0255.geometry} material={getMaterial(materials.han0013)} position={[0.241, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0256.geometry} material={getMaterial(materials.han0011)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0257.geometry} material={getMaterial(materials.han0004)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0258.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0259.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0260.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0261.geometry} material={getMaterial(materials.han0007)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0262.geometry} material={getMaterial(materials.han0007)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0263.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0264.geometry} material={getMaterial(materials.han0002)} position={[0.283, 3.021, 32.118]} scale={0.01} />
      <mesh geometry={nodes.han0271.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0272.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0273.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0274.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0275.geometry} material={getMaterial(materials.han0005)} position={[0.407, 0.686, -1.763]} scale={0.01} />
      <mesh geometry={nodes.han0276.geometry} material={getMaterial(materials.han0005)} position={[0.395, 0.686, -1.763]} scale={0.01} />
      <mesh geometry={nodes.han0277.geometry} material={getMaterial(materials.han0005)} position={[0.395, 0.686, -1.763]} scale={0.01} />
      <mesh geometry={nodes.han0278.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0279.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0280.geometry} material={getMaterial(materials.han0016)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0281.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0282.geometry} material={getMaterial(materials.han0016)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0283.geometry} material={getMaterial(materials.han0002)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0284.geometry} material={getMaterial(materials.han0003)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0285.geometry} material={getMaterial(materials.han0003)} position={[0.569, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0286.geometry} material={getMaterial(materials.han0011)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0287.geometry} material={getMaterial(materials.han0007)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0288.geometry} material={getMaterial(materials.han0011)} position={[-0.497, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0289.geometry} material={getMaterial(materials.han0016)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0290.geometry} material={getMaterial(materials.han0014)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0291.geometry} material={getMaterial(materials.han0013)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0292.geometry} material={getMaterial(materials.han0013)} position={[0.482, -2.344, -3.44]} rotation={[1.061, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0316.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0317.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0318.geometry} material={getMaterial(materials.han0032)} position={[0.251, 0.981, -1.779]} rotation={[3.132, -0.023, 3.088]} scale={0.01} />
      <mesh geometry={nodes.han0320.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 29.231]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0321.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 29.231]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0322.geometry} material={getMaterial(materials.han0032)} position={[0.251, 0.981, -4.759]} rotation={[3.132, -0.023, 3.088]} scale={0.01} />
      <group position={[0.253, 0.981, 4.175]} rotation={[-3.132, 0.023, -0.053]} scale={-0.01}>
        <mesh geometry={nodes.Mesh285.geometry} material={getMaterial(materials.han0031)} />
        <mesh geometry={nodes.Mesh285_1.geometry} material={getMaterial(materials.han0033)} />
      </group>
      <group position={[0.253, 0.981, 1.195]} rotation={[-3.132, 0.023, -0.053]} scale={-0.01}>
        <mesh geometry={nodes.Mesh286.geometry} material={getMaterial(materials.han0031)} />
        <mesh geometry={nodes.Mesh286_1.geometry} material={getMaterial(materials.han0033)} />
      </group>
      <mesh geometry={nodes.han0328.geometry} material={getMaterial(materials.han0035)} position={[0.322, 0.658, -0.55]} rotation={[-2.094, 0, 0]} scale={-0.009} />
      <group position={[-0.426, 0.345, 1.198]} rotation={[Math.PI, 0, 0]} scale={-0.01}>
        <mesh geometry={nodes.Mesh288.geometry} material={getMaterial(materials.han0038)} />
        <mesh geometry={nodes.Mesh288_1.geometry} material={getMaterial(materials.han0039)} />
      </group>
      <group position={[-0.46, 0.382, 1.06]} rotation={[0, 0, 1.571]} scale={0.01}>
        <mesh geometry={nodes.Mesh289.geometry} material={getMaterial(materials.han0035)} />
        <mesh geometry={nodes.Mesh289_1.geometry} material={getMaterial(materials.han0036)} />
      </group>
      <mesh geometry={nodes.han0331.geometry} material={getMaterial(materials.han0040)} position={[0.319, -0.013, 2.452]} rotation={[-Math.PI / 2, 0, 0]} scale={-0.009} />
      <group position={[-0.426, 0.345, -1.782]} rotation={[Math.PI, 0, 0]} scale={-0.01}>
        <mesh geometry={nodes.Mesh291.geometry} material={getMaterial(materials.han0038)} />
        <mesh geometry={nodes.Mesh291_1.geometry} material={getMaterial(materials.han0039)} />
      </group>
      <mesh geometry={nodes.han0333.geometry} material={getMaterial(materials.han0040)} position={[0.319, -0.013, -0.528]} rotation={[-Math.PI / 2, 0, 0]} scale={-0.009} />
      <mesh geometry={nodes.han0334.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0335.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 29.231]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <group position={[0.55, 0.981, 4.175]} rotation={[0.01, 0.023, -0.053]} scale={0.01}>
        <mesh geometry={nodes.Mesh295.geometry} material={getMaterial(materials.han0031)} />
        <mesh geometry={nodes.Mesh295_1.geometry} material={getMaterial(materials.han0033)} />
      </group>
      <mesh geometry={nodes.han0508.geometry} material={getMaterial(materials.han0032)} position={[0.552, 0.981, 4.175]} rotation={[0.01, 0.023, -0.053]} scale={0.01} />
      <mesh geometry={nodes.han0509.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0510.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0511.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <group position={[1.263, 0.382, 1.06]} rotation={[-Math.PI, 0, 1.571]} scale={-0.01}>
        <mesh geometry={nodes.Mesh300.geometry} material={getMaterial(materials.han0035)} />
        <mesh geometry={nodes.Mesh300_1.geometry} material={getMaterial(materials.han0036)} />
      </group>
      <mesh geometry={nodes.han0513.geometry} material={getMaterial(materials.han0040)} position={[0.484, -0.013, 2.452]} rotation={[Math.PI / 2, 0, 0]} scale={0.009} />
      <group position={[1.229, 0.345, 1.198]} scale={0.01}>
        <mesh geometry={nodes.Mesh302.geometry} material={getMaterial(materials.han0038)} />
        <mesh geometry={nodes.Mesh302_1.geometry} material={getMaterial(materials.han0039)} />
      </group>
      <mesh geometry={nodes.han0515.geometry} material={getMaterial(materials.han0032)} position={[0.552, 0.981, 1.195]} rotation={[0.01, 0.023, -0.053]} scale={0.01} />
      <mesh geometry={nodes.han0516.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 29.231]} scale={0.01} />
      <mesh geometry={nodes.han0517.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 29.231]} scale={0.01} />
      <group position={[0.55, 0.981, 1.195]} rotation={[0.01, 0.023, -0.053]} scale={0.01}>
        <mesh geometry={nodes.Mesh306.geometry} material={getMaterial(materials.han0031)} />
        <mesh geometry={nodes.Mesh306_1.geometry} material={getMaterial(materials.han0033)} />
      </group>
      <mesh geometry={nodes.han0521.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 29.231]} scale={0.01} />
      <group position={[1.229, 0.345, -1.782]} scale={0.01}>
        <mesh geometry={nodes.Mesh308.geometry} material={getMaterial(materials.han0038)} />
        <mesh geometry={nodes.Mesh308_1.geometry} material={getMaterial(materials.han0039)} />
      </group>
      <mesh geometry={nodes.han0523.geometry} material={getMaterial(materials.han0040)} position={[0.484, -0.013, -0.528]} rotation={[Math.PI / 2, 0, 0]} scale={0.009} />
      <mesh geometry={nodes.han0524.geometry} material={getMaterial(materials.han0035)} position={[0.481, 0.658, -0.55]} rotation={[Math.PI / 3, 0, 0]} scale={0.009} />
      <mesh geometry={nodes.han0525.geometry} material={getMaterial(materials.han0004)} position={[0.241, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0526.geometry} material={getMaterial(materials.han0004)} position={[0.241, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0527.geometry} material={getMaterial(materials.han0004)} position={[0.241, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0528.geometry} material={getMaterial(materials.han0004)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0529.geometry} material={getMaterial(materials.han0004)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0530.geometry} material={getMaterial(materials.han0002)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0531.geometry} material={getMaterial(materials.han0042)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0532.geometry} material={getMaterial(materials.han0002)} position={[0.084, 3.027, 32.213]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0533.geometry} material={getMaterial(materials.han0002)} position={[0.234, 3.027, 32.213]} scale={0.01} />
      <mesh geometry={nodes.han0227.geometry} material={getMaterial(materials.han0022)} position={[1.178, 0.37, -0.676]} rotation={[0, 0, Math.PI]} scale={-0.01} />
      <mesh geometry={nodes.han0228.geometry} material={getMaterial(materials.han0022)} position={[22.475, 21.805, -0.688]} rotation={[-Math.PI / 2, 0.86, Math.PI / 2]} scale={0.01} />
      <mesh geometry={nodes.han0229.geometry} material={getMaterial(materials.han0022)} position={[22.475, 21.809, 0.289]} rotation={[-Math.PI / 2, 0.86, Math.PI / 2]} scale={0.01} />
      <mesh geometry={nodes.han0230.geometry} material={getMaterial(materials.han0022)} position={[1.178, 0.37, 0.303]} rotation={[0, 0, Math.PI]} scale={-0.01} />
      <mesh geometry={nodes.han0266.geometry} material={getMaterial(materials.han0007)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0267.geometry} material={getMaterial(materials.han0006)} position={[0.228, 3.021, 32.208]} scale={0.01} />
      <mesh geometry={nodes.han0269.geometry} material={getMaterial(materials.han0006)} position={[0.562, 3.021, 32.208]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0270.geometry} material={getMaterial(materials.han0007)} position={[0.562, 3.021, 32.208]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0294.geometry} material={getMaterial(materials.han0023)} position={[0.74, 0.823, 0.726]} rotation={[1.351, 0, -Math.PI]} scale={0.025} />
      <mesh geometry={nodes.han0295.geometry} material={getMaterial(materials.han0024)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0296.geometry} material={getMaterial(materials.han0025)} position={[0.634, 0.885, 0.118]} rotation={[-1.164, -0.052, 1.455]} scale={[-0.007, -0.01, -0.01]} />
      <mesh geometry={nodes.han0297.geometry} material={getMaterial(materials.han0012)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0298.geometry} material={getMaterial(materials.han0026)} position={[0.742, 0.902, 0.136]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0299.geometry} material={getMaterial(materials.han0003)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0300.geometry} material={getMaterial(materials.han0025)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0301.geometry} material={getMaterial(materials.han0027)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0302.geometry} material={getMaterial(materials.han0025)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      <mesh geometry={nodes.han0303.geometry} material={getMaterial(materials.han0028)} position={[0.343, -0.213, -0.447]} rotation={[Math.PI / 2, 0, 0]} scale={0.01} />
      {/* <mesh geometry={nodes.han0399.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0400.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0401.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0402.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0403.geometry} material={getMaterial(materials.han0012)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0404.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0405.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0406.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0407.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0410.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0411.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0412.geometry} material={getMaterial(materials.han0008)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0413.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0414.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0415.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0416.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0417.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0418.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0419.geometry} material={getMaterial(materials.han0042)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0420.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0421.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0422.geometry} material={getMaterial(materials.han0012)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0423.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0424.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0425.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0426.geometry} material={getMaterial(materials.han0041)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0427.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0428.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0429.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0430.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0431.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0432.geometry} material={getMaterial(materials.han0014)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0433.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0434.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0435.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0436.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0439.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0440.geometry} material={getMaterial(materials.han0009)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0441.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0442.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0443.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0444.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0445.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0446.geometry} material={getMaterial(materials.han0012)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0447.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0448.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0449.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0450.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0451.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0452.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0453.geometry} material={getMaterial(materials.han0013)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0454.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0455.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0456.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0457.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0458.geometry} material={getMaterial(materials.han0016)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0459.geometry} material={getMaterial(materials.han0003)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0460.geometry} material={getMaterial(materials.han0042)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0461.geometry} material={getMaterial(materials.han0041)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0462.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0463.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0464.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0465.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0466.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0467.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0468.geometry} material={getMaterial(materials.han0018)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0469.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0470.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0471.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0472.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0473.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0474.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0475.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0476.geometry} material={getMaterial(materials.han0041)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0477.geometry} material={getMaterial(materials.han0007)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0478.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      {/* <mesh geometry={nodes.han0479.geometry} material={getMaterial(materials.han0011)} position={[0.236, 3.021, 32.211]} scale={0.01} /> */}
      <mesh geometry={nodes.han0482.geometry} material={getMaterial(materials.han0021)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0483.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0484.geometry} material={getMaterial(materials.han0015)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0485.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0486.geometry} material={getMaterial(materials.han0005)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0487.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0488.geometry} material={getMaterial(materials.han0001)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0489.geometry} material={getMaterial(materials.han0013)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0490.geometry} material={getMaterial(materials.han0002)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0491.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0492.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0493.geometry} material={getMaterial(materials.han0011)} position={[0.402, 0.936, -2.736]} scale={0.01} />
      <mesh geometry={nodes.han0494.geometry} material={getMaterial(materials.han0010)} position={[0.402, 0.936, -2.736]} scale={0.01} />
      <mesh geometry={nodes.han0495.geometry} material={getMaterial(materials.han0010)} position={[0.402, 0.936, -2.736]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0496.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0497.geometry} material={getMaterial(materials.han0004)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0498.geometry} material={getMaterial(materials.han0021)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0499.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0500.geometry} material={getMaterial(materials.han0010)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0501.geometry} material={getMaterial(materials.han0021)} position={[0.236, 3.021, 32.211]} scale={0.01} />
      <mesh geometry={nodes.han0502.geometry} material={getMaterial(materials.han0013)} position={[0.198, 0.69, -2.812]} rotation={[1.396, 0.033, 2.973]} scale={0.01} />
      <mesh geometry={nodes.han0503.geometry} material={getMaterial(materials.han0013)} position={[0.403, -0.014, -0.332]} rotation={[Math.PI / 2, 0, 0]} scale={0.004} />
      <mesh geometry={nodes.han0397.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0396.geometry} material={getMaterial(materials.han0003)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0395.geometry} material={getMaterial(materials.han0042)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0394.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0393.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0392.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0391.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0390.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0389.geometry} material={getMaterial(materials.han0008)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0388.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0387.geometry} material={getMaterial(materials.han0014)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0386.geometry} material={getMaterial(materials.han0003)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0385.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0384.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0383.geometry} material={getMaterial(materials.han0041)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0382.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0381.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0378.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0377.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0376.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0375.geometry} material={getMaterial(materials.han0002)} position={[0.233, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0374.geometry} material={getMaterial(materials.han0016)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0373.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0372.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0370.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0369.geometry} material={getMaterial(materials.han0013)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0368.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0367.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0366.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0365.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0364.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0363.geometry} material={getMaterial(materials.han0012)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0362.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0361.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0360.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0359.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0358.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0357.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0356.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      <mesh geometry={nodes.han0355.geometry} material={getMaterial(materials.han0018)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0354.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0353.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0352.geometry} material={getMaterial(materials.han0011)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0351.geometry} material={getMaterial(materials.han0009)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0350.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0349.geometry} material={getMaterial(materials.han0004)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0348.geometry} material={getMaterial(materials.han0003)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0347.geometry} material={getMaterial(materials.han0004)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0346.geometry} material={getMaterial(materials.han0003)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0345.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0344.geometry} material={getMaterial(materials.han0042)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0343.geometry} material={getMaterial(materials.han0007)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0342.geometry} material={getMaterial(materials.han0041)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0341.geometry} material={getMaterial(materials.han0004)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.han0340.geometry} material={getMaterial(materials.han0001)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} />
      {/* <mesh geometry={nodes.han0339.geometry} material={getMaterial(materials.han0041)} position={[0.233, 3.021, 32.211]} scale={0.01} /> */}
      {/* <mesh geometry={nodes.han0338.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[-Math.PI, 0, 0]} scale={-0.01} /> */}
      {/* <mesh geometry={nodes.han0398.geometry} material={getMaterial(materials.han0002)} position={[0.567, 3.021, 32.211]} rotation={[Math.PI, 0, 0]} scale={-0.01} /> */}
      <mesh geometry={nodes.Plane.geometry} material={getMaterial(nodes.Plane.material)} position={[0, -0.61, 0]} scale={[19.543, 25.637, 26.039]} />
    </group>
  )
}

useGLTF.preload('/Untitled.glb')
