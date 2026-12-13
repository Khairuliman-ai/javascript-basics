
const fruits = [{name : "banana", color : "yellow", calories : 100},
               {name : "apple", color : "red", calories : 150}, 
               {name : "coconut", color : "white", calories : 200}, 
               {name : "orange", color : "orange", calories : 80}];

console.log(fruits[0].name);

//.map()
const fruitName = fruits.map(fruit => fruit.name);
console.log(fruitName);

//.filter()
const highCalFruits = fruits.filter(fruit => fruit.calories >= 100);
console.log(highCalFruits);