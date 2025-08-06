import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockData';
import type { Page } from '../App';

interface HomePageProps {
  onNavigate: (page: Page, product?: any) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    
    // Animate in after component mounts
    setTimeout(() => setIsVisible(true), 100);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(circle at ${50 + scrollY * 0.02}% ${50 + scrollY * 0.01}%, #0066FF 0%, transparent 50%)`,
              transform: `translateY(${scrollY * 0.5}px)`
            }}
          />
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              background: `radial-gradient(circle at ${30 - scrollY * 0.01}% ${70 - scrollY * 0.02}%, #FF0080 0%, transparent 50%)`,
              transform: `translateY(${scrollY * -0.3}px)`
            }}
          />
        </div>

        {/* Hero Content */}
        <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Tech That
            <span className="block bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-transparent">
              Inspires
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover cutting-edge technology that pushes boundaries and redefines possibilities
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group bg-gradient-to-r from-blue-600 to-pink-500 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center">
              Shop Collection
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="group border-2 border-white/30 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 hover:bg-white hover:text-gray-900 flex items-center">
              <Play className="mr-2 w-5 h-5" />
              Watch Story
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Handpicked innovations that represent the future of technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockProducts.slice(0, 6).map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard 
                product={product} 
                onProductClick={(product) => onNavigate('product', product)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Story Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-blue-50 to-pink-50"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Innovation
                <span className="block text-blue-600">Meets Design</span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Every product in our collection represents a perfect fusion of cutting-edge technology 
                and thoughtful design. We believe that the future should not only be functional 
                but beautiful.
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">500K+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-500">99%</div>
                  <div className="text-gray-600">Satisfaction Rate</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div 
                className="bg-gradient-to-br from-blue-100 to-pink-100 rounded-2xl p-8 transform hover:scale-105 transition-transform duration-500"
                style={{ transform: `translateY(${scrollY * -0.1}px)` }}
              >
                <div className="aspect-square bg-gradient-to-br from-blue-600 to-pink-500 rounded-xl mb-6"></div>
                <h3 className="text-2xl font-bold mb-4">Premium Quality</h3>
                <p className="text-gray-600">Each product undergoes rigorous testing to ensure it meets our highest standards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Stay In The Loop
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be the first to know about new arrivals, exclusive offers, and tech insights
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex rounded-lg overflow-hidden bg-white">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 text-gray-900 focus:outline-none"
              />
              <button className="bg-gradient-to-r from-blue-600 to-pink-500 px-8 py-4 font-medium hover:opacity-90 transition-opacity duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;