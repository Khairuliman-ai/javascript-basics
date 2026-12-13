// .find() = filter and get the first element met the condition

const numbers = [1, 2, 3, 4, 5];

const number = numbers.find(num);

console.log(number);

function num(element){
    return element === 2;
}