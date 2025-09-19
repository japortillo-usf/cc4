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

for (let i = 0; i < customers.length; i++) {
  const c = customers[i];
  let baseTotal = 0;

  for (const item of c.cart) {
    const prod = products.find(p => p.name === item.name);
    if (!prod) continue;
    baseTotal += (prod.priceAfterCategory || prod.price) * item.qty;
  }

  const finalTotal = Number((baseTotal * (1 - extraRateFor(c.customerType))).toFixed(2));

  for (const item of c.cart) {
    const prod = products.find(p => p.name === item.name);
    if (!prod) continue;
    prod.inventory = Math.max(0, prod.inventory - item.qty);
  }

  console.log(`Customer ${i + 1} (${c.customerType}) total: $${finalTotal}`);
}

const oneProduct = products[0];
for (const key in oneProduct) {
  console.log(`${key}: ${oneProduct[key]}`);
}

for (const prod of products) {
  for (const [key, value] of Object.entries(prod)) {
    console.log(`${key}: ${value}`);
  }
  console.log("----");
}