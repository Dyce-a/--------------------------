import React from 'react';
import { X, ShoppingCart } from 'lucide-react';

export default function QuickView({ product, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !product) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl" onClick={e => e.stopPropagation()}>
          <div className="bg-gray-800 text-white p-4 flex items-center justify-between rounded-t-lg">
            <h2 className="text-lg font-semibold">Информация о товаре</h2>
            <button onClick={onClose} className="p-1 hover:bg-gray-700 rounded">
              <X size={22} />
            </button>
          </div>

          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg h-56 flex items-center justify-center border">
                <div className="text-8xl">{product.image}</div>
              </div>

              <div>
                <span className="inline-block text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded mb-2">
                  {product.category}
                </span>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{product.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                
                <div className="text-3xl font-bold text-gray-900 mb-6">{product.price} ₽</div>

                <button
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center space-x-2"
                >
                  <ShoppingCart size={20} />
                  <span>Добавить в корзину</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}