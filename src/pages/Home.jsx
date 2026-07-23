import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/home/Hero'
import AboutSection from '../components/home/AboutSection'
import ContactSection from '../components/home/ContactSection'
import ProductGrid from '../components/products/ProductGrid'
import ProductModal from '../components/products/ProductModal'
import SearchBar from '../components/products/SearchBar'
import CategoryFilter from '../components/products/CategoryFilter'
import { useProducts } from '../hooks/useProducts'
import { CATEGORIES } from '../data/categories'

export default function Home() {
  const { products, loading } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name?.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || p.category === category
      return matchesSearch && matchesCategory
    })
  }, [products, search, category])

  const availableCategories = useMemo(() => {
    const fromData = new Set(products.map((p) => p.category).filter(Boolean))
    CATEGORIES.forEach((c) => fromData.add(c))
    return Array.from(fromData)
  }, [products])

  return (
    <>
      <Hero productCount={products.length} />

      <section id="catalog" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center max-w-xl mx-auto"
          >
            <p className="section-eyebrow mb-4">The Menu</p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-cocoa-600 dark:text-flour">
              Everything we bake, in one place.
            </h2>
          </motion.div>

          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="mb-10">
            <CategoryFilter categories={availableCategories} active={category} onChange={setCategory} />
          </div>

          <ProductGrid products={filtered} loading={loading} onView={setSelected} />
        </div>
      </section>

      <AboutSection />
      <ContactSection />

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
