import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream dark:bg-oven px-6 text-center">
      <p className="font-display text-7xl text-wheat">404</p>
      <h1 className="mt-4 font-display text-2xl text-cocoa-600 dark:text-flour">Page not found</h1>
      <p className="mt-2 text-crust/50 dark:text-flour/50">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  )
}
