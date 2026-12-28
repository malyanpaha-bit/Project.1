document.addEventListener('DOMContentLoaded', async () => {
  const productPage = document.querySelector('.product-page');
  if (!productPage) return;
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'), 10) || 1;
  const colorParam = parseInt(urlParams.get('color'), 10);
  try {
    const response = await fetch(`/api/products/${productId}`);
    if (!response.ok) {
      throw new Error('Не удалось загрузить товар');
    }
    const result = await response.json();
    const product = result.data;
    if (!product) {
      console.error('Товар не найден');
      return;
    }
    const titleEl = document.querySelector('.product-details h1');
    if (titleEl) titleEl.textContent = product.title;
    const ratingSpan = document.querySelector('.product-details__rating span:last-child');
    if (ratingSpan) ratingSpan.textContent = `${product.rating}/5`;
    const priceData = document.querySelector('.product-details__price data');
    if (priceData) {
      priceData.textContent = `$${product.price}`;
      priceData.value = product.price;
    }
    const descEl = document.querySelector('.product-details__description');
    if (descEl) descEl.textContent = product.description;
    const mainImg = document.querySelector('.product-gallery__main img');
    if (mainImg) {
      mainImg.src = product.image;
      mainImg.alt = product.title;
    }
    document.querySelectorAll('.product-gallery__thumb img').forEach(img => {
      img.src = product.image;
      img.alt = product.title;
    });
    const colorsContainer = document.querySelector('.product-option__colors');
    if (colorsContainer && product.colors) {
      colorsContainer.innerHTML = '';
      product.colors.forEach((color, idx) => {
        const swatch = document.createElement('button');
        swatch.type = 'button';
        swatch.className = 'color-swatch';
        swatch.style.background = color.hex;
        swatch.title = color.name;
        swatch.setAttribute('aria-label', color.name);
        if (idx === (colorParam || 0)) {
          swatch.classList.add('color-swatch_active');
        }
        swatch.addEventListener('click', () => {
          colorsContainer.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('color-swatch_active'));
          swatch.classList.add('color-swatch_active');
          const img = document.querySelector('.product-gallery__main img');
          if (img) img.src = color.image || product.image;
          document.querySelectorAll('.product-gallery__thumb img').forEach(t => {
            t.src = color.image || product.image;
          });
        });
        colorsContainer.appendChild(swatch);
      });
    }
    const sizesContainer = document.querySelector('.product-option__sizes');
    if (sizesContainer && product.sizes) {
      sizesContainer.innerHTML = '';
      product.sizes.forEach((size, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = size;
        btn.className = idx === Math.min(1, product.sizes.length - 1) ? 'product-option__size_active' : '';
        btn.addEventListener('click', () => {
          sizesContainer.querySelectorAll('button').forEach(b => b.classList.remove('product-option__size_active'));
          btn.classList.add('product-option__size_active');
        });
        sizesContainer.appendChild(btn);
      });
    }
    console.log('Товар загружен через API');
  } catch (error) {
    console.error('Ошибка загрузки товара:', error);
  }
});