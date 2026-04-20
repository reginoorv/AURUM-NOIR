"use client";

import { motion } from "motion/react";

interface Props {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export default function SectionHeading({ label, title, subtitle, align = "center" }: Props) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  const alignStyles = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={`flex flex-col ${alignStyles[align]}`}
    >
      {label && (
        <motion.span
          variants={itemVariants}
          className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase mb-4"
        >
          {label}
        </motion.span>
      )}

      <motion.h2
        variants={itemVariants}
        className="font-display text-4xl md:text-[52px] text-ivory font-light leading-snug"
      >
        {title}
      </motion.h2>

      <motion.div
        variants={itemVariants}
        className="w-10 h-px bg-gold mt-6 mb-6"
      />

      {subtitle && (
        <motion.p
          variants={itemVariants}
          className="font-display italic text-xl text-antique max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
