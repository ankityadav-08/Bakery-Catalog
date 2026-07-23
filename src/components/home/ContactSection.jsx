import { motion } from 'framer-motion'
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope, HiOutlineClock } from 'react-icons/hi2'
import MapEmbed from './MapEmbed'
import { useSettings } from '../../hooks/useSettings'
import LoadingSpinner from '../common/LoadingSpinner'

export default function ContactSection() {
  const { settings, loading } = useSettings()

  const DETAILS = [
    { icon: HiOutlineMapPin, label: 'Address', value: settings.address },
    { icon: HiOutlinePhone, label: 'Phone', value: settings.phone },
    { icon: HiOutlineEnvelope, label: 'Email', value: settings.email },
    { icon: HiOutlineClock, label: 'Hours', value: settings.hours },
  ]

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="section-eyebrow mb-4">Contact & Visit</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-cocoa-600 dark:text-flour">
            Come by for something warm.
          </h2>
        </div>

        {loading ? (
          <LoadingSpinner size="lg" />
        ) : (
          <div id="location" className="scroll-mt-24 grid gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <MapEmbed latitude={settings.latitude} longitude={settings.longitude} address={settings.address} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card-surface p-8 grid gap-6 content-center"
            >
              {DETAILS.map((d) => (
                <div key={d.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-caramel/10 text-caramel-dark dark:bg-wheat/15 dark:text-wheat">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-crust/40 dark:text-flour/40">{d.label}</p>
                    <p className="text-crust/80 dark:text-flour/80">{d.value}</p>
                  </div>
                </div>
              ))}
              <a href={`mailto:${settings.email}`} className="btn-primary mt-2 w-full sm:w-fit">
                Email Us
              </a>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  )
}
