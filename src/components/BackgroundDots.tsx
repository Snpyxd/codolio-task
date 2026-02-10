"use client";

import { useEffect, useRef } from "react";

export function BackgroundDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const mouseActive = useRef(false);
  const ripples = useRef<Array<{ x: number; y: number; radius: number; opacity: number }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let animationId: number;

    const particles: {
      x: number;
      y: number;
      speedX: number;
      speedY: number;
    }[] = [];

    const DOT_SIZE = 3.5;
    const PARTICLE_COUNT = 120;
    const MAX_DISTANCE = 140;
    const MOUSE_RADIUS = 150;
    const PUSH_STRENGTH = 3;
    const DOT_COLOR = "rgba(139, 92, 246,";
    const LINE_COLOR = "rgba(139, 92, 246,";

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          speedX: (Math.random() - 0.5) * 0.6,
          speedY: (Math.random() - 0.5) * 0.6,
        });
      }
    }

    function animate() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx!.clearRect(0, 0, w, h);

      for (const p of particles) {
        // Mouse repulsion
        const dx = p.x - mousePos.current.x;
        const dy = p.y - mousePos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (mouseActive.current && dist < MOUSE_RADIUS && dist > 0) {
          const force = (1 - dist / MOUSE_RADIUS) * PUSH_STRENGTH;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;
        if (p.y > h) p.y = 0;
        if (p.y < 0) p.y = h;

        // Brighter dots near cursor
        let dotOpacity = 0.6;
        if (mouseActive.current && dist < MOUSE_RADIUS) {
          dotOpacity = 0.6 + (1 - dist / MOUSE_RADIUS) * 0.4;
        }

        ctx!.fillStyle = `${DOT_COLOR} ${dotOpacity})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, DOT_SIZE, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Connect nearby particles
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MAX_DISTANCE) {
            // Spotlight: brighter connections near cursor
            let baseOpacity = (1 - dist / MAX_DISTANCE) * 0.15;
            if (mouseActive.current) {
              const midX = (particles[a].x + particles[b].x) / 2;
              const midY = (particles[a].y + particles[b].y) / 2;
              const mouseDist = Math.sqrt(
                (midX - mousePos.current.x) ** 2 + (midY - mousePos.current.y) ** 2
              );
              if (mouseDist < MOUSE_RADIUS) {
                baseOpacity += (1 - mouseDist / MOUSE_RADIUS) * 0.25;
              }
            }

            ctx!.strokeStyle = `${LINE_COLOR} ${baseOpacity})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(particles[a].x, particles[a].y);
            ctx!.lineTo(particles[b].x, particles[b].y);
            ctx!.stroke();
          }
        }
      }

      // Cursor glow
      if (mouseActive.current) {
        const gradient = ctx!.createRadialGradient(
          mousePos.current.x, mousePos.current.y, 0,
          mousePos.current.x, mousePos.current.y, MOUSE_RADIUS
        );
        gradient.addColorStop(0, "rgba(139, 92, 246, 0.15)");
        gradient.addColorStop(1, "rgba(139, 92, 246, 0)");
        ctx!.fillStyle = gradient;
        ctx!.fillRect(0, 0, w, h);
      }

      // Click ripples
      ripples.current = ripples.current.filter((r) => {
        r.radius += 4;
        r.opacity -= 0.008;

        if (r.opacity <= 0) return false;

        // Push particles in ripple path
        for (const p of particles) {
          const dx = p.x - r.x;
          const dy = p.y - r.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ringDist = Math.abs(dist - r.radius);
          if (ringDist < 30 && dist > 0) {
            const force = (1 - ringDist / 30) * 1.5;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        ctx!.strokeStyle = `rgba(139, 92, 246, ${r.opacity})`;
        ctx!.lineWidth = 2;
        ctx!.beginPath();
        ctx!.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx!.stroke();

        return true;
      });

      animationId = requestAnimationFrame(animate);
    }

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      mouseActive.current = true;
    };

    const onMouseLeave = () => {
      mouseActive.current = false;
      mousePos.current = { x: -1000, y: -1000 };
    };

    const onClick = (e: MouseEvent) => {
      ripples.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        opacity: 0.5,
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("click", onClick);

    resize();
    init();
    animate();

    const observer = new ResizeObserver(() => {
      resize();
    });
    observer.observe(document.body);

    const handleResize = () => {
      resize();
      init();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 pointer-events-none w-screen h-screen"
      style={{ zIndex: 0 }}
    />
  );
}
