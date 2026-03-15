"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function LuxuryCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const isTouch = "ontouchstart" in window;
    if (isTouch) return;
    setReady(true);
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e: MouseEvent) => setHover(!!(e.target as Element).closest("a, button, [data-cursor-hover]"));
    const out = () => setHover(false);
    window.addEventListener("mousemove", move);
    document.body.addEventListener("mouseover", over);
    document.body.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.removeEventListener("mouseover", over);
      document.body.removeEventListener("mouseout", out);
    };
  }, []);

  if (!ready) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[9998] hidden md:block"
      style={{ x: pos.x - 12, y: pos.y - 12 }}
      animate={{ scale: hover ? 1.6 : 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <div className="w-full h-full rounded-full border-2 border-xscents-amber/80 bg-transparent shadow-[0_0_20px_rgba(201,162,39,0.3)]" />
    </motion.div>
  );
}
