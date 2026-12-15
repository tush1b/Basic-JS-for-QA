const car = {
    manufacturer : "Kia",
    year : 2026,
    color : "Silver",
    starts : function(){
      console.log("Car started");
    }
}

//Dot Notation
console.log(car.manufacturer);

//Bracket notation
console.log(car["year"]);

car.color= "Red";
car["year"]=2010;
console.log(car);
car.starts();