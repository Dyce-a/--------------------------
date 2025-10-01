import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Здравствуйте! Чем могу помочь?', isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { text: input, isBot: false }]);
    
    setTimeout(() => {
      const botResponse = getBotResponse(input.toLowerCase());
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 500);

    setInput('');
  };

  const getBotResponse = (text) => {
    if (text.includes('доставк')) return 'Доставка осуществляется по Москве и области. Стоимость от 200 рублей.';
    if (text.includes('оплат')) return 'Принимаем оплату картой, наличными и электронными деньгами.';
    if (text.includes('скидк') || text.includes('акци')) return 'Сейчас действует скидка 30% на все крупы!';
    if (text.includes('работа') || text.includes('время')) return 'Мы работаем ежедневно с 8:00 до 22:00.';
    return 'Для подробной информации свяжитесь с нами по телефону 8-800-123-45-67.';
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition z-40"
      >
        <MessageCircle size={24} />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-lg shadow-xl z-40 overflow-hidden border">
          <div className="bg-gray-800 text-white p-3 flex items-center justify-between">
            <h3 className="font-semibold flex items-center text-sm">
              <MessageCircle className="mr-2" size={18} />
              Онлайн-помощник
            </h3>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-700 rounded">
              <X size={18} />
            </button>
          </div>

          <div className="h-64 overflow-y-auto p-3 space-y-2 bg-gray-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`${
                  msg.isBot
                    ? 'bg-white rounded-lg p-2 mr-8 text-sm border'
                    : 'bg-blue-600 text-white rounded-lg p-2 ml-8 text-right text-sm'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="border-t p-2 flex space-x-2 bg-white">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Введите сообщение..."
              className="flex-1 border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition text-sm font-medium"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}