import React, { useEffect, useRef } from 'react';

export const VortexBackgroundCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Stars particle system
    const starsCount = 180;
    const stars = [];
    for (let i = 0; i < starsCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.02 + 0.005,
        color: ['#ffffff', '#a855f7', '#38bdf8', '#c084fc', '#67e8f9'][Math.floor(Math.random() * 5)]
      });
    }

    // Swirling vortex spiral particles
    const spiralCount = 140;
    const spiralParticles = [];
    for (let i = 0; i < spiralCount; i++) {
      spiralParticles.push({
        angle: Math.random() * Math.PI * 2,
        radius: 40 + Math.random() * Math.min(width, height) * 0.45,
        speed: (Math.random() * 0.003 + 0.001) * (Math.random() > 0.5 ? 1 : 1),
        size: Math.random() * 2.2 + 0.8,
        color: ['#06b6d4', '#8b5cf6', '#d946ef', '#3b82f6', '#ec4899'][Math.floor(Math.random() * 5)],
        alpha: Math.random() * 0.7 + 0.3
      });
    }

    // Mouse interactive shift
    let mouseX = width / 2;
    let mouseY = height / 2;
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Deep space base gradient
      const bgGrad = ctx.createRadialGradient(
        width / 2 + (mouseX - width / 2) * 0.05,
        height * 0.42 + (mouseY - height / 2) * 0.05,
        20,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.85
      );
      bgGrad.addColorStop(0, '#190a36'); // Deep cosmic purple
      bgGrad.addColorStop(0.25, '#0e0b24'); // Violet nebula
      bgGrad.addColorStop(0.6, '#070914'); // Dark cosmos
      bgGrad.addColorStop(1, '#030409'); // Midnight void

      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Central glowing vortex nebula clouds
      const cx = width / 2;
      const cy = height * 0.42;

      // Outer purple aurora glow
      const auroraGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.min(width, height) * 0.6);
      auroraGrad.addColorStop(0, 'rgba(168, 85, 247, 0.22)');
      auroraGrad.addColorStop(0.4, 'rgba(6, 182, 212, 0.12)');
      auroraGrad.addColorStop(0.8, 'rgba(139, 92, 246, 0.05)');
      auroraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = auroraGrad;
      ctx.fillRect(0, 0, width, height);

      // Stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.alpha += Math.sin(time * 2 + i) * 0.005;
        const currentAlpha = Math.max(0.1, Math.min(0.9, star.alpha));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = currentAlpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1.0;

      // Swirling cosmic vortex spiral particles
      for (let i = 0; i < spiralParticles.length; i++) {
        const p = spiralParticles[i];
        p.angle += p.speed;
        // Inward and outward vortex breathing
        const r = p.radius + Math.sin(time + i) * 12;
        const px = cx + Math.cos(p.angle) * r;
        const py = cy + Math.sin(p.angle) * (r * 0.55); // perspective ellipse

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1.0;

      // Draw faint cosmic light rays radiating from vortex
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.1);
      for (let r = 0; r < 8; r++) {
        ctx.rotate((Math.PI * 2) / 8);
        const rayGrad = ctx.createLinearGradient(0, 0, Math.min(width, height) * 0.55, 0);
        rayGrad.addColorStop(0, 'rgba(168, 85, 247, 0.08)');
        rayGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.03)');
        rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.moveTo(0, -15);
        ctx.lineTo(Math.min(width, height) * 0.55, -2);
        ctx.lineTo(Math.min(width, height) * 0.55, 2);
        ctx.lineTo(0, 15);
        ctx.closePath();
        ctx.fillStyle = rayGrad;
        ctx.fill();
      }
      ctx.restore();

      // Mountain silhouette landscape at bottom
      ctx.save();
      const mountainY = height * 0.76;

      // Back mountain range with cyan/purple rim glow
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, mountainY + 40);
      ctx.lineTo(width * 0.12, mountainY - 20);
      ctx.lineTo(width * 0.22, mountainY + 15);
      ctx.lineTo(width * 0.35, mountainY - 45);
      ctx.lineTo(width * 0.48, mountainY + 25);
      ctx.lineTo(width * 0.62, mountainY - 30);
      ctx.lineTo(width * 0.78, mountainY + 10);
      ctx.lineTo(width * 0.9, mountainY - 50);
      ctx.lineTo(width, mountainY + 30);
      ctx.lineTo(width, height);
      ctx.closePath();
      
      const mountainGrad = ctx.createLinearGradient(0, mountainY - 50, 0, height);
      mountainGrad.addColorStop(0, '#100a26');
      mountainGrad.addColorStop(0.3, '#090817');
      mountainGrad.addColorStop(1, '#030408');
      ctx.fillStyle = mountainGrad;
      ctx.fill();

      // Mountain peak neon edge stroke
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#06b6d4';
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Foreground rocky slopes
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height * 0.86);
      ctx.lineTo(width * 0.18, height * 0.82);
      ctx.lineTo(width * 0.32, height * 0.9);
      ctx.lineTo(width * 0.5, height * 0.84);
      ctx.lineTo(width * 0.68, height * 0.89);
      ctx.lineTo(width * 0.85, height * 0.83);
      ctx.lineTo(width, height * 0.87);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = '#05070d';
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none w-full h-full z-0"
    />
  );
};
