let str1 = "Hello123 &^&^&^&^&^";
let str2 = '    Hello123 it\'s a string    ';
let str3= `Hello123`;
let str4 = "Hello it is a 'MORNING'";
let str5 =` hello it\'s a string "NOW" `;
let str6 = "Hello it's \"Now \" ";


let firstName = "RCV";
let lastName ="Academy";

console.log(`Welcome to ${firstName} ${lastName}`);



console.log(str1);
console.log(str2);
console.log(str3);
console.log(str4);
console.log(str5);
console.log(str6);
console.log(str1+str3);
console.log(str1.length);
console.log(str1[0]);
console.log(str1.toUpperCase());
console.log(str2.trim());

console.log(str1.startsWith("Hello"));
console.log(str1.startsWith("RCV"));
console.log(str1.slice(4,8));
console.log(str1.replace("&^&^&^&^&^","Hello"));