import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, Search, User } from 'lucide-react';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import Header from './components/Header';
import { CartProvider } from './context/CartContext';

export type Page = 'home' | 'product' | 'cart';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const handleNavigate = (page: Page, product?: any) => {
    setCurrentPage(page);
    if (product) {
      setSelectedProduct(product);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'product':
        return <ProductPage product={selectedProduct} onNavigate={handleNavigate} />;
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white text-gray-900 font-sans">
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
        <main className="transition-opacity duration-500 ease-in-out">
          {renderPage()}
        </main>
      </div>
    </CartProvider>
  );
}

export default App;