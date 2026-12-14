
let fruits =["Mango","Apple","Kiwi","Banana",[5,6,7],6334,true];
console.log(fruits[0]);
console.log(fruits[5]);
console.log(fruits.length);
console.log(fruits.push("Orange"));
console.log(fruits);
console.log("-----------");
console.log(fruits.pop());
console.log(fruits);
console.log("-----------");
// This will remove the first element of the array
fruits.shift();
console.log(fruits);
console.log(fruits[0]);
console.log("-----------");
// This will add an element at the beginning of the array
fruits.unshift("Grapes");
console.log(fruits);
console.log(fruits[0]);

console.log("-----------");
// fruits[4] = 77798;
console.log(fruits[4][0]);
