import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { HiOutlinePlusCircle, HiOutlinePencilSquare, HiOutlineTrash } from 'react-icons/hi2'
import AdminLayout from '../components/layout/AdminLayout'
import SearchBar from '../components/products/SearchBar'
import ProductFormModal from '../components/products/ProductFormModal'
import ConfirmDialog from '../components/common/ConfirmDialog'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import { useProducts, deleteProduct } from '../hooks/useProducts'
import { formatPrice } from '../utils/formatPrice'

export default function AdminProducts() {
  const { products, loading } = useProducts()
  const [search, setSearch] = useState('')
  const [formTarget, setFormTarget] = useState(undefined)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [params, setParams] = useSearchParams()

  useEffect(() => {
    if (params.get('new')) {
      setFormTarget(null)
      setParams({}, { replace: true })
    }
  }, [params, setParams])

  const filtered = useMemo(
    () => products.filter((p) => p.name?.toLowerCase().includes(search.toLowerCase())),
    [products, search]
  )

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteProduct(deleteTarget.id, deleteTarget.images)
      toast.success('Product deleted')
      setDeleteTarget(null)
    } catch (err) {
      console.error(err)
      toast.error('Could not delete product.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <AdminLayout
      title="Products"
      actions={
        <button onClick={() => setFormTarget(null)} className="btn-primary !py-2 !px-4 text-xs">
          <HiOutlinePlusCircle className="h-4 w-4" /> Add Product
        </button>
      }
    >
      <div className="mb-6 max-w-sm">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by product name…" />
      </div>

      {loading ? (
        <LoadingSpinner size="lg" label="Loading products…" />
      ) : filtered.length === 0 ? (
        <EmptyState title="No products found" subtitle="Add your first product or adjust your search." />
      ) : (
        <div className="card-surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-crust/10 dark:border-white/10 text-left text-xs uppercase tracking-wide text-crust/45 dark:text-flour/45">
                  <th className="px-5 py-4 font-medium">Product</th>
                  <th className="px-5 py-4 font-medium">Category</th>
                  <th className="px-5 py-4 font-medium">Price</th>
                  <th className="px-5 py-4 font-medium">Qty</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-crust/5 dark:divide-white/5">
                {filtered.map((p) => {
                  const inStock = Number(p.quantity) > 0 && p.availability !== false
                  return (
                    <tr key={p.id} className="hover:bg-caramel/[0.03] dark:hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-flour dark:bg-cocoa-900/40">
                            {p.images?.[0]?.url && <img src={p.images[0].url} alt={p.name} className="h-full w-full object-cover" />}
                          </div>
                          <span className="font-medium text-crust dark:text-flour line-clamp-1">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-crust/60 dark:text-flour/60">{p.category || '—'}</td>
                      <td className="px-5 py-4 font-medium text-caramel-dark dark:text-wheat">{formatPrice(p.price)}</td>
                      <td className="px-5 py-4 text-crust/60 dark:text-flour/60">{p.quantity ?? 0}</td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                            inStock ? 'bg-caramel/10 text-caramel-dark dark:text-wheat' : 'bg-red-500/10 text-red-500'
                          }`}
                        >
                          {inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setFormTarget(p)}
                            aria-label="Edit"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-caramel-dark dark:text-wheat hover:bg-caramel/10"
                          >
                            <HiOutlinePencilSquare className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(p)}
                            aria-label="Delete"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 hover:bg-red-500/10"
                          >
                            <HiOutlineTrash className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {formTarget !== undefined && <ProductFormModal product={formTarget} onClose={() => setFormTarget(undefined)} />}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete this product?"
          message={`"${deleteTarget.name}" will be permanently removed, along with its images.`}
          confirmLabel="Delete"
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </AdminLayout>
  )
}
