import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineXMark, HiChevronLeft, HiChevronRight } from 'react-icons/hi2'
import { formatPrice } from '../../utils/formatPrice'

export default function ProductModal({ product, onClose }) {
  const [activeImage, setActiveImage] = useState(0)
  if (!product) return null

  const images = (product.images || []).map((img) => img.url).filter(Boolean)
  const inStock = Number(product.quantity) > 0 && product.availability !== false

  const next = () => setActiveImage((i) => (i + 1) % images.length)
  const prev = () => setActiveImage((i) => (i - 1 + images.length) % images.length)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-crust/60 dark:bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl bg-cream dark:bg-cocoa-700 shadow-glass md:grid-cols-2 md:overflow-hidden"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 dark:bg-white/10 text-crust dark:text-flour shadow-soft hover:scale-105 transition-transform"
          >
            <HiOutlineXMark className="h-5 w-5" />
          </button>

          <div className="relative aspect-square md:aspect-auto md:h-full bg-flour dark:bg-cocoa-900/40">
            {images.length > 0 ? (
              <img src={images[activeImage]} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-crust/20 dark:text-flour/20 font-display italic">
                No image
              </div>
            )}

            {images.length > 1 && (
              <>
                <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-cream/80 shadow-soft hover:bg-cream">
                  <HiChevronLeft className="h-5 w-5 text-crust" />
                </button>
                <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-cream/80 shadow-soft hover:bg-cream">
                  <HiChevronRight className="h-5 w-5 text-crust" />
                </button>
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {images.map((_, i) => (
                    <span key={i} className={`h-1.5 rounded-full transition-all ${i === activeImage ? 'w-5 bg-wheat' : 'w-1.5 bg-cream/70'}`} />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            {product.category && (
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-caramel-dark dark:text-wheat mb-2">
                {product.category}
              </p>
            )}
            <h2 className="font-display text-3xl font-medium text-cocoa-600 dark:text-flour leading-tight">
              {product.name}
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <span className="font-display text-2xl font-semibold text-caramel-dark dark:text-wheat">
                {formatPrice(product.price)}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                  inStock ? 'bg-caramel/10 text-caramel-dark dark:text-wheat' : 'bg-crust/10 text-crust/60 dark:bg-white/10 dark:text-flour/60'
                }`}
              >
                {inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-crust/60 dark:text-flour/60 whitespace-pre-line">
              {product.description}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-crust/10 dark:border-white/10 pt-6 text-sm">
              <div>
                <dt className="text-crust/40 dark:text-flour/40 text-xs uppercase tracking-wide">Available</dt>
                <dd className="mt-1 text-crust/80 dark:text-flour/80">{product.quantity ?? 0} units</dd>
              </div>
              <div>
                <dt className="text-crust/40 dark:text-flour/40 text-xs uppercase tracking-wide">Category</dt>
                <dd className="mt-1 text-crust/80 dark:text-flour/80">{product.category || '—'}</dd>
              </div>
            </dl>

            <a href="#contact" onClick={onClose} className="btn-primary mt-8 w-full">
              Enquire About This Item
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
