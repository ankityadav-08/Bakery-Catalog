import { HiOutlineMagnifyingGlass, HiOutlineXMark } from 'react-icons/hi2'

export default function SearchBar({ value, onChange, placeholder = 'Search the menu…' }) {
  return (
    <div className="relative flex-1">
      <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-crust/35 dark:text-flour/35" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-11 pr-10"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-crust/35 dark:text-flour/35 hover:text-crust dark:hover:text-flour"
        >
          <HiOutlineXMark className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
