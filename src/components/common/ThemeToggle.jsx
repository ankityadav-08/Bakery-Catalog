import { motion } from 'framer-motion'
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className={`relative flex h-9 w-16 items-center rounded-full border border-crust/10 dark:border-white/15
        bg-crust/5 dark:bg-white/10 px-1 transition-colors ${className}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white dark:bg-caramel shadow-soft"
        style={{ marginLeft: isDark ? '28px' : '0px' }}
      >
        {isDark ? (
          <HiOutlineMoon className="h-4 w-4 text-wheat" />
        ) : (
          <HiOutlineSun className="h-4 w-4 text-caramel" />
        )}
      </motion.span>
    </button>
  )
}
