import { useState, useEffect } from 'react';
import { productsData } from '../data/products';

export default function useProducts(activeCategory, searchQuery) {
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  useEffect(() => {
    const filtered = productsData.filter(product => {
      const matchesCategory = activeCategory === 'Все товары' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    
    setFilteredProducts(filtered);
  }, [activeCategory, searchQuery]);

  return filteredProducts;
}