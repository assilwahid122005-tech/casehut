import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="py-32 px-4 text-center">
      <h1 className="text-6xl font-extrabold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">We couldn't find that page.</p>
      <Link to="/" className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-bold hover:scale-105 transition-transform inline-block">
        Back to home
      </Link>
    </div>
  )
}
