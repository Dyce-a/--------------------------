import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { bg: 'bg-gradient-to-r from-blue-500 to-blue-600', text: 'Скидки до 30% на крупы!', emoji: '🌾' },
    { bg: 'bg-gradient-to-r from-indigo-500 to-indigo-600', text: 'Свежие молочные продукты каждый день!', emoji: '🥛' },
    { bg: 'bg-gradient-to-r from-cyan-500 to-cyan-600', text: 'Свежая выпечка утром!', emoji: '🍞' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-56 rounded-lg overflow-hidden mb-6 shadow">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 ${slide.bg} transition-opacity duration-700 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="h-full flex flex-col items-center justify-center text-white p-6">
            <div className="text-5xl mb-3">{slide.emoji}</div>
            <h2 className="text-xl md:text-3xl font-semibold text-center">{slide.text}</h2>
          </div>
        </div>
      ))}
      
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-90 rounded-full p-2 transition"
      >
        <ChevronLeft size={20} className="text-gray-800" />
      </button>
      
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 hover:bg-opacity-90 rounded-full p-2 transition"
      >
        <ChevronRight size={20} className="text-gray-800" />
      </button>

      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition ${
              index === currentSlide ? 'bg-white w-6' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}