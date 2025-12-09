"use client";
import { motion, stagger, useAnimate } from "motion/react";
import { useEffect } from "react";

export const AnimatedText = () => {
  const text =
    "Welcome to F*** C***. The first rule of F*** C*** is that you don't talk about F*** C***. The second rule of F*** C*** is that you don't talk about F*** C***.";
  const [scope, animate] = useAnimate();

  const startAnimating = () => {
    animate(
      "span",
      { opacity: 1, filter: "blur(0px)", y: 0 },
      { duration: 0.5, ease: "easeInOut", delay: stagger(0.02) }
    );
  };

  useEffect(() => {
    startAnimating();
  }, []);

  return (
    <div
      ref={scope}
      className="text-white max-w-2xl mx-auto text-bold text-4xl"
    >
      {text.split(" ").map((word, idx) => (
        <motion.span
          className="inline-block"
          style={{
            opacity: 0,
            filter: "blur(10px)",
            y: 10,
          }}
          key={word + idx}
        >
          {word} &nbsp;
        </motion.span>
      ))}
    </div>
  );
};
