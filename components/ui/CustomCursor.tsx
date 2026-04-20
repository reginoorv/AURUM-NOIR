"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isViewElement, setIsViewElement] = useState(false);

  const mouseX = useSpring(0, { stiffness: 500, damping: 28, mass: 0.5 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 28, mass: 0.5 });
  
  const ringX = useSpring(0, { stiffness: 150, damping: 20, mass: 0.8 });
  const ringY = useSpring(0, { stiffness: 150, damping: 20, mass: 0.8 });

  useEffect(() => {
    // Only enable on devices with a fine pointer (desktop)
    if (window.matchMedia("(pointer: fine)").matches) {
      setIsDesktop(true);
      
      const updateMousePosition = (e: MouseEvent) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        ringX.set(e.clientX);
        ringY.set(e.clientY);
      };

      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        const clickable = target.closest("a, button, input-[type='submit']");
        const viewable = target.closest("img, [data-cursor='view']");
        
        if (clickable) {
          setIsHovering(true);
          setIsViewElement(false);
        } else if (viewable) {
          setIsHovering(true);
          setIsViewElement(true);
        } else {
          setIsHovering(false);
          setIsViewElement(false);
        }
      };

      window.addEventListener("mousemove", updateMousePosition);
      window.addEventListener("mouseover", handleMouseOver);

      return () => {
        window.removeEventListener("mousemove", updateMousePosition);
        window.removeEventListener("mouseover", handleMouseOver);
      };
    }
  }, [mouseX, mouseY, ringX, ringY]);

  if (!isDesktop) return null;

  return (
    <>
      {/* Target Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-gold rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center border border-gold rounded-full pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 60 : 36,
          height: isHovering ? 60 : 36,
          backgroundColor: isViewElement ? "rgba(201,165,62,0.1)" : "transparent",
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.span
          className="font-sans text-[8px] tracking-[0.2em] uppercase text-gold font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: isViewElement ? 1 : 0 }}
        >
          VIEW
        </motion.span>
      </motion.div>
    </>
  );
}
