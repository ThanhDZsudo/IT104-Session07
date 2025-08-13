abstract class Person {
    public name: string;

    public constructor(name: string) {
        this.name = name;
    }

    public displayInfo(): void {
        console.log(`Tên: ${this.name}`);
    }
}

class Student extends Person {
    public id: string;

    public constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }

    public displayInfo(): void {
        console.log(`Mã sinh viên: ${this.id}, Tên: ${this.name}`);
    }
}

class Teacher extends Person {
    public subject: string;

    public constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    public displayInfo(): void {
        console.log(`Tên giáo viên: ${this.name}, Môn học: ${this.subject}`);
    }
}

const student = new Student("Nguyễn Tiến Thành", "11001");
student.displayInfo();

const teacher = new Teacher("Nguyễn Thị A", "Toán");
teacher.displayInfo();