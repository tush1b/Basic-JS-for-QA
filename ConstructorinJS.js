class Car {

    constructor(brand){
        this.brand=brand;
    }

    startCar(){
        console.log(`${this.brand} Car started`);
    }
    stopCar(){
        console.log(`${this.brand} Car stopped`);
    }
}

let mycar =  new Car("Toyota");

mycar.startCar();
mycar.stopCar();

