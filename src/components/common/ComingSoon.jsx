import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';

/**
 * Temporary placeholder for pages not yet built in this phase.
 * Each is swapped for a full implementation as its module is delivered —
 * see the project roadmap. Keeps the router fully functional today.
 */
export default function ComingSoon({ title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-4 py-32 text-center"
    >
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary-light text-primary">
        <Construction className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold text-secondary">{title}</h1>
      <p className="max-w-sm text-sm text-secondary/50">This module is scaffolded and wired into routing — full UI ships in the next build phase.</p>
    </motion.div>
  );
}
