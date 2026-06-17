"use client";

import { motion } from "framer-motion";

/**
 * Wraps page content in a brief fade so route changes feel smooth. Lives in the
 * (server) root layout, so it is its own client component.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
