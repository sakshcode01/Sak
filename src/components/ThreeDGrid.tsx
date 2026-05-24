import { useEffect, useRef } from 'react';
import { AccentColor } from '../types';

interface ThreeDGridProps {
  accent: AccentColor;
  mousePosition: { x: number; y: number };
}

export default function ThreeDGrid({ accent, mousePosition }: ThreeDGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Setup accent colors for canvas rendering
  const getAccentColor = (alpha = 1) => {
    switch (accent) {
      case 'cyan':
        return `rgba(6, 182, 212, ${alpha})`;
      case 'purple':
        return `rgba(168, 85, 247, ${alpha})`;
      case 'emerald':
        return `rgba(16, 185, 129, ${alpha})`;
      case 'mono':
      default:
        return `rgba(255, 255, 255, ${alpha})`;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class for 3D depth field
    class Particle {
      x: number;
      y: number;
      z: number;
      color: string;
      size: number;
      speedZ: number;

      constructor() {
        this.reset();
        this.z = Math.random() * 1000; // Random initial depth
      }

      reset() {
        // Randomly place particles on a flat grid of x/y far away
        this.x = (Math.random() - 0.5) * 2000;
        this.y = (Math.random() - 0.5) * 2000;
        this.z = 1000; // Far plane
        this.size = Math.random() * 1.5 + 0.5;
        this.speedZ = Math.random() * 1.5 + 0.8;
      }

      update() {
        this.z -= this.speedZ; // move closer
        if (this.z <= 0) {
          this.reset();
        }
      }

      draw(context: CanvasRenderingContext2D, centerX: number, centerY: number, mX: number, mY: number) {
        // 3D perspective projection
        const fov = 400; // focal length
        const scale = fov / (fov + this.z);
        
        // Add subtle parallax offset from mouse position
        const parallaxX = (mX - centerX) * (1 - scale) * 0.15;
        const parallaxY = (mY - centerY) * (1 - scale) * 0.15;

        const projX = centerX + this.x * scale + parallaxX;
        const projY = centerY + this.y * scale + parallaxY;

        // Draw only if on screen
        if (projX >= 0 && projX <= window.innerWidth && projY >= 0 && projY <= window.innerHeight) {
          const alpha = Math.min(1, (1000 - this.z) / 400) * (1 - this.z / 1000); // fade in/out near clip planes
          context.beginPath();
          context.arc(projX, projY, this.size * scale * 2, 0, Math.PI * 2);
          context.fillStyle = getAccentColor(alpha * 0.65);
          context.fill();
        }
      }
    }

    // Initialize 120 depth particles
    const particles: Particle[] = Array.from({ length: 120 }, () => new Particle());

    // Grid animation state
    let gridOffset = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Draw loop
    const render = () => {
      // Background base
      ctx.fillStyle = '#050505'; // Elegant deep matte black
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw horizontal atmospheric glow
      const grad = ctx.createLinearGradient(0, height * 0.4, 0, height);
      grad.addColorStop(0, 'rgba(5, 5, 5, 1)');
      
      if (accent === 'cyan') {
        grad.addColorStop(0.7, 'rgba(6, 182, 212, 0.015)');
        grad.addColorStop(1, 'rgba(6, 182, 212, 0.05)');
      } else if (accent === 'purple') {
        grad.addColorStop(0.7, 'rgba(168, 85, 247, 0.012)');
        grad.addColorStop(1, 'rgba(168, 85, 247, 0.04)');
      } else if (accent === 'emerald') {
        grad.addColorStop(0.7, 'rgba(16, 185, 129, 0.015)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0.05)');
      } else {
        grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.01)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.03)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // --- Draw 3D Grid on Floor ---
      gridOffset += 0.45; // Speed of movement
      if (gridOffset >= 40) gridOffset = 0;

      ctx.strokeStyle = getAccentColor(0.06);
      ctx.lineWidth = 1;

      const gridY = height * 0.65; // Grid ground level
      const gridFocalY = height * 0.45; // Horizon vanishing point
      const gridElevation = 180; // height above grid plane

      // Depth lines (lines vanishing to the horizon)
      const lineCount = 26;
      for (let i = -lineCount / 2; i <= lineCount / 2; i++) {
        // Line x coordinate offset
        const xOffset = i * 80;
        
        ctx.beginPath();
        // Point 1: At horizon (very distant)
        const scaleFar = 0.01;
        const farX = centerX + (xOffset + (mousePosition.x - centerX) * -0.05) * scaleFar;
        const farY = gridFocalY;

        // Point 2: Screen bottom edge
        const scaleNear = 1.6;
        const nearX = centerX + (xOffset + (mousePosition.x - centerX) * -0.2) * scaleNear;
        const nearY = height;

        ctx.moveTo(farX, farY);
        ctx.lineTo(nearX, nearY);
        ctx.stroke();
      }

      // Horizontal lines (bars moving closer in perspective)
      // Line equation mapping infinite plane z steps to screen Y
      const maxRows = 16;
      for (let i = 0; i < maxRows; i++) {
        const lineZ = (i * 40 - gridOffset) + 40;
        if (lineZ <= 0) continue;

        // Perspective mapping grid lines
        const y = gridFocalY + (gridElevation / lineZ) * 60;
        if (y > gridFocalY && y < height) {
          // Fade according to distance
          const opacity = Math.min(0.2, (y - gridFocalY) / (height - gridFocalY)) * 0.6;
          ctx.strokeStyle = getAccentColor(opacity);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }

      // Draw particles (3D depth)
      particles.forEach((p) => {
        p.update();
        p.draw(ctx, centerX, centerY, mousePosition.x, mousePosition.y);
      });

      // Subtle atmospheric lines in sky
      ctx.beginPath();
      ctx.moveTo(0, gridFocalY);
      ctx.lineTo(width, gridFocalY);
      ctx.strokeStyle = getAccentColor(0.04);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [accent, mousePosition]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
    />
  );
}
