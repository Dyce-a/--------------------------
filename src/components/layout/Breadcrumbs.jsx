import React from 'react';
import { Home } from 'lucide-react';

export default function Breadcrumbs({ category, productName, onNavigate }) {
  return (
    <nav className="text-sm text-gray-600 mb-4">
      <ol className="flex items-center space-x-2 flex-wrap">
        <li className="flex items-center">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center hover:text-blue-600 transition"
          >
            <Home size={14} className="mr-1" />
            <span>Главная</span>
          </button>
        </li>
        
        {category && category !== 'Все товары' && (
          <>
            <li className="text-gray-400">/</li>
            <li>
              <button 
                onClick={() => onNavigate('category', category)}
                className="hover:text-blue-600 transition"
              >
                {category}
              </button>
            </li>
          </>
        )}
        
        {productName && (
          <>
            <li className="text-gray-400">/</li>
            <li className="text-gray-800 font-medium">{productName}</li>
          </>
        )}
      </ol>
    </nav>
  );
}