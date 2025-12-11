// js/products.js

// Sample products – waxaad beddeli kartaa magaca, qiimaha, category, iyo image paths
export const products = [
  {
    id: "p1",
    name: "Fresh Red Apples",
    price: 2.5,
    category: "Fruits",
    unit: "per kg",
    image: "assets/apple.jpg",
  },
  {
    id: "p2",
    name: "Bananas",
    price: 1.8,
    category: "Fruits",
    unit: "per dozen",
    image: "assets/banana.jpg",
  },
  {
    id: "p3",
    name: "Juicy Oranges",
    price: 3.0,
    category: "Fruits",
    unit: "per kg",
    image: "assets/orange.jpg",
  },
  {
    id: "p4",
    name: "Strawberries",
    price: 4.5,
    category: "Fruits",
    unit: "per box",
    image: "assets/strawberry.jpg",
  },
  {
    id: "p5",
    name: "Tomatoes",
    price: 2.0,
    category: "Vegetables",
    unit: "per kg",
    image: "assets/tomato.jpg",
  },
  {
    id: "p6",
    name: "Carrots",
    price: 1.5,
    category: "Vegetables",
    unit: "per kg",
    image: "assets/carrot.jpg",
  },
  {
    id: "p7",
    name: "Cucumber",
    price: 1.2,
    category: "Vegetables",
    unit: "per kg",
    image: "assets/cucumber.jpg",
  },
  {
    id: "p8",
    name: "Spinach",
    price: 1.0,
    category: "Vegetables",
    unit: "per bunch",
    image: "assets/spinach.jpg",
  },

  // ⭐⭐ 4 NEW PRODUCTS ⭐⭐

  {
    id: "p9",
    name: "Mango",
    price: 3.8,
    category: "Fruits",
    unit: "per kg",
    image: "assets/mango.jpg",
  },
  {
    id: "p10",
    name: "Watermelon",
    price: 5.0,
    category: "Fruits",
    unit: "per piece",
    image: "assets/watermelon.jpg",
  },
  {
    id: "p11",
    name: "Broccoli",
    price: 2.3,
    category: "Vegetables",
    unit: "per head",
    image: "assets/broccoli.jpg",
  },
  {
    id: "p12",
    name: "Lettuce",
    price: 1.7,
    category: "Vegetables",
    unit: "per head",
    image: "assets/lettuce.jpg",
  },
];

export function getProductById(id) {
  return products.find((p) => p.id === id);
}
