"use client";

import { useEffect, useRef, useState } from "react";

export function MouseTrackingOrbs() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const rafId = useRef<number>(0);
  const targetPos = useRef({ x: 0.5, y: 0.5 });
  const currentPos = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };

    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.05;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.05;
      setMousePos({ x: currentPos.current.x, y: currentPos.current.y });
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  const offset1 = {
    x: (mousePos.x - 0.5) * -60,
    y: (mousePos.y - 0.5) * -60,
  };
  const offset2 = {
    x: (mousePos.x - 0.5) * -40,
    y: (mousePos.y - 0.5) * -40,
  };
  const offset3 = {
    x: (mousePos.x - 0.5) * -20,
    y: (mousePos.y - 0.5) * -20,
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      <div
        className="absolute w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[120px]"
        style={{
          top: `calc(-20% + ${offset1.y}px)`,
          left: `calc(-10% + ${offset1.x}px)`,
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-[100px]"
        style={{
          top: `calc(40% + ${offset2.y}px)`,
          right: `calc(-15% + ${-offset2.x}px)`,
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[100px]"
        style={{
          bottom: `calc(-10% + ${-offset3.y}px)`,
          left: `calc(30% + ${offset3.x}px)`,
        }}
      />
    </div>
  );
}
