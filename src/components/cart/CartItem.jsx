import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3 flex items-center space-x-3 border">
      <div className="text-3xl">{item.image}</div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm text-gray-800 truncate">{item.name}</h3>
        <p className="text-blue-600 font-semibold text-sm">{item.price} ₽</p>
      </div>

      <div className="flex flex-col items-end space-y-2">
        <div className="flex items-center space-x-1 bg-white rounded border">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Minus size={14} />
          </button>
          <span className="px-2 font-medium text-sm">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Plus size={14} />
          </button>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}