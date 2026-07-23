export default function CategoryFilter({ categories, active, onChange }) {
  const options = ['All', ...categories]

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {options.map((cat) => {
        const isActive = active === cat
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
              isActive
                ? 'border-caramel bg-caramel text-cream shadow-soft'
                : 'border-crust/15 dark:border-white/15 text-crust/60 dark:text-flour/60 hover:border-wheat hover:text-caramel-dark dark:hover:text-wheat'
            }`}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}
