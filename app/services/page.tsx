import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services - AI Web Design, Digital Marketing, Branding | DesignHub Studio",
  description: "Explore our AI-powered services: web design, digital marketing, branding, SEO, and automation solutions for businesses in India and globally.",
  keywords: "ai web design, digital marketing, branding, seo, automation, ai website design india",
};

export default function Services() {
  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
              Comprehensive digital solutions powered by AI and driven by results
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="text-6xl mb-6">🖥️</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">AI Website Design & Development</h2>
                <p className="text-lg text-gray-700 mb-4">
                  We build fast, responsive, and SEO-optimized websites using modern frameworks and AI-assisted workflows.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                  <strong>Tools:</strong> Framer, Webflow, WordPress, Figma + AI
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  <strong>Deliverables:</strong> Landing pages, portfolios, business sites, and e-commerce platforms
                </p>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-bold text-xl mb-3">What You Get:</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ Mobile-responsive design</li>
                    <li>✓ SEO-optimized structure</li>
                    <li>✓ Fast loading times</li>
                    <li>✓ Modern UI/UX design</li>
                    <li>✓ AI-powered content suggestions</li>
                    <li>✓ 40% faster delivery time</li>
                  </ul>
                </div>
              </div>
              <div className="md:w-1/2">
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg p-12 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Website Design</h3>
                  <p className="text-xl">Powered by AI</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
              <div className="md:w-1/2">
                <div className="text-6xl mb-6">🎨</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Branding & Visual Identity</h2>
                <p className="text-lg text-gray-700 mb-4">
                  We craft meaningful visual brands — from logos to complete identity systems.
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  <strong>Includes:</strong> Logo, brand color palette, typography, brand guide, social templates
                </p>
                <div className="bg-purple-50 p-6 rounded-lg">
                  <h3 className="font-bold text-xl mb-3">Branding Package Includes:</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ Custom logo design</li>
                    <li>✓ Brand color palette</li>
                    <li>✓ Typography system</li>
                    <li>✓ Brand style guide</li>
                    <li>✓ Social media templates</li>
                    <li>✓ Business card designs</li>
                    <li>✓ Email signature templates</li>
                  </ul>
                </div>
              </div>
              <div className="md:w-1/2">
                <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg p-12 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Brand Identity</h3>
                  <p className="text-xl">Tell Your Story</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="text-6xl mb-6">📈</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">AI Digital Marketing & SEO</h2>
                <p className="text-lg text-gray-700 mb-4">
                  Grow your traffic and revenue with AI-driven campaign analysis, keyword automation, and smart retargeting.
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  <strong>Platforms:</strong> Google Ads, Meta Ads, LinkedIn Campaigns
                </p>
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="font-bold text-xl mb-3">Marketing Services:</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ SEO optimization & keyword research</li>
                    <li>✓ Google Ads campaign management</li>
                    <li>✓ Social media advertising</li>
                    <li>✓ Content marketing strategy</li>
                    <li>✓ AI-powered analytics & reporting</li>
                    <li>✓ Conversion rate optimization</li>
                    <li>✓ Email marketing campaigns</li>
                  </ul>
                </div>
              </div>
              <div className="md:w-1/2">
                <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-lg p-12 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Digital Marketing</h3>
                  <p className="text-xl">AI-Driven Results</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
              <div className="md:w-1/2">
                <div className="text-6xl mb-6">⚙️</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">Automation & CRM</h2>
                <p className="text-lg text-gray-700 mb-4">
                  Automate lead management, follow-ups, and analytics using Chatbots + CRM systems (HubSpot, Notion, or custom AI tools).
                </p>
                <div className="bg-orange-50 p-6 rounded-lg">
                  <h3 className="font-bold text-xl mb-3">Automation Solutions:</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ AI chatbot integration</li>
                    <li>✓ CRM setup & customization</li>
                    <li>✓ Email automation workflows</li>
                    <li>✓ Lead scoring & nurturing</li>
                    <li>✓ Sales pipeline automation</li>
                    <li>✓ Customer support automation</li>
                    <li>✓ Analytics dashboard setup</li>
                  </ul>
                </div>
              </div>
              <div className="md:w-1/2">
                <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg p-12 text-white text-center">
                  <h3 className="text-3xl font-bold mb-4">Automation</h3>
                  <p className="text-xl">Work Smarter</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach that delivers results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h3 className="text-xl font-bold mb-3">Discovery</h3>
              <p className="text-gray-600">
                We learn about your business, goals, and target audience
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h3 className="text-xl font-bold mb-3">Strategy</h3>
              <p className="text-gray-600">
                We develop a data-driven plan tailored to your needs
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h3 className="text-xl font-bold mb-3">Execution</h3>
              <p className="text-gray-600">
                Our team brings your vision to life with AI-powered tools
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">4️⃣</div>
              <h3 className="text-xl font-bold mb-3">Optimization</h3>
              <p className="text-gray-600">
                We continuously monitor and improve performance
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Let's discuss which services are right for your business.</p>
          <Link 
            href="/contact" 
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Request a Free Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
