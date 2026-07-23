import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  HiOutlineSquares2X2,
  HiOutlineCube,
  HiOutlineArrowRightOnRectangle,
  HiOutlineGlobeAlt,
  HiOutlineMapPin,
} from 'react-icons/hi2'
import { GiWheat } from 'react-icons/gi'
import { useAuth } from '../../context/AuthContext'
import ThemeToggle from '../common/ThemeToggle'

const LINKS = [
  { to: '/admin/dashboard', label: 'Overview', icon: HiOutlineSquares2X2 },
  { to: '/admin/products', label: 'Products', icon: HiOutlineCube },
  { to: '/admin/settings', label: 'Shop & Location', icon: HiOutlineMapPin },
]

export default function AdminLayout({ children, title, actions }) {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = async () => {
    await logout()
    toast.success('Signed out')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-flour/50 dark:bg-oven">
      <div className="flex">
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:h-screen lg:sticky lg:top-0 border-r border-crust/10 dark:border-white/10 bg-cream dark:bg-cocoa-700 p-6">
          <Link to="/" className="flex items-center gap-2 mb-10">
            <GiWheat className="h-7 w-7 text-caramel-dark dark:text-wheat" />
            <span className="font-display text-xl font-semibold text-cocoa-600 dark:text-flour">Crust & Crumb</span>
          </Link>

          <nav className="flex flex-col gap-1">
            {LINKS.map((link) => {
              const active = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active ? 'bg-caramel text-cream shadow-soft' : 'text-crust/60 dark:text-flour/60 hover:bg-caramel/10'
                  }`}
                >
                  <link.icon className="h-5 w-5" /> {link.label}
                </Link>
              )
            })}
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-crust/60 dark:text-flour/60 hover:bg-caramel/10"
            >
              <HiOutlineGlobeAlt className="h-5 w-5" /> View Site
            </a>
          </nav>

          <div className="mt-auto pt-6 border-t border-crust/10 dark:border-white/10">
            <p className="truncate text-xs text-crust/40 dark:text-flour/40 mb-3">{user?.email}</p>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-500/10"
            >
              <HiOutlineArrowRightOnRectangle className="h-5 w-5" /> Sign Out
            </button>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-crust/10 dark:border-white/10 bg-cream/90 dark:bg-cocoa-700/90 backdrop-blur-md px-6 py-4">
            <h1 className="font-display text-2xl text-crust dark:text-flour">{title}</h1>
            <div className="flex items-center gap-3">
              {actions}
              <ThemeToggle className="hidden sm:flex" />
            </div>
          </header>

          <div className="p-6">{children}</div>

          <nav className="fixed bottom-0 inset-x-0 z-30 flex lg:hidden justify-around border-t border-crust/10 dark:border-white/10 bg-cream/95 dark:bg-cocoa-700/95 backdrop-blur-md py-3">
            {LINKS.map((link) => {
              const active = location.pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex flex-col items-center gap-1 text-xs ${
                    active ? 'text-caramel-dark dark:text-wheat' : 'text-crust/50 dark:text-flour/50'
                  }`}
                >
                  <link.icon className="h-5 w-5" /> {link.label}
                </Link>
              )
            })}
            <button onClick={handleLogout} className="flex flex-col items-center gap-1 text-xs text-red-500">
              <HiOutlineArrowRightOnRectangle className="h-5 w-5" /> Sign Out
            </button>
          </nav>
          <div className="h-16 lg:hidden" />
        </main>
      </div>
    </div>
  )
}
