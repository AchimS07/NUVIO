'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

// Next.js remounts templates on every navigation, so each page gets one enter animation.
// (AnimatePresence exit animations don't work with the App Router: the leaving page shows the new content.)
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.main
      id="main"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  );
}
