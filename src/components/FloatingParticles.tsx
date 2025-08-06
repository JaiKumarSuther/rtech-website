import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const FloatingParticles = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const particles: HTMLDivElement[] = [];
    const particleCount = 50;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute w-1 h-1 bg-primary/30 rounded-full pointer-events-none';
      
      // Random starting position
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      
      containerRef.current.appendChild(particle);
      particles.push(particle);
      
      // Animate each particle
      gsap.to(particle, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        opacity: Math.random() * 0.5 + 0.2,
        scale: Math.random() * 2 + 0.5,
        duration: Math.random() * 10 + 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 5
      });
    }

    particlesRef.current = particles;

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      particles.forEach((particle, index) => {
        const rect = particle.getBoundingClientRect();
        const particleX = rect.left + rect.width / 2;
        const particleY = rect.top + rect.height / 2;
        
        const distance = Math.sqrt(
          Math.pow(e.clientX - particleX, 2) + Math.pow(e.clientY - particleY, 2)
        );
        
        if (distance < 100) {
          const force = (100 - distance) / 100;
          const angle = Math.atan2(particleY - e.clientY, particleX - e.clientX);
          const moveX = Math.cos(angle) * force * 30;
          const moveY = Math.sin(angle) * force * 30;
          
          gsap.to(particle, {
            x: `+=${moveX}`,
            y: `+=${moveY}`,
            scale: 1.5 + force,
            opacity: 0.8,
            duration: 0.3,
            ease: "power2.out"
          });
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      particles.forEach(particle => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
    };
  }, []);

  return (
    <>
      {/* Floating Particles */}
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none z-10"
        style={{ overflow: 'hidden' }}
      />

      {/* Animated Geometric Shapes */}
      <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
        {/* Floating Triangles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`triangle-${i}`}
            className="absolute w-4 h-4 border border-primary/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5
            }}
          />
        ))}

        {/* Floating Squares */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`square-${i}`}
            className="absolute w-3 h-3 border border-accent/10 rotate-45"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              rotate: [45, 225, 45],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 12 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          />
        ))}

        {/* Floating Circles */}
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute w-2 h-2 bg-gradient-primary/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.4, 0.8, 0.4],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}

        {/* Code Symbols */}
        {['<', '>', '{', '}', '/', '*', '+', '='].map((symbol, i) => (
          <motion.div
            key={`symbol-${i}`}
            className="absolute text-primary/10 font-mono text-2xl font-bold pointer-events-none select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.3, 0.1],
              y: [0, -40, 0],
            }}
            transition={{
              duration: 20 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            {symbol}
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default FloatingParticles;