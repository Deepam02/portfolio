import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { heroContent } from "@/data/hero";

const Laptop = () => {
  return (
    <group position={[0, -0.5, 0]}>
      {/* Laptop base */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <boxGeometry args={[2.5, 0.1, 1.8]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Laptop screen */}
      <mesh position={[0, 0.85, -0.8]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[2.3, 1.5, 0.05]} />
        <meshStandardMaterial color="#0f0f1e" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Screen display */}
      <mesh position={[0, 0.85, -0.775]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[2.2, 1.4, 0.01]} />
        <meshStandardMaterial color="#00d9ff" emissive="#00d9ff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
};

const Desk = () => {
  return (
    <group position={[0, -1.5, 0]}>
      {/* Desk top */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[5, 0.1, 3]} />
        <meshStandardMaterial color="#2a2a3e" metalness={0.3} roughness={0.7} />
      </mesh>
    </group>
  );
};

const FloatingObject = ({ position, color, size = 0.3 }: any) => {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh position={position}>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
};

const Scene3D = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 3}
        autoRotate
        autoRotateSpeed={0.5}
      />
      
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#b537f2" />
      <spotLight position={[0, 5, 0]} angle={0.3} penumbra={1} intensity={2} color="#00d9ff" castShadow />
      
      <Desk />
      <Laptop />
      
      {/* Floating tech objects */}
      <FloatingObject position={[-3, 1, -2]} color="#00d9ff" size={0.4} />
      <FloatingObject position={[3, 1.5, -1]} color="#b537f2" size={0.3} />
      <FloatingObject position={[-2, 2, 1]} color="#00ff88" size={0.35} />
      <FloatingObject position={[2.5, 0.5, 0]} color="#ff0080" size={0.25} />
      <FloatingObject position={[-3.5, 0, 2]} color="#ffaa00" size={0.3} />
      <FloatingObject position={[3.5, 2.5, -3]} color="#00d9ff" size={0.45} />
      
      <Environment preset="night" />
    </>
  );
};

export const WorkstationHero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas shadows>
          <Scene3D />
        </Canvas>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 container mx-auto h-full flex flex-col justify-center items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient glow-primary">
            {heroContent.name}
          </h1>
          <p className="text-xl md:text-3xl text-muted-foreground mb-8 font-light">
            {heroContent.tagline}
          </p>
          <motion.div
            className="flex gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <a
              href={heroContent.buttons.primary.href}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover-glow"
            >
              {heroContent.buttons.primary.text}
            </a>
            <a
              href={heroContent.buttons.secondary.href}
              className="px-8 py-3 card-glass rounded-lg font-semibold hover-glow"
            >
              {heroContent.buttons.secondary.text}
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-glow-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
