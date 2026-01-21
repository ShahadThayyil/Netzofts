import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const mountRef = useRef(null);

  // --- Three.js Setup (Particles Moving Up) ---
  useEffect(() => {
    const currentMount = mountRef.current;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.002); // Blends particles into distance

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 20; // Moved closer for better visibility

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    // 2. Particles Creation (Rising Effect)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500; 

    const posArray = new Float32Array(particlesCount * 3);
    const velocityArray = new Float32Array(particlesCount); // To store speed for each particle

    for (let i = 0; i < particlesCount; i++) {
      // x, y, z
      posArray[i * 3] = (Math.random() - 0.5) * 60;     // X: Spread wide
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 60; // Y: Spread vertically
      posArray[i * 3 + 2] = (Math.random() - 0.5) * 40; // Z: Depth
      
      velocityArray[i] = Math.random() * 0.02 + 0.005;  // Random upward speed
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Material
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.1,
      color: 0x60a5fa, // Blue-400 equivalent
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // 3. Animation Loop (Particles Rise & Reset)
    const animate = () => {
      requestAnimationFrame(animate);

      // Access positions
      const positions = particlesGeometry.attributes.position.array;

      for (let i = 0; i < particlesCount; i++) {
        // Update Y position (index * 3 + 1)
        positions[i * 3 + 1] += velocityArray[i];

        // Reset if too high
        if (positions[i * 3 + 1] > 20) {
          positions[i * 3 + 1] = -20; // Send back to bottom
          positions[i * 3] = (Math.random() - 0.5) * 60; // Randomize X again
        }
      }

      // Mark as needing update
      particlesGeometry.attributes.position.needsUpdate = true;
      
      // Gentle rotation of the whole system
      particlesMesh.rotation.y += 0.0002;

      renderer.render(scene, camera);
    };

    animate();

    // 4. Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden bg-[#030305] text-white">
      
      {/* Font & Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        .font-outfit { font-family: 'Outfit', sans-serif; }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
      `}</style>

      {/* --- THREE.JS CANVAS (Rising Particles) --- */}
      <div 
        ref={mountRef} 
        className="absolute inset-0 z-0"
        style={{ pointerEvents: 'none' }} 
      />

      {/* --- ORBITS & BACKGROUND LINES --- */}
      {/* This recreates the thin curved lines seen in your screenshot */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        
        {/* Large Orbit 1 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-[140vw] h-[60vw] rounded-[100%] border border-white/5 opacity-40 blur-[1px]" />
        
        {/* Large Orbit 2 (Tilted) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[120vw] h-[50vw] rounded-[100%] border border-white/5 opacity-30 blur-[1px] rotate-[-5deg]" />

        {/* The "Horizon" Glow */}
        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-blue-600/30 blur-[100px] rounded-full mix-blend-screen" />
        
        {/* Top Right Purple Glow */}
        <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vh] bg-purple-900/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto text-center relative z-10 font-outfit mt-10">
        
        {/* Main Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center mb-6"
        >
          {/* "Your Creative" */}
          <span className="text-5xl md:text-7xl font-medium tracking-tight mb-1 text-white block">
            Your Creative
          </span>
          
          {/* "Friendly Agency" */}
          <span className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white drop-shadow-2xl block">
            Friendly Agency
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          We specialize increasing visual identities for <br className="hidden md:block" />
          your company's, products and brands
        </motion.p>

        {/* Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link 
            to="/contact" 
            className="px-8 py-4 bg-white text-black text-lg font-bold rounded-full flex items-center gap-2 hover:bg-gray-100 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105 duration-300"
          >
            Let's Connect <ArrowRight size={20} />
          </Link>
          
          <Link 
            to="/projects" 
            className="px-8 py-4 bg-[#1a1a1a]/80 backdrop-blur-md text-white text-lg font-medium rounded-full border border-white/10 hover:bg-[#2a2a2a] transition-all"
          >
            Check Our Work
          </Link>
        </motion.div>
      </div>

      {/* --- ROTATING BADGE (Bottom Right) --- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-10 right-10 hidden lg:flex items-center justify-center w-36 h-36 z-20"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Glass Background for Badge */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-full border border-white/10" />

          {/* Rotating Text Ring */}
          <div className="absolute inset-0 animate-spin-slow w-full h-full p-2">
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <defs>
                <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
              </defs>
              <text fontSize="11" fill="white" letterSpacing="2.5" fontWeight="600">
                <textPath xlinkHref="#circle">
                  development • marketing • brand-building •
                </textPath>
              </text>
            </svg>
          </div>
          
          {/* Center Bolt Icon */}
          <div className="relative z-10 text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,1)]">
            <Zap size={36} fill="currentColor" />
          </div>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;