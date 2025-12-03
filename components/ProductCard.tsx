import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="group cursor-pointer flex flex-col gap-3"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <span className="bg-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">Quick View</span>
        </div>
      </div>
      <div className="mt-1">
        <h3 className="text-lg font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mt-1">${product.price.toFixed(2)}</p>
        <div className="flex gap-1 mt-2">
            {product.colors.map((c) => (
                <div key={c.name} className={`w-3 h-3 rounded-full ${c.class} ring-1 ring-inset ring-black/10`} title={c.name}></div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
