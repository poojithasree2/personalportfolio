// client/src/components/Cursor.js
import React, { useEffect, useRef } from "react";

const styles = {
  dot: {
    position: "fixed",
    width: 12,
    height: 12,
    background: "var(--gold)",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 9999,
    transform: "translate(-50%, -50%)",
    mixBlendMode: "multiply",
    transition: "width 0.2s, height 0.2s",
  },
  ring: {
    position: "fixed",
    width: 36,
    height: 36,
    border: "1px solid var(--gold)",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 9998,
    transform: "translate(-50%, -50%)",
    transition: "left 0.14s ease, top 0.14s ease",
  },
};

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (dotRef.current)  { dotRef.current.style.left  = e.clientX + "px"; dotRef.current.style.top  = e.clientY + "px"; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + "px"; ringRef.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Only show on desktop
  if (window.matchMedia("(pointer: coarse)").matches) return null;

  return (
    <>
      <div ref={dotRef}  style={styles.dot}  />
      <div ref={ringRef} style={styles.ring} />
    </>
  );
}
