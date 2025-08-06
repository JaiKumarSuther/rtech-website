import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface CursorDot {
  x: number;
  y: number;
  element: HTMLDivElement;
}

const CursorTrail = () => {
  const dotsRef = useRef<CursorDot[]>([]);

  useEffect(() => {
    // Create cursor dots
    const createDots = () => {
      const dots: CursorDot[] = [];
      for (let i = 0; i < 12; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        dot.style.opacity = `${(12 - i) / 12}`;
        dot.style.transform = `scale(${(12 - i) / 12})`;
        document.body.appendChild(dot);
        
        dots.push({
          x: 0,
          y: 0,
          element: dot
        });
      }
      return dots;
    };

    dotsRef.current = createDots();

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      
      // Update first dot position immediately
      if (dotsRef.current[0]) {
        dotsRef.current[0].x = x;
        dotsRef.current[0].y = y;
        dotsRef.current[0].element.style.left = `${x - 4}px`;
        dotsRef.current[0].element.style.top = `${y - 4}px`;
      }

      // Animate trailing dots with GSAP
      dotsRef.current.forEach((dot, index) => {
        if (index > 0) {
          gsap.to(dot.element, {
            left: `${x - 4}px`,
            top: `${y - 4}px`,
            duration: 0.3 + (index * 0.05),
            ease: "power2.out"
          });
        }
      });
    };

    const handleMouseEnter = () => {
      gsap.to(dotsRef.current.map(dot => dot.element), {
        scale: 1.2,
        duration: 0.3,
        ease: "back.out(1.7)"
      });
    };

    const handleMouseLeave = () => {
      gsap.to(dotsRef.current.map(dot => dot.element), {
        scale: 0,
        duration: 0.3,
        ease: "power2.in"
      });
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      
      dotsRef.current.forEach(dot => {
        if (dot.element.parentNode) {
          dot.element.parentNode.removeChild(dot.element);
        }
      });
    };
  }, []);

  return null;
};

export default CursorTrail;