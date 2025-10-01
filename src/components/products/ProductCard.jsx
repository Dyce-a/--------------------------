import React from 'react';
import { ShoppingCart } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  return (
    <div className="bg-white rounded-lg border hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div 
        className="relative bg-gray-50 h-40 flex items-center justify-center cursor-pointer group"
        onClick={() => onQuickView(product)}
      >
        <div className="text-6xl">{product.image}</div>
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Подробнее
          </span>
        </div>
      </div>
      
      <div className="p-3">
        <span className="text-xs text-blue-600 font-medium">{product.category}</span>
        <h3 className="text-base font-semibold mt-1 mb-2 text-gray-800">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">{product.price} ₽</span>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm transition flex items-center space-x-1"
          >
            <ShoppingCart size={16} />
            <span>В корзину</span>
          </button>
        </div>
      </div>
    </div>
  );
}