import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-gray-200 py-20">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Revolutionize Your Finances
              </h1>
              <p className="text-lg text-gray-100 mb-6">
                Secure, Fast, Simple Fintech Solutions
              </p>
              <a
                href="/signup"
                className="bg-accent text-white px-6 py-3 rounded-lg text-lg hover:bg-green-600"
              >
                Get Started
              </a>
            </div>
            <div className="md:w-1/2 mt-8 md:mt-0">
              <div className="bg-gray-300 h-80 w-full rounded-lg flex items-center justify-center">
                {/* Placeholder for Hero Image */}
                <span className="text-gray-500">Hero Image</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Secure Banking', desc: 'Bank-grade encryption for your peace of mind.' },
                { title: 'Fast Payments', desc: 'Instant transfers with zero fees.' },
                { title: 'Smart Investments', desc: 'Grow your wealth with AI-driven insights.' },
              ].map((feature, index) => (
                <div key={index} className="border rounded-lg p-6 text-center">
                  <div className="h-12 w-12 mx-auto mb-4 bg-gray-200 rounded-full"></div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>
            <div className="flex overflow-x-auto space-x-4">
              {[
                { quote: 'Transformed my financial management!', author: 'Jane D., CFO' },
                { quote: 'Fast and secure, highly recommend.', author: 'John S., Entrepreneur' },
                { quote: 'Best fintech platform I’ve used.', author: 'Emma R., Investor' },
              ].map((testimonial, index) => (
                <div key={index} className="min-w-[300px] bg-white p-6 rounded-lg">
                  <p className="italic text-gray-600 mb-4">"{testimonial.quote}"</p>
                  <p className="font-semibold">{testimonial.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-12 bg-primary text-white text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-4">Join 1M+ Users Today</h2>
            <a
              href="/signup"
              className="bg-accent text-white px-6 py-3 rounded-lg text-lg hover:bg-green-600"
            >
              Sign Up Now
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;