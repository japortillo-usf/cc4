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

function extraRateFor(type) {
  if (type === "student")  return 0.05;
  if (type === "senior")   return 0.07;
  if (type === "military") return 0.10;
  return 0;
}

const customers = [
  {
    customerType: "student",
    cart: [
      { name: "Laptop", qty: 1 },
      { name: "Book",   qty: 2 },
    ],
  },
  {
    customerType: "senior",
    cart: [
      { name: "Mangos (lb)",  qty: 4 },
      { name: "Paper Towels", qty: 1 },
    ],
  },
  {
    customerType: "regular",
    cart: [
      { name: "T-Shirt", qty: 3 },
      { name: "Book",    qty: 1 },
    ],
  },
];
