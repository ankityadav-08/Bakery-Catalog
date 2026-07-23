import { motion } from 'framer-motion'
import { HiOutlineArrowDown } from 'react-icons/hi2'
import { GiCupcake, GiBreadSlice } from 'react-icons/gi'

export default function Hero({ productCount = 0 }) {
  const scrollToCatalog = () => document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-blush/25 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-wheat/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(59,38,33,0.08)_1px,transparent_0)] [background-size:28px_28px] dark:opacity-[0.06]" />
        <GiCupcake className="absolute top-28 right-[8%] h-16 w-16 text-caramel/20 dark:text-wheat/15 animate-float hidden lg:block" />
        <GiBreadSlice className="absolute bottom-24 left-[6%] h-20 w-20 text-caramel/20 dark:text-wheat/15 animate-float hidden lg:block" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow mb-5"
          >
            Baked fresh, every single day
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight text-cocoa-600 dark:text-flour"
          >
            Warm crusts,
            <br />
            <span className="italic text-caramel-dark dark:text-wheat">soft</span> crumb.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-base sm:text-lg text-crust/60 dark:text-flour/60 leading-relaxed"
          >
            Hand-shaped breads, layered cakes, and buttery pastries — baked in
            small batches every morning, right here in Patna.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button onClick={scrollToCatalog} className="btn-primary">
              Explore the Menu
              <HiOutlineArrowDown className="h-4 w-4" />
            </button>
            <a href="#about" className="btn-secondary">
              Our Story
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="aspect-[4/5] w-full rounded-3xl bg-gradient-to-br from-caramel to-cocoa-700 shadow-soft overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(232,184,75,0.4),transparent_60%)]" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="font-display text-2xl text-cream italic">
                "Every loaf starts the night before, with patience."
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass absolute -bottom-6 -left-6 rounded-2xl px-6 py-4 shadow-glass"
          >
            <p className="font-display text-3xl font-semibold text-caramel-dark dark:text-wheat">
              {productCount}+
            </p>
            <p className="text-xs uppercase tracking-wide text-crust/50 dark:text-flour/60">
              Items on the menu
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
