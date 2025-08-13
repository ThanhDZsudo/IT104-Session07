class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Tên: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("gâu gâu");
    }
}
const cat = new Cat("mèo");
cat.printName();
cat.makeNoise();
const dog = new Dog("Chó");
dog.printName();
dog.makeNoise();
