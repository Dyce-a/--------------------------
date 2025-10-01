export const formatPrice = (price) => {
  return `${price.toLocaleString('ru-RU')} ₽`;
};

export const calculateTotal = (cart) => {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const calculateCartCount = (cart) => {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};