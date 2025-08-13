class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: string;

    public constructor(name: string, speed: number, id: string) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    public slowDown(): void {
        if (this.speed > 0) {
            this.speed -= 10;
            if (this.speed < 0) {
                this.speed = 0;
            }
        }
    }

    public speedUp(): void {
        this.speed += 10;
    }

    public showSpeed(): void {
        console.log(`Tốc độ hiện tại của ${this.name} (ID: ${this.id}): ${this.speed} km/h`);
    }
}

class Bicycle extends Vehicle {

    public constructor(name: string, speed: number, id: string) {
        super(name, speed, id);
        this.speed = speed;
    }

    public showInfo(): void {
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

