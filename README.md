# Week 05 - Arrays & Array Methods
# Week 05 · Day 1 — Arrays & Array Methods

Classwork for **Advanced Frontend Web Development**, Week 5 (Modern JavaScript & Asynchronous Programming), Day 1: Arrays & Array Methods.

**Activity:** Kigali Market Data — answer 15 questions with array methods (no `for` loops).

- **Student:** Merissa
- **Instructor:** Derrick Mugisha

## How to run

Requires **Node.js 21 or newer** (needed for `toSorted` and `Object.groupBy`). Check with `node -v`.

```bash
git clone https://github.com/kersy-merissa/week05-arrays-and-array-methods.git
cd week05-arrays-and-array-methods
npm start
```

`npm start` runs `node day1.js`. No `npm install` is needed: the project has no dependencies.

## Questions and answers

Every question is marked in `day1.js` with a `// Q1` … `// Q15` comment.

| Q | Question | Method(s) | Answer |
|---|---|---|---|
| 1 | Print every product name | `forEach` | Avocado, Mango, Irish potato, … |
| 2 | Names in UPPERCASE | `map` | `['AVOCADO', 'MANGO', …]` |
| 3 | All fruits | `filter` | Avocado, Mango, Banana |
| 4 | Out of stock | `filter` | Mango, Rice |
| 5 | Product with id 5 | `find` | Tomato |
| 6 | Index of "Beans" | `findIndex` | 3 |
| 7 | Any product over 1,400 RWF? | `some` | true |
| 8 | All ratings above 3.5? | `every` | true |
| 9 | Total stock | `reduce` | 805 |
| 10 | Total stock value (price × stock) | `reduce` | 390,000 RWF |
| 11 | Average rating (2 decimals) | `reduce` + `toFixed` | 4.21 |
| 12 | Sorted by price, cheapest first, no mutation | `toSorted` | Banana (150) … Rice (1500) |
| 13 | Count per category | `reduce`, `Object.groupBy` | `{ fruit: 3, vegetable: 3, grain: 2 }` |
| 14 | In-stock vegetables A→Z as a string | `filter` → `map` → `toSorted` → `join` | Cabbage, Irish potato, Tomato |
| 15 | 10% discount, rounded, original unchanged | `map` + spread | Avocado 180 … `products[0].price` still 200 |
| ⭐ | `searchProducts(query)`, case-insensitive | `filter` + `includes` | `"an"` → Mango, Beans, Banana |

## Project structure

```
week05-arrays-and-array-methods/
├── day1.js        ← all classwork (Q1–Q15 + challenge)
├── package.json   ← project info + "npm start" script
├── README.md      ← this file
└── .gitignore     ← files Git should not upload
```