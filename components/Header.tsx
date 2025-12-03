import React from 'react';
import { ShoppingBagIcon } from './Icons';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onGoHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart, onGoHome }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center cursor-pointer" onClick={onGoHome}>
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center mr-3">
             <span className="text-white font-serif italic font-bold">L</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">Lumina</h1>
        </div>
        
        <button 
          onClick={onOpenCart}
          className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Open cart"
        >
          <ShoppingBagIcon className="w-6 h-6 text-gray-700" />
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
