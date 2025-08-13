class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Mã sinh viên: ${this.id}, Tên: ${this.name}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Tên giáo viên: ${this.name}, Môn học: ${this.subject}`);
    }
}
const student = new Student("Nguyễn Tiến Thành", "11001");
student.displayInfo();
const teacher = new Teacher("Nguyễn Thị A", "Toán");
teacher.displayInfo();
