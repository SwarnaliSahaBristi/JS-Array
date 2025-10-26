const number =[10,8,16,26,9,85];
// console.log(number);
// number.sort();
// console.log(number);
//ascending
const sorted_number=number.sort(function(a,b){return a-b})
console.log(sorted_number);

//descending
const sorted_number_desc=number.sort(function(a,b){return b-a})
console.log(sorted_number);