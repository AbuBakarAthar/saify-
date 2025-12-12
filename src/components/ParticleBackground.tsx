import { Canvas } from '@react-three/fiber';
import { Float, Sphere } from '@react-three/drei';

const Particles = () => {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    position: [
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 10,
    ] as [number, number, number],
    scale: Math.random() * 0.1 + 0.05,
  }));

  return (
    <>
      {particles.map((particle) => (
        <Float
          key={particle.id}
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={2}
        >
          <Sphere args={[particle.scale, 16, 16]} position={particle.position}>
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </Sphere>
        </Float>
      ))}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
    </>
  );
};

const ParticleBackground = () => {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <Particles />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;
