import React, { useEffect, useRef } from 'react';

export default function PetalRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['rgba(212, 175, 55, 0.15)', 'rgba(140, 48, 79, 0.12)', 'rgba(252, 249, 242, 0.4)'];
    const petals = Array.from({ length: 25 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height - height,
      r: Math.random() * 4 + 2,
      d: Math.random() * 50 + 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 1.5 + 0.5,
      swing: Math.random() * 2,
      swingSpeed: Math.random() * 0.02
    }));

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);
      petals.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        p.y += p.speed;
        p.x += Math.sin(p.y * p.swingSpeed) * p.swing * 0.5;

        if (p.y > height) {
          p.y = -20;
          p.x = Math.random() * width;
        }
      });
      animationFrameId = requestAnimationFrame(draw);
    }
    draw();
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
    />
  );
}
