import React from 'react';
import { X } from 'lucide-react';

const Navigation = ({ activeCategory, categories, onCategoryChange, isOpen, onClose }) => {
  return (
    <>
      {/* Затемнение фона */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 z-40" onClick={onClose}></div>
      )}
      
      {/* Боковое меню */}
      <nav className={`fixed inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out bg-white w-72 z-50 shadow-xl`}>
        {/* Заголовок меню */}
        <div className="p-4 border-b flex items-center justify-between bg-gray-800 text-white">
          <div className="flex items-center space-x-2">
            <span className="text-xl">📂</span>
            <span className="font-semibold">Категории товаров</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-700 rounded">
            <X size={22} />
          </button>
        </div>

        {/* Список категорий */}
        <div className="p-4 overflow-y-auto h-[calc(100vh-73px)]">
          <ul className="space-y-2">
            {categories.map(cat => (
              <li key={cat}>
                <button
                  onClick={() => onCategoryChange(cat)}
                  className={`w-full px-4 py-3 rounded-lg text-left text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navigation;