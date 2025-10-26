import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - DesignHub Studio | AI Marketing Team Warangal",
  description: "Founded in Warangal, DesignHub Studio helps businesses grow using creative design and artificial intelligence. Learn about our digital marketing company in India.",
  keywords: "about digital marketing company india, ai marketing team warangal",
};

export default function About() {
  return (
    <main>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              We're a New-Gen Digital Studio Blending AI, Design, and Strategy
            </h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              Founded in Warangal, DesignHub Studio helps businesses grow using creative design and artificial intelligence.
            </p>
            
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              Our team of designers, developers, and marketers work together to deliver intelligent, high-performing websites and campaigns that turn clicks into customers.
            </p>
            
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              We believe in blending human creativity with machine intelligence to create measurable, scalable growth for our clients.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To empower businesses with AI-driven digital solutions that deliver real, measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Innovation First</h3>
              <p className="text-gray-600">
                We stay ahead of the curve by leveraging the latest AI technologies and design trends to give our clients a competitive edge.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-4">Client Success</h3>
              <p className="text-gray-600">
                Your success is our success. We measure our performance by the growth and results we deliver to your business.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-2xl font-bold mb-4">Creative Excellence</h3>
              <p className="text-gray-600">
                We combine data-driven insights with creative brilliance to produce work that not only looks great but performs exceptionally.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose DesignHub Studio?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Global Quality, Local Pricing</h3>
              <p className="text-gray-600 mb-6">
                Based in Warangal, we offer world-class digital services at prices that make sense for growing businesses. You get the expertise of a top-tier agency without the premium price tag.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">AI-Powered Workflows</h3>
              <p className="text-gray-600 mb-6">
                We leverage artificial intelligence to streamline our processes, reduce delivery times, and provide deeper insights into your campaigns and website performance.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Full-Service Solutions</h3>
              <p className="text-gray-600 mb-6">
                From initial strategy to final deployment, we handle everything. Web design, branding, marketing, automation - all under one roof.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Proven Track Record</h3>
              <p className="text-gray-600 mb-6">
                Our clients have seen 3× increases in conversions, 2.8× improvements in ad performance, and significant growth in their online presence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Work With Us?</h2>
          <p className="text-xl mb-8">Let's discuss how we can help your business grow.</p>
          <a 
            href="/contact" 
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}
