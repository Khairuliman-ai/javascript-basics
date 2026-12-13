// sort() = method used to sort elements of an array in place.
//          Sort slements as strings in lexicographic order, not alphabetical
//          lexicographic = (alpahabet + numbers + symbols) as string

const fruits = [{name : "banana", color : "yellow", calories : 100},
               {name : "apple", color : "red", calories : 150}, 
               {name : "coconut", color : "white", calories : 200}, 
               {name : "orange", color : "orange", calories : 80}];

// ni untuk banding value a > || < dari b, if a>b, b akan disusun sebelum a, dan vice versa
fruits.sort((a, b) => a.calories - b.calories);
console.log(fruits);             