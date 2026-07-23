import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { GiWheat } from 'react-icons/gi'
import ThemeToggle from '../common/ThemeToggle'

const NAV_LINKS = [
  { label: 'Menu', href: '#catalog' },
  { label: 'About', href: '#about' },
  { label: 'Visit', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href) => {
    setOpen(false)
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 100)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 transition-all duration-300 ${
          scrolled ? 'glass-strong shadow-glass py-2 mx-4' : 'bg-transparent py-2 mx-4 sm:mx-6'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 group">
          <GiWheat className="h-7 w-7 text-caramel-dark dark:text-wheat transition-transform group-hover:rotate-12 duration-500" />
          <span className="font-display text-xl font-semibold tracking-tight text-cocoa-600 dark:text-flour">
            Crust <span className="italic text-caramel dark:text-wheat">&</span> Crumb
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="text-sm font-medium text-crust/70 dark:text-flour/70 hover:text-caramel-dark dark:hover:text-wheat transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-wheat transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <Link to="/admin/login" className="btn-secondary !py-2 !px-4 text-xs">
            Admin
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className="text-cocoa-600 dark:text-flour">
            {open ? <HiXMark className="h-7 w-7" /> : <HiBars3 className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-strong mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-4 shadow-glass md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="rounded-xl px-4 py-3 text-left text-sm font-medium text-crust/80 dark:text-flour/80 hover:bg-caramel/5 dark:hover:bg-wheat/10"
              >
                {link.label}
              </button>
            ))}
            <Link
              to="/admin/login"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-left text-sm font-medium text-caramel-dark dark:text-wheat"
            >
              Admin Login
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
