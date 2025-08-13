class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown() {
        if (this.speed > 0) {
            this.speed -= 10;
            if (this.speed < 0) {
                this.speed = 0;
            }
        }
    }
    speedUp() {
        this.speed += 10;
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại của ${this.name} (ID: ${this.id}): ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id) {
        super(name, speed, id);
        this.speed = speed;
    }
    showInfo() {
        console.log(`Tên: ${this.name}, ID: ${this.id}, Tốc độ: ${this.speed} km/h`);
    }
}
let bicycle = new Bicycle("Xe đạp thể thao", 20, "101");
bicycle.showInfo();
bicycle.speedUp();
bicycle.showSpeed();
bicycle.showInfo();
bicycle.slowDown();
bicycle.showSpeed();
