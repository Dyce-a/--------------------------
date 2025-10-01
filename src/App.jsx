import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Breadcrumbs from './components/layout/Breadcrumbs';
import Carousel from './components/products/Carousel';
import ProductGrid from './components/products/ProductGrid';
import Cart from './components/cart/Cart';
import QuickView from './components/products/QuickView';
import Chatbot from './components/chatbot/Chatbot';
import Pagination from './components/ui/Pagination';
import { productsData, categories } from './data/products';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Все товары');
  const [currentPage, setCurrentPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const itemsPerPage = 6;

  const filteredProducts = productsData.filter(product => {
    return activeCategory === 'Все товары' || product.category === activeCategory;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity < 1) {
      handleRemoveFromCart(id);
      return;
    }
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`Заказ оформлен!\n\nТоваров: ${cart.length}\nОбщая сумма: ${total} ₽\n\nСпасибо за покупку!`);
    setCart([]);
    setIsCartOpen(false);
  };

  const handleBreadcrumbNavigate = (type, value) => {
    if (type === 'home') {
      setActiveCategory('Все товары');
    } else if (type === 'category') {
      setActiveCategory(value);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onMenuClick={() => setIsMenuOpen(true)}
      />

      <Navigation
        activeCategory={activeCategory}
        categories={categories}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setIsMenuOpen(false);
        }}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <Breadcrumbs 
            category={activeCategory} 
            onNavigate={handleBreadcrumbNavigate}
          />

          <Carousel />

          <div className="mb-5">
            <h2 className="text-xl font-semibold text-gray-800">{activeCategory}</h2>
            <p className="text-sm text-gray-600 mt-1">Найдено товаров: {filteredProducts.length}</p>
          </div>

          {currentProducts.length > 0 ? (
            <>
              <ProductGrid
                products={currentProducts}
                onAddToCart={handleAddToCart}
                onQuickView={setQuickViewProduct}
              />

              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-5xl mb-3">📦</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-1">Товары не найдены</h3>
              <p className="text-gray-500 text-sm">В этой категории пока нет товаров</p>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <QuickView
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <Chatbot />
    </div>
  );
}

export default App;