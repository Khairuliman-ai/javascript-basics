
// Date objects = objects that contain values that represent dates and times
//                 These date object acn be changed and formated

const date = new Date();

//make format
// Date(year, month, day, hour, minute, seconds, ms)
const date1 = new Date(2024, 1, 5, 2, 3);

const year = date.getFullYear();
const month = date.getMonth();
const day = date.getDate();
const hour = date.getHours();
const minutes = date.getMinutes();

//set date
date.setMonth(2);

console.log(month);