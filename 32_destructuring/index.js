// destructuring = extract values from arrays and objects,
//                 then assign them to variables in a convinient way
//                 [] = to perform array destructuring
//                 {} = to perform object destructuring
//                 5 examples

//-------------- EXAMPLE 1 --------------
// swap the value of two variable

let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a);
console.log(b);

//-------------- EXAMPLE 2 --------------
// swap 2 element in an array

const colors = ["red", "green", "blue", "black", "white"];

[colors[0], colors[4]] = [colors[4], colors[0]];
console.log(colors[0]);
console.log(colors[4]);
console.log(colors);

//-------------- EXAMPLE 3 --------------
// assign array elements to variables

const colors1 = ["red", "green", "blue", "black", "white"];

const [fistColor, secondColor, thirdColor, ...extraColor] = colors1;

console.log(fistColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColor);

//-------------- EXAMPLE 4 --------------
// extract values from objects

const person1 = {
    firstName: "Spongebob",
    lastName: "Squarepant",
    age: "20",
    job: "Fry Cook",
}
const person2 = {
    firstName: "Patrick",
    lastName: "Star",
    age: "18",
}

const {firstName, lastName, age, job = "Unemployed"} = person1;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

//-------------- EXAMPLE 5 --------------
// destructure in function parameters

function displayPerson({firstName, lastName, age, job}){
    console.log(`${firstName}, ${lastName} are ${age} years old and work as a ${job}`);
}

const person3 = {
    firstName: "Sandy",
    lastName: "chic",
    age: 21,
    job: "Scientice"
}

displayPerson(person3);