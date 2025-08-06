import React, { useState, useRef } from 'react';
import { ArrowLeft, Heart, Share2, Star, Plus, Minus, ShoppingCart, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockData';
import type { Page } from '../App';

interface ProductPageProps {
  product: any;
  onNavigate: (page: Page, product?: any) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ product, onNavigate }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [is3DView, setIs3DView] = useState(false);
  const { addItem } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);

  if (!product) {
    return (
      <div className="pt-16 p-8 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <button 
          onClick={() => onNavigate('home')}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    // Cart animation effect
    const button = document.querySelector('.add-to-cart-btn');
    if (button) {
      button.classList.add('animate-pulse');
      setTimeout(() => {
        button.classList.remove('animate-pulse');
      }, 500);
    }
  };

  const relatedProducts = mockProducts.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Back Button */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Products
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div 
              ref={imageRef}
              className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden cursor-zoom-in"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              {is3DView ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-pink-50">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-pink-500 rounded-lg mx-auto mb-4 animate-spin-slow"></div>
                    <p className="text-gray-600">3D Model View</p>
                    <p className="text-sm text-gray-500">Click and drag to rotate</p>
                  </div>
                </div>
              ) : (
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    isZoomed ? 'scale-150' : 'scale-100'
                  }`}
                />
              )}
              
              {/* 3D Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIs3DView(!is3DView);
                }}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg hover:bg-white transition-colors duration-200"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="flex space-x-4">
              {product.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 bg-gray-100 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                    selectedImage === index 
                      ? 'border-blue-600 ring-2 ring-blue-100' 
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-gray-600">({product.reviews} reviews)</span>
                </div>
              </div>

              <div className="text-3xl font-bold text-gray-900 mb-6">
                ${product.price.toLocaleString()}
              </div>

              <p className="text-lg text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <span className="text-lg font-medium">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 py-3 text-lg font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="add-to-cart-btn w-full bg-gradient-to-r from-blue-600 to-pink-500 text-white py-4 px-8 rounded-lg font-medium text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center justify-center"
              >
                <ShoppingCart className="w-6 h-6 mr-3" />
                Add to Cart - ${(product.price * quantity).toLocaleString()}
              </button>
            </div>

            {/* Features */}
            <div className="border-t pt-8">
              <h3 className="text-xl font-bold mb-4">Features</h3>
              <ul className="space-y-2">
                {product.features?.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold mb-12 text-center">You Might Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((relatedProduct, index) => (
              <div
                key={relatedProduct.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard 
                  product={relatedProduct} 
                  onProductClick={(product) => onNavigate('product', product)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;