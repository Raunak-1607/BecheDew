"use client";

import { motion, type Variants } from "motion/react";

type Props = { children: React.ReactNode; className?: string };

const group: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

// Starts a little after the element enters the screen, and only once.
const onScroll = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "0px 0px -60px 0px" },
};

// Fades one block in when it is scrolled to.
export const Reveal = ({ children, className }: Props) => (
  <motion.div variants={item} {...onScroll} className={className}>
    {children}
  </motion.div>
);

// Shows its RevealItems one after another.
export const RevealGroup = ({ children, className }: Props) => (
  <motion.div variants={group} {...onScroll} className={className}>
    {children}
  </motion.div>
);

export const RevealItem = ({
  children,
  className,
  isLifted = false,
}: Props & { isLifted?: boolean }) => (
  <motion.div
    variants={item}
    whileHover={isLifted ? { y: -4, transition: { duration: 0.2 } } : undefined}
    className={className}
  >
    {children}
  </motion.div>
);
