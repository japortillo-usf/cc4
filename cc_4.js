const products = [
  { name: "Laptop",       category: "electronics", price: 520, inventory: 5 },
  { name: "T-Shirt",      category: "apparel",     price: 25,  inventory: 20 },
  { name: "Mangos (lb)",  category: "groceries",   price: 2.4, inventory: 50 },
  { name: "Paper Towels", category: "household",   price: 10,  inventory: 15 },
  { name: "Book",         category: "other",       price: 5,   inventory: 10 },
];

for (const p of products) {
  switch (p.category) {
    case "electronics": p.priceAfterCategory = p.price * 0.80; break;
    case "apparel":     p.priceAfterCategory = p.price * 0.85; break;
    case "groceries":
    case "household":   p.priceAfterCategory = p.price * 0.90; break;
    default:            p.priceAfterCategory = p.price;
  }
}