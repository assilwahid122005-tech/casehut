import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Zap, Heart, Palette, Smartphone, Leaf, Award } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'

export function Home({ addToCart }) {
  return (
    <div>
      {/* HERO SECTION - Main banner at the top */}
      <section className="pt-8 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge showing new collection */}
            <span className="inline-block px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold mb-8 shadow-lg shadow-indigo-500/30">
              ✨ New Collection 2026
            </span>
            
            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              Protect Your
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                {' '}Phone
              </span>
              <br />In Style
            </h1>
            
            {/* Description text */}
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Premium phone cases designed for maximum protection and stunning aesthetics. 
              Express yourself with our curated collection of designer cases.
            </p>
            
            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link 
                to="/products"
                className="px-10 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-full font-bold shadow-xl shadow-purple-500/40 flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer hover:shadow-2xl hover:shadow-purple-500/50"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link 
                to="/products"
                className="px-10 py-4 bg-white text-gray-900 rounded-full font-bold border-2 border-gray-200 hover:border-purple-400 transition-all hover:scale-105 transition-transform cursor-pointer shadow-lg"
              >
                View Catalog
              </Link>
            </div>
          </div>

          {/* Feature highlights - 3 boxes showing benefits */}
          <div className="mt-24 grid sm:grid-cols-3 gap-6">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl shadow-indigo-500/10 text-center hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-indigo-500/30">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Military Grade</h3>
              <p className="text-gray-600 text-sm">Drop protection tested</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl shadow-purple-500/10 text-center hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-purple-500/30">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Fast Shipping</h3>
              <p className="text-gray-600 text-sm">Free delivery over $50</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl shadow-pink-500/10 text-center hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300 hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-pink-500/30">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">100% Satisfaction</h3>
              <p className="text-gray-600 text-sm">30-day returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION - Why choose us */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
              Why Choose <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">CaseHut</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine style, protection, and sustainability in every case we create
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-pink-500/30 group-hover:scale-110 transition-transform">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Unique Designs</h3>
              <p className="text-gray-600">From minimalist to artistic, find cases that match your personality</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Perfect Fit</h3>
              <p className="text-gray-600">Precision-cut for all major phone models with full access to ports</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Eco-Friendly</h3>
              <p className="text-gray-600">Sustainable materials that protect your phone and the planet</p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Quality</h3>
              <p className="text-gray-600">Handcrafted with attention to detail and lasting durability</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION - Display all phone cases */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
              Our <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Collection</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium phone cases
            </p>
          </div>

          {/* Product grid - shows all products */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>

          {/* View all button */}
          <div className="text-center mt-16">
            <Link to="/products" className="px-12 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-bold border-2 border-transparent hover:border-indigo-400 transition-all shadow-xl shadow-indigo-500/30 inline-block cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/40">
              View All Products 
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
