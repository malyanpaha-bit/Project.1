document.addEventListener('DOMContentLoaded', async () => {
  try {
    const response = await fetch('/api/products');
    if (!response.ok) {
      throw new Error('Не удалось загрузить товары');
    }
    const result = await response.json();
    const products = result.data;
    window.PRODUCTS = products;
    document.dispatchEvent(new CustomEvent('products:loaded', { detail: products }));
    console.log('Товары каталога загружены через API');
  } catch (error) {
    console.error('Ошибка загрузки товаров:', error);
  }
});