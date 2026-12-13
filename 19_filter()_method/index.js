// .filter() = accepts the elements in an array that met the conditions,
//  then return a new array

const numbers = [1, 2, 3, 4, 5];
const number = numbers.filter(searchNumber);

console.log(number);

function searchNumber(element){
    return element > 3;
}