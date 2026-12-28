const PRODUCTS = [
  {
    id: 1,
    title: "Футболка с декоративными полосами",
    price: 120,
    oldPrice: null,
    rating: 4.5,
    category: "tshirts",
    style: "casual",
    type: "tshirt",
    image: "assets/images/product-tshirt.jpg",
    description: "Удобная базовая модель на каждый день. Футболка выполнена из 100% качественного органического хлопка и дополнена декоративными полосами на груди.",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: [
      { name: "Olive Green", hex: "#58744e", image: "assets/images/product-tshirt.jpg" },
      { name: "Black", hex: "#222222", image: "assets/images/product-tshirt.jpg" },
      { name: "Navy Blue", hex: "#25365c", image: "assets/images/product-tshirt.jpg" },
      { name: "Khaki", hex: "#a48c6f", image: "assets/images/product-tshirt.jpg" }
    ]
  },
  {
    id: 2,
    title: "Зауженные джинсы",
    price: 240,
    oldPrice: 260,
    rating: 3.5,
    category: "jeans",
    style: "casual",
    type: "jeans",
    image: "assets/images/product-jeans.jpg",
    description: "Зауженный крой и эластичная ткань обеспечивают комфорт в течение всего дня. Классический дизайн с пятью карманами и металлической фурнитурой.",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: [
      { name: "Indigo Blue", hex: "#2c4c7c", image: "assets/images/product-jeans.jpg" },
      { name: "Vintage Blue", hex: "#54729f", image: "assets/images/product-jeans.jpg" },
      { name: "Jet Black", hex: "#1c1c1e", image: "assets/images/product-jeans.jpg" }
    ]
  },
  {
    id: 3,
    title: "Рубашка в клетку",
    price: 180,
    oldPrice: null,
    rating: 4.5,
    category: "shirts",
    style: "formal",
    type: "shirt",
    image: "assets/images/product-check-shirt.jpg",
    description: "Классическая рубашка в клетку из дышащей ткани саржевого плетения. Отлично сочетается с футболками и подходит для повседневных образов.",
    sizes: ["Medium", "Large", "X-Large"],
    colors: [
      { name: "Crimson Red", hex: "#8e2b2b", image: "assets/images/product-check-shirt.jpg" },
      { name: "Forest Green", hex: "#2d5236", image: "assets/images/product-check-shirt.jpg" },
      { name: "Deep Navy", hex: "#1f2e4d", image: "assets/images/product-check-shirt.jpg" }
    ]
  },
  {
    id: 4,
    title: "Футболка с полосатыми рукавами",
    price: 130,
    oldPrice: 160,
    rating: 4.5,
    category: "tshirts",
    style: "casual",
    type: "tshirt",
    image: "assets/images/product-striped-shirt.jpg",
    description: "Футболка с полосатыми рукавами на любой случай. Изготовлена из мягкой и дышащей смеси хлопка и модала.",
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: [
      { name: "Orange Stripe", hex: "#c85a28", image: "assets/images/product-striped-shirt.jpg" },
      { name: "Black Stripe", hex: "#1a1a1a", image: "assets/images/product-striped-shirt.jpg" },
      { name: "White Stripe", hex: "#f4f4f4", image: "assets/images/product-striped-shirt.jpg" }
    ]
  },
  {
    id: 5,
    title: "Футболка с градиентным принтом",
    price: 145,
    oldPrice: null,
    rating: 3.5,
    category: "tshirts",
    style: "casual",
    type: "tshirt",
    image: "assets/images/Футболка с градиентным принтом.jpg",
    description: "Современный градиентный принт на груди добавляет выразительный акцент в повседневный гардероб.",
    sizes: ["Small", "Medium", "Large"],
    colors: [
      { name: "White", hex: "#f8f9fa", image: "assets/images/Футболка с градиентным принтом.jpg" },
      { name: "Slate Grey", hex: "#4a5568", image: "assets/images/Футболка с градиентным принтом.jpg" },
      { name: "Pastel Pink", hex: "#e2a9b3", image: "assets/images/Футболка с градиентным принтом.jpg" }
    ]
  },
  {
    id: 6,
    title: "Поло с контрастной отделкой",
    price: 180,
    oldPrice: null,
    rating: 4.5,
    category: "shirts",
    style: "gym",
    type: "polo",
    image: "assets/images/Поло с контрастной отделкой.jpg",
    description: "Стильное поло в спортивном стиле с контрастной тонкой отделкой воротника и манжет. Подходит для выходных и повседневных деловых образов.",
    sizes: ["Medium", "Large", "X-Large"],
    colors: [
      { name: "Wine Red", hex: "#72232d", image: "assets/images/Поло с контрастной отделкой.jpg" },
      { name: "Royal Navy", hex: "#1e3a63", image: "assets/images/Поло с контрастной отделкой.jpg" },
      { name: "Onyx Black", hex: "#1a1a1a", image: "assets/images/Поло с контрастной отделкой.jpg" }
    ]
  },
  {
    id: 7,
    title: "Чёрная футболка в полоску",
    price: 120,
    oldPrice: 150,
    rating: 5.0,
    category: "tshirts",
    style: "casual",
    type: "tshirt",
    image: "assets/images/Чёрная футболка в полоску.jpg",
    description: "Минималистичная футболка с коротким рукавом и контрастными полосами. Хорошо сочетается с карго и джинсами.",
    sizes: ["Small", "Medium"],
    colors: [
      { name: "Midnight Black", hex: "#121212", image: "assets/images/Чёрная футболка в полоску.jpg" },
      { name: "Charcoal Grey", hex: "#3b3f46", image: "assets/images/Чёрная футболка в полоску.jpg" }
    ]
  },
  {
    id: 8,
    title: "Рубашка в вертикальную полоску",
    price: 212,
    oldPrice: 232,
    rating: 5.0,
    category: "shirts",
    style: "formal",
    type: "shirt",
    image: "assets/images/product-vertical-shirt.jpg",
    description: "Рубашка в вертикальную полоску свободного современного кроя. Отличный вариант для тёплых летних вечеров.",
    sizes: ["Medium", "Large"],
    colors: [
      { name: "Sage Green", hex: "#4b6b58", image: "assets/images/product-vertical-shirt.jpg" },
      { name: "Sky Blue", hex: "#3b6998", image: "assets/images/product-vertical-shirt.jpg" },
      { name: "Dusty Rose", hex: "#8c5b65", image: "assets/images/product-vertical-shirt.jpg" }
    ]
  },
  {
    id: 9,
    title: "Футболка с принтом Courage",
    price: 145,
    oldPrice: null,
    rating: 4.0,
    category: "tshirts",
    style: "casual",
    type: "tshirt",
    image: "assets/images/product-graphic-tee.jpg",
    description: "Выразительная надпись на хлопке с эффектом винтажной вещи.",
    sizes: ["Small", "Medium"],
    colors: [
      { name: "Sunset Orange", hex: "#c85a28", image: "assets/images/product-graphic-tee.jpg" },
      { name: "Deep Teal", hex: "#225560", image: "assets/images/product-graphic-tee.jpg" },
      { name: "Pitch Black", hex: "#181818", image: "assets/images/product-graphic-tee.jpg" }
    ]
  },
  {
    id: 10,
    title: "Свободные шорты-бермуды",
    price: 80,
    oldPrice: null,
    rating: 3.0,
    category: "shorts",
    style: "gym",
    type: "shorts",
    image: "assets/images/product-bermuda-shorts.jpg",
    description: "Свободные шорты до колена из хлопковой саржи с глубокими боковыми карманами и регулируемым поясом на шнурке.",
    sizes: ["Small", "Medium", "Large"],
    colors: [
      { name: "Ocean Blue", hex: "#2a4d69", image: "assets/images/product-bermuda-shorts.jpg" },
      { name: "Safari Khaki", hex: "#8b7e66", image: "assets/images/product-bermuda-shorts.jpg" },
      { name: "Washed Black", hex: "#292929", image: "assets/images/product-bermuda-shorts.jpg" }
    ]
  },
  {
    id: 11,
    title: "Зауженные джинсы с эффектом потёртости",
    price: 210,
    oldPrice: null,
    rating: 4.5,
    category: "jeans",
    style: "party",
    type: "jeans",
    image: "assets/images/product-jeans-faded.jpg",
    description: "Эффект ручной обработки и естественные потёртости на бёдрах придают этим зауженным джинсам выразительный винтажный вид.",
    sizes: ["Small", "Medium"],
    colors: [
      { name: "Faded Blue", hex: "#4f729b", image: "assets/images/product-jeans-faded.jpg" },
      { name: "Smoky Charcoal", hex: "#3a3c42", image: "assets/images/product-jeans-faded.jpg" }
    ]
  }
];
if (typeof window !== "undefined") window.PRODUCTS = PRODUCTS;
function getProductColorImage(product, colorIndex = 0) {
  if (!product) return 'assets/images/product-tshirt.jpg';

  const color = (product.colors && product.colors[colorIndex]) ||
                (product.colors && product.colors[0]);

  if (color && color.image) return color.image;

  return product.image || 'assets/images/product-tshirt.jpg';
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PRODUCTS,
    getProductColorImage
  };
}