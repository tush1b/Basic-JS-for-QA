for(let i=0;i<5;i++){
    console.log("Hello World");
}
 
console.log("---------");

let i=0;
while(i<5){
 console.log("Hello World!");
 i++;
}

console.log("---------");

let y=0;
do{
 console.log("RCV Academy");
 y++;
}while(y<5);

console.log("---------");
// for of loop
let cars = ["Honda","Kia","Ford","Toyota"];
for(let car of cars){
    console.log(car);
}

console.log("---------");
// for in loop

let vehicle = {
    name :"Toyota",
    year : 2020,
    color : "Silver"
}
for(let key in vehicle){
    console.log(vehicle[key]);
}
