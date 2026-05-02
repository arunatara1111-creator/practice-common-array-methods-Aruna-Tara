//create drinks and pastries
let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

//logged to drinks and pastries
console.log("Number of drinks:", drinks.length);
console.log("Number of pastries:", pastries.length);

//Access orders
// First drink, last pastry
console.log(drinks[0], pastries[2]);

// Second drink, first pastry
console.log(drinks[1], pastries[0]);

// Third drink, second pastry
console.log(drinks[2], pastries[1]);

//Acess dynamically
let drinkIndex = 0;
let pastryIndex = 1;
console.log("Selected order:", drinks[drinkIndex], pastries[pastryIndex]);

//logged all items in drinks
for (let i = 0; i < drinks.length; i++) {
    console.log("Drink:", drinks[i]);
  }
//new order and track length
  // Add "Flat White"
drinks.push("Flat White");

// Log updated length
console.log("Updated number of drinks:", drinks.length);

// Use variables again after update
let newDrinkIndex = 3;   // Flat White
let newPastryIndex = 2;  // Bagel

console.log("New selected order:", drinks[newDrinkIndex], pastries[newPastryIndex]);