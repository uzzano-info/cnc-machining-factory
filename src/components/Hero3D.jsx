import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float } from '@react-three/drei';

const MachinedPart = () => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.002;
            meshRef.current.rotation.y += 0.003;
        }
    });

    return (
        <group ref={meshRef}>
            <mesh>
                <icosahedronGeometry args={[2.5, 1]} />
                <meshStandardMaterial
                    color="#000000"
                    wireframe
                    emissive="#00ffff"
                    emissiveIntensity={0.8}
                    transparent
                    opacity={0.3}
                />
            </mesh>
            <mesh>
                <icosahedronGeometry args={[2.5, 1]} />
                <meshStandardMaterial
                    color="#00ffff"
                    transparent
                    opacity={0.05}
                />
            </mesh>
        </group>
    );
};

const Hero3D = () => {
    return (
        <section className="h-screen w-full relative flex items-center bg-[#050505] bg-radial-grid overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                    <ambientLight intensity={0.2} />
                    <pointLight position={[10, 10, 10]} intensity={2} color="#00ffff" />
                    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1}>
                        <MachinedPart />
                    </Float>
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            <div className="container mx-auto px-4 z-10 pointer-events-none relative">
                <div className="max-w-4xl pt-32">
                    <h2 className="text-xs md:text-sm font-mono text-gray-500 mb-4 md:mb-6 tracking-widest uppercase">
                        // 자율 하드웨어의 미래를 엔지니어링하다.
                    </h2>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 md:mb-12 tracking-tighter text-white leading-none">
                        절대적 <br />
                        정밀함.
                    </h1>

                    <button className="pointer-events-auto bg-[#111111] border border-[#00ffff]/30 text-white px-6 md:px-8 py-3 md:py-4 text-xs md:text-sm font-mono font-bold tracking-[0.2em] hover:bg-[#00ffff]/10 hover:border-[#00ffff] transition-all duration-300 shadow-[0_0_20px_rgba(0,255,255,0.15)] hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] relative group overflow-hidden">
                        <span className="relative z-10">[ CAD 도면 업로드 ]</span>
                        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-[#00ffff]/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                    </button>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#00ffff] to-transparent glow-border" />
            </div>
        </section>
    );
};

export default Hero3D;
