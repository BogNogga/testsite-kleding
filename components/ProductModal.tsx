import React, { useState } from 'react';
import { Product, Color } from '../types';
import { XIcon } from './Icons';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, color: Color, size: string) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState<Color>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[2]); // Default to middle size
  
  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, selectedSize);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
        >
          <XIcon className="w-6 h-6 text-gray-900" />
        </button>

        {/* Left: Image */}
        <div className="w-full md:w-1/2 bg-gray-100 relative h-64 md:h-auto">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 flex flex-col h-full bg-white">
          
          <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-hide">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{product.name}</h2>
            <p className="text-xl text-gray-600 mt-2">${product.price.toFixed(2)}</p>
            
            <div className="mt-6 space-y-4">
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="mt-8 space-y-6">
              {/* Colors */}
              <div>
                <h3 className="text-sm font-medium text-gray-900">Color: <span className="text-gray-500 font-normal">{selectedColor.name}</span></h3>
                <div className="flex gap-3 mt-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor.name === color.name 
                          ? 'border-gray-900 scale-110' 
                          : 'border-transparent hover:scale-105'
                      }`}
                    >
                      <div className={`w-full h-full rounded-full ${color.class} border border-gray-200`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-sm font-medium text-gray-900">Size: <span className="text-gray-500 font-normal">{selectedSize}</span></h3>
                <div className="grid grid-cols-5 gap-2 mt-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-sm font-medium rounded-lg border transition-all ${
                        selectedSize === size
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-200 text-gray-900 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-100 bg-white">
            <button
              onClick={handleAddToCart}
              className="w-full bg-black text-white py-4 rounded-xl font-semibold text-lg hover:bg-gray-900 hover:shadow-lg hover:shadow-black/20 transition-all active:scale-[0.99]"
            >
              Add to Cart — ${(product.price).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;