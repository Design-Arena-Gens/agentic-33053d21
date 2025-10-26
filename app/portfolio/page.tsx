import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio - Our Work | DesignHub Studio",
  description: "Explore our web design projects in India and branding portfolio. See how we've helped businesses grow with AI-powered digital solutions.",
  keywords: "web design projects india, branding portfolio agency, digital marketing case studies",
};

export default function Portfolio() {
  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
              Real projects, real results. See how we've helped businesses transform their digital presence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white text-3xl font-bold">Real Estate</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">AI Website for Real Estate Company</h3>
                <p className="text-gray-600 mb-4">
                  Modern, responsive design with AI-powered property search and virtual tours. Increased lead generation by 240%.
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mr-2">Web Design</span>
                  <span className="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">AI Integration</span>
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Results:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ +240% increase in leads</li>
                    <li>✓ 3× faster page load times</li>
                    <li>✓ 85% mobile traffic engagement</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                <span className="text-white text-3xl font-bold">Tech Startup</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Brand Identity for Tech Startup</h3>
                <p className="text-gray-600 mb-4">
                  Complete branding package including logo, visual identity system, and marketing materials for a SaaS startup.
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full mr-2">Branding</span>
                  <span className="inline-block bg-pink-100 text-pink-800 text-sm px-3 py-1 rounded-full">Design</span>
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Deliverables:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ Custom logo design</li>
                    <li>✓ Brand style guide</li>
                    <li>✓ Social media templates</li>
                    <li>✓ Marketing collateral</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <span className="text-white text-3xl font-bold">E-Commerce</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Digital Ad Campaign for E-Commerce Growth</h3>
                <p className="text-gray-600 mb-4">
                  AI-optimized Google and Meta ad campaigns that increased conversions by 3× and reduced cost per acquisition by 45%.
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full mr-2">Marketing</span>
                  <span className="inline-block bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full">SEO</span>
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Results:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ 3× increase in conversions</li>
                    <li>✓ 45% lower cost per acquisition</li>
                    <li>✓ 2.8× higher CTR</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                <span className="text-white text-3xl font-bold">Restaurant</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Restaurant Website & Online Ordering</h3>
                <p className="text-gray-600 mb-4">
                  Beautiful, mobile-first website with integrated online ordering system and AI-powered menu recommendations.
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full mr-2">Web Design</span>
                  <span className="inline-block bg-orange-100 text-orange-800 text-sm px-3 py-1 rounded-full">E-Commerce</span>
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Results:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ 180% increase in online orders</li>
                    <li>✓ 92% mobile user satisfaction</li>
                    <li>✓ 35% higher average order value</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center">
                <span className="text-white text-3xl font-bold">Healthcare</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Healthcare Clinic Digital Presence</h3>
                <p className="text-gray-600 mb-4">
                  Professional website with appointment booking system, patient portal, and local SEO optimization.
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-indigo-100 text-indigo-800 text-sm px-3 py-1 rounded-full mr-2">Web Design</span>
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">SEO</span>
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Results:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ 300% increase in online bookings</li>
                    <li>✓ #1 local search ranking</li>
                    <li>✓ 65% reduction in phone inquiries</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div className="h-64 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                <span className="text-white text-3xl font-bold">Education</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">Online Learning Platform</h3>
                <p className="text-gray-600 mb-4">
                  Complete e-learning platform with course management, student portal, and AI-powered learning recommendations.
                </p>
                <div className="mb-4">
                  <span className="inline-block bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full mr-2">Web App</span>
                  <span className="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">AI Integration</span>
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-bold mb-2">Results:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>✓ 500+ active students</li>
                    <li>✓ 95% course completion rate</li>
                    <li>✓ 4.8/5 user satisfaction</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Client Success Stories</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">240%</div>
              <p className="text-xl font-semibold mb-2">Increase in Leads</p>
              <p className="text-gray-600">Real Estate Client</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">3×</div>
              <p className="text-xl font-semibold mb-2">Higher Conversions</p>
              <p className="text-gray-600">E-Commerce Client</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-5xl font-bold text-purple-600 mb-2">2.8×</div>
              <p className="text-xl font-semibold mb-2">Better CTR</p>
              <p className="text-gray-600">Marketing Campaign</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Want Similar Results?</h2>
          <p className="text-xl mb-8">Let's talk about your project and how we can help you achieve your goals.</p>
          <Link 
            href="/contact" 
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </main>
  );
}
