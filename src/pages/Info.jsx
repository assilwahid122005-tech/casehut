import { Link } from 'react-router-dom'

// Placeholder content for the footer "Customer Service" pages. Edit the text to match your real policies.
const PAGES = {
  shipping: {
    title: 'Shipping Info',
    body: [
      'Orders ship within 1–2 business days.',
      'The cart shows free shipping eligibility on orders over $50. Shipping costs for smaller orders are not configured yet.',
      'Checkout is currently unavailable, so orders cannot be placed and tracking emails are not sent.',
    ],
  },
  returns: {
    title: 'Returns',
    body: [
      'Not happy? Return any case within 30 days of delivery for a refund.',
      'Cases should be unused and in their original packaging.',
      'To start a return, contact us at hello@casehut.com with your order number.',
    ],
  },
  'track-order': {
    title: 'Track Order',
    body: [
      'Your tracking link is emailed to you as soon as your order ships.',
      "Can't find it? Email hello@casehut.com with your order number and we'll help.",
    ],
  },
  'size-guide': {
    title: 'Size Guide',
    body: [
      'Our cases are precision-cut for all major phone models, with full access to ports and buttons.',
      'Check the model name in Settings → About on your phone, then pick the matching case.',
      'Not sure? Contact us and we will help you find the right fit.',
    ],
  },
}

export function Info({ page }) {
  const { title, body } = PAGES[page]
  return (
    <div className="pt-12 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">{title}</h1>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Link to="/contact" className="inline-block mt-8 text-indigo-600 font-semibold hover:underline">
          Questions? Contact us →
        </Link>
      </div>
    </div>
  )
}
