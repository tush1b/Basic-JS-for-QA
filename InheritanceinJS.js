class Animal {
    parentCategory(){
        console.log("This is a parent animal category");
    }
}

class Cat extends Animal {
    childCategory(){
        console.log("This is Cat");
    }
}

let cat =  new Cat();
cat.parentCategory();
cat.childCategory();