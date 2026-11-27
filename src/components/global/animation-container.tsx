"use client";

import { motion, useReducedMotion } from "framer-motion";
import React from "react";

interface AnimationContainerProps {
  children: React.ReactNode;
  delay?: number;
  reverse?: boolean;
  className?: string;
}

export const AnimationContainer = ({
  children,
  className,
  reverse,
  delay = 0,
}: AnimationContainerProps) => {
  const shouldReduceMotion = useReducedMotion();

  // Si l'utilisateur préfère réduire les animations, simple fondu sans translation brutale
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reverse ? -16 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.35,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimationContainer;
