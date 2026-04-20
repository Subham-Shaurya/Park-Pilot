import React, { useEffect, useRef } from 'react';

interface Crystal {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;
  twinkleSpeed: number;
  color: string;
}

const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const crystalsRef = useRef<Crystal[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial fill
    const numCrystals = 150;
    crystalsRef.current = [];
    const colors = ['#ffffff', '#e0f2fe', '#bae6fd', '#a5f3fc']; // White, Sky, Cyan tints

    for (let i = 0; i < numCrystals; i++) {
      crystalsRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.3, // Slow movement
        vy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random(),
        twinkleSpeed: Math.random() * 0.05 + 0.01,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const animate = () => {
      // Matte black background - clears previous frame completely for no trails, 
      // or use slight transparency for motion blur. User asked for "glitters", 
      // so crisp rendering is usually better than trails.
      ctx.fillStyle = '#050505'; // Matte Black
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      crystalsRef.current.forEach((crystal) => {
        // Simple physics
        crystal.x += crystal.vx;
        crystal.y += crystal.vy;

        // Wrap edges
        if (crystal.x < 0) crystal.x = canvas.width;
        if (crystal.x > canvas.width) crystal.x = 0;
        if (crystal.y < 0) crystal.y = canvas.height;
        if (crystal.y > canvas.height) crystal.y = 0;

        // Twinkle effect
        crystal.opacity += crystal.twinkleSpeed;
        if (crystal.opacity > 1 || crystal.opacity < 0.2) {
          crystal.twinkleSpeed = -crystal.twinkleSpeed;
        }

        // Draw Crystal (Diamond shape)
        ctx.beginPath();
        const size = crystal.size;
        // Drawing a diamond
        ctx.moveTo(crystal.x, crystal.y - size * 2);
        ctx.lineTo(crystal.x + size, crystal.y);
        ctx.lineTo(crystal.x, crystal.y + size * 2);
        ctx.lineTo(crystal.x - size, crystal.y);
        ctx.closePath();

        ctx.fillStyle = crystal.color;

        // Apply Opacity
        ctx.globalAlpha = Math.max(0, Math.min(1, crystal.opacity));
        ctx.shadowBlur = 10;
        ctx.shadowColor = crystal.color;
        ctx.fill();
        ctx.globalAlpha = 1; // Reset
        ctx.shadowBlur = 0;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 bg-[#050505]"
    />
  );
};

export default StarField;
