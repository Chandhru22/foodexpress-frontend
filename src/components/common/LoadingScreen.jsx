import { motion } from 'framer-motion';

/** Full-viewport branded loader — used during auth bootstrap / route lazy-loading fallback. */
export default function LoadingScreen() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-bg">
      <motion.div
        className="h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
      />
      <motion.p
        className="text-sm font-medium text-secondary/60"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.4 }}
      >
        Loading Food Express…
      </motion.p>
    </div>
  );
}
