import { motion } from 'framer-motion'
import { HiOutlineExclamationTriangle } from 'react-icons/hi2'

export default function ConfirmDialog({ title, message, confirmLabel = 'Confirm', loading, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-crust/60 dark:bg-black/70 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-sm rounded-2xl bg-cream dark:bg-cocoa-700 p-6 shadow-glass text-center"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
          <HiOutlineExclamationTriangle className="h-6 w-6" />
        </div>
        <h3 className="font-display text-lg text-crust dark:text-flour">{title}</h3>
        <p className="mt-2 text-sm text-crust/55 dark:text-flour/55">{message}</p>
        <div className="mt-6 flex gap-3">
          <button onClick={onCancel} className="btn-secondary flex-1">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-cream hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Deleting…' : confirmLabel}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
