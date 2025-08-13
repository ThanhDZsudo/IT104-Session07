class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getName() {
        return this.name;
    }
    getCompany() {
        return this.company;
    }
    getPhone() {
        return this.phone;
    }
    printInfo() {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, Số điện thoại: ${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        super.printInfo();
        console.log(`Số lượng thành viên: ${this.teamSize}`);
    }
}
let employee = new Employee("Nguyen Van A", "PTIT", "0123456789");
employee.printInfo();
