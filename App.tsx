import React, { useState } from 'react';
import { Product, CartItem, Color } from './types';
import { PRODUCTS } from './constants';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductPage from './components/ProductPage';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Simple routing state: if selectedProduct is null, show Home, else show ProductPage
  
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
  };

  const handleAddToCart = (product: Product, color: Color, size: string) => {
    setCart((prev) => {
      const existingItemIndex = prev.findIndex(
        item => item.id === product.id && item.selectedColor.name === color.name && item.selectedSize === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...prev];
        newCart[existingItemIndex].quantity += 1;
        return newCart;
      }

      const newItem: CartItem = {
        ...product,
        selectedColor: color,
        selectedSize: size,
        quantity: 1,
        cartItemId: `${product.id}-${color.name}-${size}-${Date.now()}`
      };
      return [...prev, newItem];
    });
    
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.cartItemId === cartItemId) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header 
        cartCount={totalItems} 
        onOpenCart={() => setIsCartOpen(true)} 
        onGoHome={handleBackToHome} 
      />

      <main className="flex-1">
        {selectedProduct ? (
          <ProductPage 
            product={selectedProduct} 
            onBack={handleBackToHome}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            {/* Hero Section */}
            <div className="relative bg-gray-900 text-white overflow-hidden">
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
                  alt="Background" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
              </div>
              <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                  Essentials Collection
                </h1>
                <p className="max-w-xl text-lg md:text-xl text-gray-200 mb-10">
                  Meticulously crafted staples for the modern individual. Quality materials, sustainable practices, timeless design.
                </p>
              </div>
            </div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">New Arrivals</h2>
                <span className="text-sm text-gray-500">{PRODUCTS.length} Products</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8">
                {PRODUCTS.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onClick={handleProductClick} 
                  />
                ))}
              </div>
            </div>

            {/* Brand Values */}
            <div className="bg-gray-50 border-t border-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div>
                        <h3 className="font-semibold text-gray-900">Sustainable Materials</h3>
                        <p className="text-sm text-gray-500 mt-2">100% organic cotton and recycled wool.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">Free Shipping</h3>
                        <p className="text-sm text-gray-500 mt-2">On all orders over $150.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">Lifetime Warranty</h3>
                        <p className="text-sm text-gray-500 mt-2">We stand by the quality of our stitching.</p>
                    </div>
                </div>
            </div>
          </>
        )}
      </main>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}