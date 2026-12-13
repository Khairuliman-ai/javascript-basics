// .reduce() = reduce the elements of an array to a 
//             single value

const grades = [75, 50, 90, 80, 65, 95];

const max = grades.reduce(getMax);

console.log(max);

function getMax(accumulator, element){
    return Math.max(accumulator, element);
}