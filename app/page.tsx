import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Transform Your Business with AI-Powered Web Design & Digital Marketing
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              At DesignHub Studio, we combine creativity, data, and artificial intelligence to build websites and campaigns that convert 3× faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                🚀 Get a Free Demo
              </Link>
              <Link 
                href="/contact" 
                className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                📊 Request Your Free AI Marketing Audit
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From intelligent website design to automated marketing — we help startups and businesses grow faster with our AI-first approach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🖥️</div>
              <h3 className="text-xl font-bold mb-3">AI Web Design & Development</h3>
              <p className="text-gray-600 mb-4">
                We create sleek, responsive, SEO-ready websites using AI tools that reduce delivery time by 40% and improve engagement.
              </p>
              <p className="text-sm text-gray-500">
                Keywords: ai website design india, responsive web design
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-3">Branding & Visual Design</h3>
              <p className="text-gray-600 mb-4">
                Build a powerful identity with our branding packages — logos, color systems, and social media creatives that tell your story.
              </p>
              <p className="text-sm text-gray-500">
                Keywords: brand design warangal, logo design agency
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-bold mb-3">AI Digital Marketing & SEO</h3>
              <p className="text-gray-600 mb-4">
                Smarter ads, stronger visibility. We use AI-driven analytics to optimize campaigns and content for higher ROI.
              </p>
              <p className="text-sm text-gray-500">
                Keywords: digital marketing warangal, AI SEO agency
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-xl font-bold mb-3">Automation & CRM Setup</h3>
              <p className="text-gray-600 mb-4">
                Integrate AI tools, chatbots, and CRM to automate leads, follow-ups, and conversions.
              </p>
              <p className="text-sm text-gray-500">
                Keywords: marketing automation for small business
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Businesses Trust Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <div className="text-3xl">🚀</div>
              <div>
                <h3 className="text-xl font-bold mb-2">AI-Powered Efficiency</h3>
                <p className="text-gray-600">Faster delivery, smarter insights.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-3xl">🎯</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Data-Driven Marketing</h3>
                <p className="text-gray-600">Every campaign is backed by analytics.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-3xl">💻</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Modern, Responsive Design</h3>
                <p className="text-gray-600">Perfect across all devices.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-3xl">🤝</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Transparent Communication</h3>
                <p className="text-gray-600">Real humans + AI systems working together.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-3xl">💰</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Affordable Global Quality</h3>
                <p className="text-gray-600">Agency-level quality, Warangal pricing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Work Speaks for Itself</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">Project 1</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">AI Website for Real Estate Company</h3>
                <p className="text-gray-600">Modern, responsive design with AI-powered property search</p>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">Project 2</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Brand Identity for Tech Startup</h3>
                <p className="text-gray-600">Complete branding package with logo and visual system</p>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">Project 3</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Digital Ad Campaign for E-Commerce Growth</h3>
                <p className="text-gray-600">AI-optimized campaigns that increased conversions by 3×</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/portfolio" 
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
            >
              See All Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex mb-4">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-gray-700 mb-4">
                "They built our entire website using AI design tools — fast, affordable, and visually stunning!"
              </p>
              <p className="font-semibold">— Client from Dubai</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex mb-4">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-gray-700 mb-4">
                "Our Google Ads CTR increased by 2.8× within a month. Highly professional team."
              </p>
              <p className="font-semibold">— Marketing Director, USA</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Build Your AI-Powered Digital Presence?</h2>
          <p className="text-xl mb-8">Let's design your success — starting today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Schedule a Free Consultation
            </Link>
            <Link 
              href="/contact" 
              className="bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold border-2 border-white hover:bg-blue-800 transition-colors"
            >
              Get My Free Audit Report
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
