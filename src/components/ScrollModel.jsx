import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useTransform } from 'framer-motion';

const ScrollModel = ({ scrollYProgress }) => {
  const groupRef = useRef();
  const modelRef = useRef();
  const { scene } = useGLTF('/assets/3d/Wwbsite FT UMAR.glb');

  // Debug: clone scene to avoid mutation issues
  const clonedScene = scene.clone();

  // Section-based positions (no diagonal tilt, smooth transitions)
  // Hero (0%):    belakang (z=-4), tengah
  // About (25%):  depan (z=0), kiri (x=-2)
  // Skill (50%):  depan (z=0), kanan (x=2)
  // Project (75%): belakang (z=-4), tengah lagi
  // Contact (100%): belakang, mengecil
  const posX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, -2, 2, 0, 0]);
  const posZ = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-4, 0, 0, -4, -4]);
  const rotY = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, 0, Math.PI, Math.PI, Math.PI]);
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [1, 1, 1, 0.8, 0.6]);


  useFrame((state) => {
    if (!groupRef.current || !modelRef.current) return;

    groupRef.current.position.x = posX.get();
    groupRef.current.position.z = posZ.get();
    groupRef.current.position.y = 0;

    groupRef.current.rotation.y = rotY.get() + Math.PI; // +PI biar hadap depan
    groupRef.current.rotation.x = 0;
    groupRef.current.rotation.z = 0;

    const s = scale.get();

    groupRef.current.scale.set(s, s, s);

    // Float animation (gentle bobbing)
    const floatOffset = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    groupRef.current.position.y += floatOffset;
  });

  return (
    <group ref={groupRef}>
      <primitive
        ref={modelRef}
        object={clonedScene}
        position={[0, 0, 0]}
        scale={[1, 1, 1]}
      />
    </group>
  );
};

export default ScrollModel;