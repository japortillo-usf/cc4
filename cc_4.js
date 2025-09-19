let products = [
  { name: "Laptop", category: "electronics", price: 1000, inventory: 5 },
  { name: "T-Shirt", category: "apparel", price: 25, inventory: 20 },
  { name: "Bread", category: "groceries", price: 3, inventory: 50 },
  { name: "Detergent", category: "household", price: 10, inventory: 30 },
  { name: "Book", category: "other", price: 15, inventory: 10 }
]; 

for (const p of products) {
  switch (p.category) {
    case "electronics":
      p.priceAfterCategory = p.price * 0.8; // 20% off
      break;
    case "apparel":
      p.priceAfterCategory = p.price * 0.85; // 15% off
      break;
    case "groceries":
    case "household":
      p.priceAfterCategory = p.price * 0.90; // 10% off
      break;
    default:
      p.priceAfterCategory = p.price; // no discount
  }
}
