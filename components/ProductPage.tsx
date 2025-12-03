import React, { useState, useEffect } from 'react';
import { Product, Color } from '../types';

interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, color: Color, size: string) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ product, onBack, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState<Color>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[2]); // Default to middle size

  // Scroll to top when product changes or page mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product.id]);

  return (
    <div className="bg-white min-h-screen animate-fade-in">
      {/* Breadcrumb / Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button 
          onClick={onBack} 
          className="text-sm text-gray-500 hover:text-black transition-colors flex items-center gap-1"
        >
          ← Back to Collection
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          {/* Image Gallery Section */}
          <div className="product-image-container relative">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-gray-100 shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Product Info Section */}
          <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{product.name}</h1>
            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <p className="text-3xl tracking-tight text-gray-900">${product.price.toFixed(2)}</p>
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <p className="text-base text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            <div className="mt-8">
              {/* Colors */}
              <div>
                <h3 className="text-sm font-medium text-gray-900">Color: <span className="text-gray-500 font-normal">{selectedColor.name}</span></h3>
                <div className="flex items-center space-x-3 mt-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none transition-all ${
                        selectedColor.name === color.name ? 'ring ring-black' : ''
                      }`}
                      aria-label={color.name}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-8 w-8 rounded-full border border-black/10 ${color.class}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-900">Size: <span className="text-gray-500 font-normal">{selectedSize}</span></h3>
                  <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">Size guide</a>
                </div>

                <div className="grid grid-cols-4 gap-4 sm:grid-cols-6 mt-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`
                        group relative flex items-center justify-center rounded-md border py-3 text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 sm:py-4 transition-all
                        ${selectedSize === size 
                          ? 'bg-black text-white border-transparent hover:bg-gray-900' 
                          : 'bg-white text-gray-900 border-gray-200 text-gray-900 shadow-sm'
                        }
                      `}
                    >
                      <span>{size}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                onClick={() => onAddToCart(product, selectedColor, selectedSize)}
                className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-black px-8 py-4 text-base font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform active:scale-[0.99]"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;