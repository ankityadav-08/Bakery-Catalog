import { motion } from 'framer-motion'
import { HiOutlineEye } from 'react-icons/hi2'
import { formatPrice } from '../../utils/formatPrice'

export default function ProductCard({ product, onView, index = 0 }) {
  const inStock = Number(product.quantity) > 0 && product.availability !== false
  const image = product.images?.[0]?.url || null

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.4) }}
      whileHover={{ y: -6 }}
      className="group card-surface overflow-hidden cursor-pointer flex flex-col"
      onClick={() => onView(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-flour dark:bg-cocoa-900/40">
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-crust/20 dark:text-flour/20 font-display italic">
            No image
          </div>
        )}

        <span
          className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-md ${
            inStock ? 'bg-caramel/90 text-cream' : 'bg-crust/70 text-cream dark:bg-white/20'
          }`}
        >
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>

        <div className="absolute inset-0 flex items-center justify-center bg-cocoa-900/0 group-hover:bg-cocoa-900/30 transition-colors duration-300">
          <span className="translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-xs font-semibold text-cocoa-600">
            <HiOutlineEye className="h-4 w-4" /> Quick View
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {product.category && (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-caramel-dark dark:text-wheat mb-1">
            {product.category}
          </p>
        )}
        <h3 className="font-display text-lg text-cocoa-600 dark:text-flour leading-snug">{product.name}</h3>
        <p className="mt-1.5 text-sm text-crust/50 dark:text-flour/50 line-clamp-2 flex-1">{product.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl font-semibold text-caramel-dark dark:text-wheat">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-crust/40 dark:text-flour/40">Qty: {product.quantity ?? 0}</span>
        </div>
      </div>
    </motion.article>
  )
}
