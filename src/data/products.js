// Single source of truth for products (used by Home and Products pages).
// `image: null` means "no photo yet" -> a colored case illustration is drawn instead.
export const products = [
  { id: 1, name: 'Midnight Black', price: 29.99, image: '/images/case-chanel.jpg', colors: ['#1f2937', '#111827'], rating: 4.9, reviews: 128, badge: 'Best Seller' },
  { id: 2, name: 'Ocean Blue', price: 34.99, image: null, colors: ['#3b82f6', '#0891b2'], rating: 4.8, reviews: 95, badge: 'New' },
  { id: 3, name: 'Rose Gold', price: 39.99, image: null, colors: ['#f472b6', '#f43f5e'], rating: 4.7, reviews: 76, badge: null },
  { id: 4, name: 'Forest Green', price: 32.99, image: null, colors: ['#16a34a', '#047857'], rating: 4.8, reviews: 89, badge: 'Eco' },
  { id: 5, name: 'Sunset Orange', price: 29.99, image: null, colors: ['#f97316', '#ef4444'], rating: 4.6, reviews: 64, badge: null },
  { id: 6, name: 'Lavender Dream', price: 36.99, image: null, colors: ['#c084fc', '#8b5cf6'], rating: 4.9, reviews: 112, badge: 'Popular' },
  { id: 7, name: 'Chanel Edition', price: 49.99, image: '/images/white-chanel.jpg', colors: ['#fbbf24', '#eab308'], rating: 5.0, reviews: 45, badge: 'Premium' },
]

export const FREE_SHIPPING_THRESHOLD = 50
