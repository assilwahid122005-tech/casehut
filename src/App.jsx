import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { Home } from './pages/Home'
import { ProductsPage } from './pages/Products'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Info } from './pages/Info'
import { NotFound } from './pages/NotFound'
import { CartDrawer } from './components/CartDrawer'

const TITLES = {
  '/': 'CaseHut - Premium Phone Cases',
  '/products': 'Products | CaseHut',
  '/about': 'About | CaseHut',
  '/contact': 'Contact | CaseHut',
  '/shipping': 'Shipping Info | CaseHut',
  '/returns': 'Returns | CaseHut',
  '/track-order': 'Track Order | CaseHut',
  '/size-guide': 'Size Guide | CaseHut',
}

// On route change: scroll to top and update the page title
function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = TITLES[pathname] || 'Page not found | CaseHut'
  }, [pathname])
  return null
}

const CART_KEY = 'casehut-cart'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

const navClass = ({ isActive }) =>
  `transition-colors font-semibold ${isActive ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [cart, setCart] = useState(loadCart) // [{ ...product, qty }]
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Keep the cart across page refreshes
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      /* storage unavailable - ignore */
    }
  }, [cart])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      return existing
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }]
    })
    setIsCartOpen(true)
  }

  const setQty = (id, qty) =>
    setCart((prev) => (qty < 1 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))))

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id))
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  const cartCount = cart.reduce((n, i) => n + i.qty, 0)
  const cartTotal = cart.reduce((t, i) => t + i.price * i.qty, 0)

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RouteEffects />
      <div className="min-h-screen">
        {/* NAVBAR - Top navigation bar */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform">
                CaseHut
              </Link>

              {/* Navigation links - hidden on mobile */}
              <div className="hidden md:flex items-center space-x-8">
                <NavLink to="/" end className={navClass}>Home</NavLink>
                <NavLink to="/products" className={navClass}>Products</NavLink>
                <NavLink to="/about" className={navClass}>About</NavLink>
                <NavLink to="/contact" className={navClass}>Contact</NavLink>
              </div>

              {/* Shopping cart icon and mobile menu button */}
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  className="relative p-2 text-gray-700 hover:text-indigo-600 transition-colors cursor-pointer hover:scale-110"
                  aria-label="Open cart"
                  onClick={() => setIsCartOpen(true)}
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    {cartCount}
                  </span>
                </button>

                {/* Mobile hamburger menu button */}
                <button
                  type="button"
                  className="md:hidden p-2 text-gray-700 hover:text-indigo-600 transition-colors cursor-pointer"
                  aria-label="Toggle menu"
                  aria-expanded={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* Mobile menu */}
            {isMobileMenuOpen && (
              <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-3">
                <Link to="/" className="block py-3 text-gray-700 hover:text-indigo-600 transition-colors font-semibold" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                <Link to="/products" className="block py-3 text-gray-700 hover:text-indigo-600 transition-colors font-semibold" onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
                <Link to="/about" className="block py-3 text-gray-700 hover:text-indigo-600 transition-colors font-semibold" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
                <Link to="/contact" className="block py-3 text-gray-700 hover:text-indigo-600 transition-colors font-semibold" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
              </div>
            )}
          </div>
        </nav>

        {/* MAIN CONTENT - All pages */}
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />
            <Route path="/products" element={<ProductsPage addToCart={addToCart} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/shipping" element={<Info page="shipping" />} />
            <Route path="/returns" element={<Info page="returns" />} />
            <Route path="/track-order" element={<Info page="track-order" />} />
            <Route path="/size-guide" element={<Info page="size-guide" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* CART SIDEBAR */}
        {isCartOpen && (
          <CartDrawer
            cart={cart}
            total={cartTotal}
            onClose={closeCart}
            onSetQty={setQty}
            onRemove={removeFromCart}
          />
        )}

        {/* FOOTER - Bottom section with links */}
        <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
              {/* Brand info */}
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-4">
                  CaseHut
                </h3>
                <p className="text-gray-400 mb-6">
                  Premium phone cases designed for those who demand style and protection.
                </p>
              </div>

              {/* Quick links */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-3">
                  <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                  <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors">Products</Link></li>
                  <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                  <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
                </ul>
              </div>

              {/* Customer service */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
                <ul className="space-y-3">
                  <li><Link to="/shipping" className="text-gray-400 hover:text-white transition-colors">Shipping Info</Link></li>
                  <li><Link to="/returns" className="text-gray-400 hover:text-white transition-colors">Returns</Link></li>
                  <li><Link to="/track-order" className="text-gray-400 hover:text-white transition-colors">Track Order</Link></li>
                  <li><Link to="/size-guide" className="text-gray-400 hover:text-white transition-colors">Size Guide</Link></li>
                </ul>
              </div>

              {/* Contact info */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
                <ul className="space-y-3">
                  <li className="text-gray-400">hello@casehut.com</li>
                  <li className="text-gray-400">+1 (555) 123-4567</li>
                  <li className="text-gray-400">San Francisco, CA</li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} CaseHut. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
