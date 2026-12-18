function firstFunction(){
    console.log("Named Function");
}
firstFunction();

const functionExpressionDemo = function(){
    console.log("Function Expression");
}

functionExpressionDemo();

// Anonymous functions

(function(){
    console.log("Anonymous Function");
})();

// Arrow function

(()=>{
    console.log("Arrow Function");
    console.log("Demo Arrow Function");
}) ();

// Callback functions

function assembleCar(name,callback){
 console.log(name +" car Assemble started");
 console.log(name + "  car is ready");
 callback();
}

function runCar(){
    console.log("Car started and running");
}

assembleCar("Toyota",runCar);

function addNumber(a,b,c){
    return a+b+c;
}

addNumber(4,3,5);
