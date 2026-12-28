
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) {
      throw new Error("Не удалось загрузить товары");
    }
    const result = await response.json();
    const products = result.data;
    document.querySelectorAll(".product-card").forEach(card => {
      const id = Number(card.dataset.productId);
      const product = products.find(item => item.id === id);
      if (!product) return;
      const title = card.querySelector("h3 a");
      const image = card.querySelector(".product-card__img");
      const rating = card.querySelector(".product-card__rating span");
      const price = card.querySelector(".product-card__price");
      if (title) title.textContent = product.title;
      if (image) {
        image.src = product.image;
        image.alt = product.title;
      }
      if (rating) rating.textContent = `${product.rating}/5`;
      if (price) {
        price.replaceChildren();
        const currentPrice = document.createElement("data");
        currentPrice.value = product.price;
        currentPrice.textContent = `$${product.price}`;
        price.appendChild(currentPrice);
        if (product.oldPrice) {
          const oldPrice = document.createElement("s");
          const oldPriceData = document.createElement("data");
          oldPriceData.value = product.oldPrice;
          oldPriceData.textContent = `$${product.oldPrice}`;
          oldPrice.appendChild(oldPriceData);
          price.appendChild(oldPrice);
          const discount = Math.round(
            (1 - product.price / product.oldPrice) * 100
          );
          const discountLabel = document.createElement("span");
          discountLabel.className = "discount";
          discountLabel.textContent = `-${discount}%`;
          price.appendChild(discountLabel);
        }
      }
      const swatches = card.querySelector(".product-card__swatches");
      if (swatches && product.colors) {
        swatches.replaceChildren();
        product.colors.forEach((color, index) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "color-swatch";
          button.style.backgroundColor = color.hex;
          button.title = color.name;
          button.setAttribute("aria-label", color.name);

          button.addEventListener("click", () => {
            if (image) image.src = color.image || product.image;
            swatches.querySelectorAll("button").forEach(item => {
              item.classList.remove("color-swatch_active");
            });
            button.classList.add("color-swatch_active");
          });
          if (index === 0) {
            button.classList.add("color-swatch_active");
          }
          swatches.appendChild(button);
        });
      }
    });
    console.log("Товары главной страницы загружены через API");
  } catch (error) {
    console.error("Ошибка загрузки товаров:", error);
  }
});
