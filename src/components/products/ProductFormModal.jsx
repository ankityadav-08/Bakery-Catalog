import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { HiOutlineXMark, HiOutlinePhoto, HiOutlineTrash } from 'react-icons/hi2'
import { CATEGORIES } from '../../data/categories'
import { createProduct, updateProduct, uploadProductImages, deleteProductImage } from '../../hooks/useProducts'

const EMPTY_FORM = {
  name: '',
  price: '',
  quantity: '',
  category: CATEGORIES[0],
  availability: true,
  description: '',
}

export default function ProductFormModal({ product, onClose }) {
  const isEdit = Boolean(product)
  const [form, setForm] = useState(
    isEdit
      ? {
          name: product.name || '',
          price: product.price ?? '',
          quantity: product.quantity ?? '',
          category: product.category || CATEGORIES[0],
          availability: product.availability !== false,
          description: product.description || '',
        }
      : EMPTY_FORM
  )
  const [existingImages, setExistingImages] = useState(product?.images || [])
  const [newFiles, setNewFiles] = useState([])
  const [newPreviews, setNewPreviews] = useState([])
  const [saving, setSaving] = useState(false)

  const handleChange = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || [])
    setNewFiles((prev) => [...prev, ...files])
    setNewPreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))])
  }

  const removeExistingImage = (idx) => setExistingImages((prev) => prev.filter((_, i) => i !== idx))
  const removeNewImage = (idx) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== idx))
    setNewPreviews((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || form.price === '' || form.quantity === '') {
      toast.error('Please fill in name, price, and quantity.')
      return
    }

    setSaving(true)
    try {
      const removedImages = (product?.images || []).filter(
        (img) => !existingImages.some((keep) => keep.path === img.path)
      )

      const payload = {
        name: form.name.trim(),
        price: Number(form.price),
        quantity: Number(form.quantity),
        category: form.category,
        availability: form.quantity > 0 ? form.availability : false,
        description: form.description.trim(),
      }

      let productId = product?.id

      if (isEdit) {
        await Promise.all(removedImages.map((img) => deleteProductImage(img.path)))
        let uploaded = []
        if (newFiles.length) uploaded = await uploadProductImages(newFiles, productId)
        await updateProduct(productId, { ...payload, images: [...existingImages, ...uploaded] })
        toast.success('Product updated')
      } else {
        productId = await createProduct({ ...payload, images: [] })
        let uploaded = []
        if (newFiles.length) uploaded = await uploadProductImages(newFiles, productId)
        if (uploaded.length) await updateProduct(productId, { images: uploaded })
        toast.success('Product created')
      }

      onClose(true)
    } catch (err) {
      console.error(err)
      toast.error('Something went wrong while saving. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-crust/60 dark:bg-black/70 backdrop-blur-sm p-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        className="w-full max-w-2xl rounded-3xl bg-cream dark:bg-cocoa-700 shadow-glass"
      >
        <div className="flex items-center justify-between border-b border-crust/10 dark:border-white/10 px-6 py-5">
          <h2 className="font-display text-xl text-cocoa-600 dark:text-flour">
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={() => onClose(false)} className="text-crust/50 dark:text-flour/50 hover:text-crust dark:hover:text-flour">
            <HiOutlineXMark className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[70vh] overflow-y-auto px-6 py-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
              Product Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="input-field"
              placeholder="e.g. Sourdough Loaf"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Price (₹)
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={(e) => handleChange('price', e.target.value)}
                className="input-field"
                placeholder="0"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Quantity
              </label>
              <input
                type="number"
                min="0"
                value={form.quantity}
                onChange={(e) => handleChange('quantity', e.target.value)}
                className="input-field"
                placeholder="0"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Category
              </label>
              <select value={form.category} onChange={(e) => handleChange('category', e.target.value)} className="input-field">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
                Availability
              </label>
              <select
                value={form.availability ? 'true' : 'false'}
                onChange={(e) => handleChange('availability', e.target.value === 'true')}
                disabled={Number(form.quantity) <= 0}
                className="input-field disabled:opacity-50"
              >
                <option value="true">In Stock</option>
                <option value="false">Out of Stock</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={4}
              className="input-field resize-none"
              placeholder="Short description of the item…"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-crust/50 dark:text-flour/50">
              Product Images
            </label>
            <div className="flex flex-wrap gap-3">
              {existingImages.map((img, i) => (
                <div key={img.path || i} className="relative h-20 w-20 rounded-xl overflow-hidden group">
                  <img src={img.url} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(i)}
                    className="absolute inset-0 flex items-center justify-center bg-crust/50 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <HiOutlineTrash className="h-5 w-5 text-cream" />
                  </button>
                </div>
              ))}
              {newPreviews.map((src, i) => (
                <div key={src} className="relative h-20 w-20 rounded-xl overflow-hidden group">
                  <img src={src} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeNewImage(i)}
                    className="absolute inset-0 flex items-center justify-center bg-crust/50 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <HiOutlineTrash className="h-5 w-5 text-cream" />
                  </button>
                </div>
              ))}
              <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-crust/20 dark:border-white/20 text-crust/40 dark:text-flour/40 hover:border-wheat hover:text-caramel-dark dark:hover:text-wheat transition-colors">
                <HiOutlinePhoto className="h-6 w-6" />
                <span className="text-[10px]">Add</span>
                <input type="file" accept="image/*" multiple onChange={handleFileSelect} className="hidden" />
              </label>
            </div>
          </div>
        </form>

        <div className="flex items-center justify-end gap-3 border-t border-crust/10 dark:border-white/10 px-6 py-5">
          <button type="button" onClick={() => onClose(false)} className="btn-secondary">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving} className="btn-primary">
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Product'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
