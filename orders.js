// orders.js
// Simple café order tracker using a 2D array and .length for dynamic sizing

// Task 1: Create the Order System (2D array)
const orders = [
  ["Latte", "Tea", "Espresso"],      // drinks (row 0)
  ["Croissant", "Muffin", "Bagel"]   // pastries (row 1)
];

// Task 2: Log the number of drinks and pastries using .length
console.log("Task 2: Counts using .length");
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);
console.log();

// Task 3: Access orders using bracket notation (hardcoded combos)
console.log("Task 3: Hardcoded bracket notation combos");
// 1) first drink and last pastry
console.log("Combo 1 - first drink:", orders[0][0], "| last pastry:", orders[1][orders[1].length - 1]);
// 2) second drink and first pastry
console.log("Combo 2 - second drink:", orders[0][1], "| first pastry:", orders[1][0]);
// 3) last drink and second pastry
console.log("Combo 3 - last drink:", orders[0][orders[0].length - 1], "| second pastry:", orders[1][1]);
console.log();

// Task 4: Access orders dynamically with variables
console.log("Task 4: Dynamic access using index variables");
let drinkIndex = 1;    // will access the second drink ("Tea")
let pastryIndex = 2;   // will access the third pastry ("Bagel")
console.log("Dynamic access:", "drink =", orders[0][drinkIndex], ", pastry =", orders[1][pastryIndex]);
console.log();

// Task 5: Loop that logs all items in the drink category using .length
console.log("Task 5: Loop through all drinks (uses .length)");
for (let i = 0; i < orders[0].length; i++) {
  console.log("-", orders[0][i]);
}
console.log();

// Task 6: Add a new order "flat white" to drinks dynamically & track length
console.log("Task 6: Add new order and show updated length");
orders[0].push("flat white");
console.log("Added 'flat white'. Updated number of drinks:", orders[0].length);

// Declare two variables and use them with bracket notation to log the selected order dynamically
const row = 0;                      // 0 = drinks row, 1 = pastries row
const col = orders[0].length - 1;   // last item in drinks (the newly added one)
console.log("Selected dynamically with variables:", orders[row][col]);

// Extra: show final state (for verification)
console.log();
console.log("Final orders array:", JSON.stringify(orders));

module.exports = { orders };
