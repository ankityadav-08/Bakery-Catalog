import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineCube, HiOutlineCheckCircle, HiOutlineXCircle, HiOutlinePlusCircle } from 'react-icons/hi2'
import AdminLayout from '../components/layout/AdminLayout'
import StatCard from '../components/common/StatCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { useProducts } from '../hooks/useProducts'
import { formatPrice } from '../utils/formatPrice'

export default function AdminDashboard() {
  const { products, loading } = useProducts()

  const stats = useMemo(() => {
    const inStock = products.filter((p) => Number(p.quantity) > 0 && p.availability !== false)
    const outOfStock = products.filter((p) => !(Number(p.quantity) > 0 && p.availability !== false))
    const totalValue = products.reduce((sum, p) => sum + (Number(p.price) || 0) * (Number(p.quantity) || 0), 0)
    return { total: products.length, inStock: inStock.length, outOfStock: outOfStock.length, totalValue }
  }, [products])

  const recent = products.slice(0, 5)

  return (
    <AdminLayout
      title="Overview"
      actions={
        <Link to="/admin/products?new=1" className="btn-primary !py-2 !px-4 text-xs">
          <HiOutlinePlusCircle className="h-4 w-4" /> Add Product
        </Link>
      }
    >
      {loading ? (
        <LoadingSpinner size="lg" label="Loading dashboard…" />
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={HiOutlineCube} label="Total Products" value={stats.total} accent="caramel" delay={0} />
            <StatCard icon={HiOutlineCheckCircle} label="In Stock" value={stats.inStock} accent="gold" delay={0.05} />
            <StatCard icon={HiOutlineXCircle} label="Out of Stock" value={stats.outOfStock} accent="red" delay={0.1} />
            <StatCard icon={HiOutlineCube} label="Inventory Value" value={formatPrice(stats.totalValue)} accent="caramel" delay={0.15} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card-surface mt-8 p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg text-cocoa-600 dark:text-flour">Recently Added</h2>
              <Link to="/admin/products" className="text-sm font-medium text-caramel-dark dark:text-wheat hover:underline">
                View all
              </Link>
            </div>

            {recent.length === 0 ? (
              <p className="text-sm text-crust/50 dark:text-flour/50">
                No products yet — add your first one to get started.
              </p>
            ) : (
              <div className="divide-y divide-crust/5 dark:divide-white/5">
                {recent.map((p) => (
                  <div key={p.id} className="flex items-center gap-4 py-3">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-flour dark:bg-cocoa-900/40">
                      {p.images?.[0]?.url && <img src={p.images[0].url} alt={p.name} className="h-full w-full object-cover" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-crust dark:text-flour">{p.name}</p>
                      <p className="text-xs text-crust/45 dark:text-flour/45">{p.category || 'Uncategorized'}</p>
                    </div>
                    <p className="text-sm font-semibold text-caramel-dark dark:text-wheat">{formatPrice(p.price)}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AdminLayout>
  )
}
