import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import ScrollModel from './ScrollModel';

const Scene3D = ({ scrollYProgress }) => {
  return (
    <div className="scene-3d-container">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45, near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <directionalLight position={[-5, 5, -5]} intensity={0.5} />
          <pointLight position={[0, -5, 5]} intensity={0.3} />

          {/* Environment (reflection/lighting from HDRI) */}
          <Environment preset="city" />

          {/* The 3D model controlled by scroll */}
          <ScrollModel scrollYProgress={scrollYProgress} />

          {/* Soft shadow under the model */}
          <ContactShadows
            position={[0, -2, 0]}
            opacity={0.4}
            scale={5}
            blur={2}
            far={4}
          />

          {/* OrbitControls disabled - we control via scroll */}
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene3D;