export function About() {
  return (
    <div className="pt-12 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About CaseHut</h1>
        <p className="text-gray-600 mb-12">Learn more about our mission and values.</p>

        {/* About content sections */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Our Story */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              CaseHut was founded in 2020 with a simple mission: to create phone cases that don't just protect your device, but express your personality. 
              We believe that your phone case should be as unique as you are.
            </p>
          </div>

          {/* Our Mission */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To provide premium quality phone cases that combine style, protection, and sustainability. 
              We're committed to using eco-friendly materials and supporting ethical manufacturing practices.
            </p>
          </div>

          {/* Our Values */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h2>
            <ul className="text-gray-600 space-y-2">
              <li>• Quality above all else</li>
              <li>• Sustainable and eco-friendly</li>
              <li>• Customer satisfaction guaranteed</li>
              <li>• Innovation in design</li>
            </ul>
          </div>

          {/* Our Team */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-gray-600 leading-relaxed">
              Our team consists of passionate designers, engineers, and customer service professionals 
              who are dedicated to bringing you the best phone case experience possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
