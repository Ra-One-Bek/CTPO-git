import React from "react";
import { motion, type Variants } from "framer-motion";

const lineVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      duration: 2,
      delay: i * 0.3,
      ease: [0.42, 0, 0.58, 1], // 👈 правильный формат cubic-bezier
    },
  }),
};

const TechLines: React.FC = () => {
  return (
    <svg
      width="400"
      height="400"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Линия 1 */}
      <motion.path
        d="M380 50 L300 50 L300 150 L220 150"
        stroke="#FFD700"
        strokeWidth="2"
        strokeLinecap="round"
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        custom={0}
      />

      {/* Линия 2 */}
      <motion.path
        d="M380 100 L320 100 L320 40 L260 40 L260 120"
        stroke="#FFD700"
        strokeWidth="2"
        strokeLinecap="round"
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        custom={1}
      />

      {/* Линия 3 */}
      <motion.path
        d="M380 200 L330 200 L330 250 L280 250 L280 180"
        stroke="#FFD700"
        strokeWidth="2"
        strokeLinecap="round"
        variants={lineVariants}
        initial="hidden"
        animate="visible"
        custom={2}
      />
    </svg>
  );
};

export default TechLines;
