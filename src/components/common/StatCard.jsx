import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, accent = 'caramel', delay = 0 }) {
  const accents = {
    caramel: 'bg-caramel/10 text-caramel-dark dark:text-caramel-light',
    gold: 'bg-wheat/15 text-wheat-dark dark:text-wheat',
    red: 'bg-red-500/10 text-red-500',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="card-surface flex items-center gap-4 p-6"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${accents[accent]}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-2xl font-display font-semibold text-crust dark:text-flour">{value}</p>
        <p className="text-xs uppercase tracking-wide text-crust/45 dark:text-flour/45">{label}</p>
      </div>
    </motion.div>
  )
}
