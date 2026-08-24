"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * High-performance Framer Motion Reveal component.
 * Delivers buttery smooth, luxury easing with optional delay and direction.
 */
interface RevealProps extends HTMLMotionProps<"div"> {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.75,
  yOffset = 28,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration,
        delay: delay > 0 ? delay / 1000 : 0,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn("will-change-[transform,opacity]", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}


