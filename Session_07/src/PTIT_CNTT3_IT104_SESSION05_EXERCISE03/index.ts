abstract class Animal {
    public name: string;

    public constructor(name: string) {
        this.name = name;
    }

    abstract makeNoise(): void;

    public printName(): void {
        console.log(`Tên: ${this.name}`);
    }
}

class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    public makeNoise(): void {
        console.log("gâu gâu");
    }
}


const cat = new Cat("mèo");
cat.printName();
cat.makeNoise();

const dog = new Dog("Chó");
dog.printName();
dog.makeNoise();