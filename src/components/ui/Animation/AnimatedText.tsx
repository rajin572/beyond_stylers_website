"use client";

import { motion } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

const charVariants = {
  hidden: { y: "120%", opacity: 0, filter: "blur(8px)" },
  visible: { y: "0%", opacity: 1, filter: "blur(0px)" },
};

const AnimatedText = ({
  text,
  className,
  delay = 0,
  stagger = 0.04,
}: AnimatedTextProps) => {
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden mr-[0.25em]">
          {word.split("").map((char, ci) => {
            const globalIndex = words
              .slice(0, wi)
              .reduce((acc, w) => acc + w.length, 0) + ci;

            return (
              <motion.span
                key={ci}
                className="inline-block"
                variants={charVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: delay + globalIndex * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
};

export default AnimatedText;
