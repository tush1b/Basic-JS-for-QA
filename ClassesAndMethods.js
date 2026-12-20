class Car {
    startCar(){
        console.log(`${this.brand} Car started`);
    }

    stopCar(){
        console.log(`${this.brand} Car stopped`);
    }
}

let mycar = new Car();
mycar.brand = "Toyota";
mycar.startCar();
mycar.stopCar();
