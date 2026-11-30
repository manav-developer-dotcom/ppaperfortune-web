"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  once?: boolean;
}

/**
 * Reveal
 * Reusable motion entrance component powered by Framer Motion.
 * Supports directional offsets, custom duration, delay, and viewport triggers.
 */
export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.75,
  distance = 28,
  className = "",
  once = true,
  ...props
}: RevealProps) {
  const getInitialOffset = () => {
    switch (direction) {
      case "up":
        return { y: distance, x: 0 };
      case "down":
        return { y: -distance, x: 0 };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
      case "none":
      default:
        return { x: 0, y: 0 };
    }
  };

  const initialOffset = getInitialOffset();

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-40px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // Editorial luxury ease curve
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

