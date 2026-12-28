"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

// The first page shows at once. Only moving between pages fades.
let hasLoaded = false;

const PageFade = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  useEffect(() => {
    hasLoaded = true;
  }, []);

  return (
    <motion.div
      initial={hasLoaded ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default PageFade;
