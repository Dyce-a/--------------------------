import React from 'react';
import { ShoppingCart, Menu } from 'lucide-react';

export default function Header({ cartCount, onCartClick, onMenuClick }) {
  return (
    <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Кнопка меню теперь всегда видна */}
          <button onClick={onMenuClick} className="p-2 hover:bg-gray-100 rounded">
            <Menu size={22} />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🏪</div>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">РусьПродукт</h1>
              <p className="text-xs text-gray-500">Российские продукты</p>
            </div>
          </div>

          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-gray-100 rounded transition"
          >
            <ShoppingCart size={22} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
