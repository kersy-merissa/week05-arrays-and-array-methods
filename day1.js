// =============================================
// Week 5 · Day 1 — Kigali Market Data
// Answer 15 questions with array methods (no for loops)
// =============================================

const products = [
  { id: 1, name: "Avocado", category: "fruit", price: 200, stock: 120, rating: 4.6 },
  { id: 2, name: "Mango", category: "fruit", price: 300, stock: 0, rating: 4.8 },
  { id: 3, name: "Irish potato", category: "vegetable", price: 600, stock: 300, rating: 4.1 },
  { id: 4, name: "Beans", category: "grain", price: 1200, stock: 80, rating: 4.4 },
  { id: 5, name: "Tomato", category: "vegetable", price: 800, stock: 45, rating: 3.9 },
  { id: 6, name: "Banana", category: "fruit", price: 150, stock: 200, rating: 4.2 },
  { id: 7, name: "Rice", category: "grain", price: 1500, stock: 0, rating: 4.0 },
  { id: 8, name: "Cabbage", category: "vegetable", price: 400, stock: 60, rating: 3.7 },
]

// Q1: Print every product name with forEach
console.log("Q1 — All product names:")
products.forEach((product, i) => {
  console.log(`  ${i + 1}. ${product.name}`)
})

// Q2: Names in UPPERCASE (map)
const upperNames = products.map((product) => product.name.toUpperCase())
console.log("\nQ2 — Uppercase names:", upperNames)

// Q3: All fruits (filter)
const fruits = products.filter((product) => product.category === "fruit")
console.log("\nQ3 — Fruits:", fruits.map((p) => p.name))

// Q4: Products that are out of stock
const outOfStock = products.filter((product) => product.stock === 0)
console.log("\nQ4 — Out of stock:", outOfStock.map((p) => p.name))

// Q5: Product with id 5 (find)
const product5 = products.find((product) => product.id === 5)
console.log("\nQ5 — Product with id 5:", product5)

// Q6: Index of "Beans" (findIndex)
const beansIndex = products.findIndex((product) => product.name === "Beans")
console.log("\nQ6 — Index of Beans:", beansIndex)

// Q7: Is any product priced over 1,400 RWF? (some)
const anyOver1400 = products.some((product) => product.price > 1400)
console.log("\nQ7 — Any product over 1,400 RWF?", anyOver1400)

// Q8: Do all products have a rating above 3.5? (every)
const allAbove35 = products.every((product) => product.rating > 3.5)
console.log("\nQ8 — All ratings above 3.5?", allAbove35)

// Q9: Total stock of all products (reduce)
const totalStock = products.reduce((sum, product) => sum + product.stock, 0)
console.log("\nQ9 — Total stock:", totalStock)

// Q10: Total value of stock (price × stock, summed)
const totalValue = products.reduce(
  (sum, product) => sum + product.price * product.stock,
  0
)
console.log("\nQ10 — Total stock value:", totalValue.toLocaleString(), "RWF")

// Q11: Average rating, rounded to 2 decimals
const averageRating =
  products.reduce((sum, product) => sum + product.rating, 0) / products.length
console.log("\nQ11 — Average rating:", Number(averageRating.toFixed(2)))

// Q12: Sorted by price, cheapest first — without mutating products
const byPrice = products.toSorted((a, b) => a.price - b.price)
console.log(
  "\nQ12 — Cheapest first:",
  byPrice.map((p) => `${p.name} (${p.price})`)
)
console.log("     Original first product is still:", products[0].name)

// Q13a: Count of products per category (reduce into an object)
const countByCategory = products.reduce((acc, product) => {
  acc[product.category] = (acc[product.category] ?? 0) + 1
  return acc
}, {})
console.log("\nQ13 — Count per category (reduce):", countByCategory)

// Q13b: Same thing with Object.groupBy
const grouped = Object.groupBy(products, (product) => product.category)
const countFromGroupBy = Object.fromEntries(
  Object.entries(grouped).map(([category, items]) => [category, items.length])
)
console.log("     Count per category (Object.groupBy):", countFromGroupBy)

// Q14: In-stock vegetables, sorted A→Z, as one string (chain!)
const inStockVegetables = products
  .filter((product) => product.category === "vegetable")
  .filter((product) => product.stock > 0)
  .map((product) => product.name)
  .toSorted((a, b) => a.localeCompare(b))
  .join(", ")
console.log("\nQ14 — In-stock vegetables A→Z:", inStockVegetables)

// Q15: 10% discount on every price, rounded — original unchanged
const discounted = products.map((product) => ({
  ...product,
  price: Math.round(product.price * 0.9),
}))
console.log(
  "\nQ15 — Discounted prices:",
  discounted.map((p) => `${p.name}: ${p.price}`)
)
console.log("     Proof — products[0].price is still:", products[0].price)

// CHALLENGE: searchProducts(query) — case-insensitive name search
function searchProducts(query) {
  const q = query.toLowerCase()
  return products.filter((product) => product.name.toLowerCase().includes(q))
}
console.log("\nCHALLENGE — search 'an':", searchProducts("an").map((p) => p.name))
console.log("CHALLENGE — search 'RICE':", searchProducts("RICE").map((p) => p.name))
console.log("CHALLENGE — search 'xyz':", searchProducts("xyz").map((p) => p.name))