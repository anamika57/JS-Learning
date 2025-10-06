let arr=[1,4,6,3,2,1,9,6,7,2];
console.log(arr);
arr.shift(); //removes from front 
console.log(arr);
arr.unshift(11); //add in front
console.log(arr);
arr.splice(1,4); //removes values from index ,how many 
console.log(arr);
let newArr =arr.slice(2,5); //make a separate array startindex inclusive end exclusive
console.log(newArr);
