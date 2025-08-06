import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const AnimatedBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create floating particles
    const createParticles = () => {
      const particles = [];
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute rounded-full opacity-20';
        particle.style.width = `${Math.random() * 3 + 1}px`;
        particle.style.height = particle.style.width;
        particle.style.background = 'hsl(210 100% 60%)';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        containerRef.current?.appendChild(particle);
        particles.push(particle);
      }
      return particles;
    };

    const particles = createParticles();

    // Animate particles with GSAP
    particles.forEach((particle, i) => {
      gsap.to(particle, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        scale: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        duration: Math.random() * 4 + 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.1
      });
    });

    // Create grid lines
    const createGridLines = () => {
      const lines = [];
      
      // Vertical lines
      for (let i = 0; i < 15; i++) {
        const line = document.createElement('div');
        line.className = 'absolute h-full w-px bg-gradient-to-b from-transparent via-primary/10 to-transparent';
        line.style.left = `${(i / 14) * 100}%`;
        containerRef.current?.appendChild(line);
        lines.push(line);
      }
      
      // Horizontal lines
      for (let i = 0; i < 15; i++) {
        const line = document.createElement('div');
        line.className = 'absolute w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent';
        line.style.top = `${(i / 14) * 100}%`;
        containerRef.current?.appendChild(line);
        lines.push(line);
      }
      
      return lines;
    };

    const gridLines = createGridLines();

    // Animate grid lines with GSAP
    gsap.to(gridLines, {
      opacity: 0.3,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.05
    });

    // Cleanup
    return () => {
      particles.forEach(particle => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
      gridLines.forEach(line => {
        if (line.parentNode) {
          line.parentNode.removeChild(line);
        }
      });
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 20% 50%, hsl(210 100% 60% / 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, hsl(260 75% 65% / 0.1) 0%, transparent 50%)'
      }}
    />
  );
};

export default AnimatedBackground;