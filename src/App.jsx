import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ProtectedRoute from './components/layout/ProtectedRoute'
import Home from './pages/Home'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminProducts from './pages/AdminProducts'
import AdminSettings from './pages/AdminSettings'
import NotFound from './pages/NotFound'

function PageWrapper({ children }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  )
}

function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { borderRadius: '12px', background: '#3B2621', color: '#FFF8EF', fontSize: '14px' },
          success: { iconTheme: { primary: '#E8B84B', secondary: '#3B2621' } },
        }}
      />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <SiteLayout>
                  <Home />
                </SiteLayout>
              </PageWrapper>
            }
          />
          <Route
            path="/admin/login"
            element={
              <PageWrapper>
                <AdminLogin />
              </PageWrapper>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <PageWrapper>
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              </PageWrapper>
            }
          />
          <Route
            path="/admin/products"
            element={
              <PageWrapper>
                <ProtectedRoute>
                  <AdminProducts />
                </ProtectedRoute>
              </PageWrapper>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <PageWrapper>
                <ProtectedRoute>
                  <AdminSettings />
                </ProtectedRoute>
              </PageWrapper>
            }
          />
          <Route
            path="*"
            element={
              <PageWrapper>
                {isAdminRoute ? <NotFound /> : <SiteLayout><NotFound /></SiteLayout>}
              </PageWrapper>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  )
}
