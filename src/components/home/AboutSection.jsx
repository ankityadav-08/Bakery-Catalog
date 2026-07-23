import { motion } from 'framer-motion'
import { GiFlour, GiCookingGlove, GiHoneypot } from 'react-icons/gi'

const VALUES = [
  {
    icon: GiFlour,
    title: 'Simple Ingredients',
    text: 'Real butter, unbleached flour, and no preservatives — ever.',
  },
  {
    icon: GiCookingGlove,
    title: 'Baked Fresh Daily',
    text: 'Everything is made in-house each morning, in small batches.',
  },
  {
    icon: GiHoneypot,
    title: 'Made With Care',
    text: 'From dough to decoration, every step is done by hand.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32 bg-flour/60 dark:bg-cocoa-700/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-eyebrow mb-4">About Us</p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-cocoa-600 dark:text-flour leading-tight">
              A neighbourhood bakery, made with love.
            </h2>
            <p className="mt-6 text-crust/60 dark:text-flour/60 leading-relaxed">
              Crust & Crumb started as a single home oven and a handful of
              regulars in Patna. Today we bake breads, cakes, and pastries the
              same way we always have — slowly, by hand, with ingredients we'd
              be happy to serve our own family.
            </p>
            <p className="mt-4 text-crust/60 dark:text-flour/60 leading-relaxed">
              Stop by the shop to see the ovens in action, or browse the full
              menu below and place an order for pickup.
            </p>
          </motion.div>

          <div className="grid gap-5">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-surface flex items-start gap-4 p-6 hover:-translate-y-1 hover:shadow-goldGlow transition-all duration-300"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wheat/20 text-caramel-dark dark:text-wheat">
                  <v.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-cocoa-600 dark:text-flour">{v.title}</h3>
                  <p className="mt-1 text-sm text-crust/55 dark:text-flour/55 leading-relaxed">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
