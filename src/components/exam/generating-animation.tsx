'use client';
import { useEffect, useRef } from 'react';

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/?;:"\'|[]{}=+-_*&^%$#@!~`';

const GeneratingAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let width = canvas.width = window.innerWidth * 0.8;
    let height = canvas.height = 400;

    const columns = Math.floor(width / 20);
    const drops: number[] = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#FFD700'; // Cyber Gold
      ctx.font = '15px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * 20, drops[i] * 20);

        if (drops[i] * 20 > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 40);

    const handleResize = () => {
        width = canvas.width = window.innerWidth * 0.8;
        height = canvas.height = 400;
    };
    window.addEventListener('resize', handleResize);

    return () => {
        clearInterval(interval);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center py-10">
      <h2 className="text-2xl font-headline text-primary mb-4">The Oracle is computing...</h2>
      <p className="text-muted-foreground mb-8">Generating a unique challenge tailored to your knowledge.</p>
      <canvas ref={canvasRef} className="max-w-full rounded-lg" />
    </div>
  );
};

export default GeneratingAnimation;
