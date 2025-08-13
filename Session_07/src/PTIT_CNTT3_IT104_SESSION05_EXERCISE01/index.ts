class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    public constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public getName(): string {
        return this.name;
    }

    public getCompany(): string {
        return this.company;
    }

    public getPhone(): string {
        return this.phone;
    }

    public printInfo(): void {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, Số điện thoại: ${this.phone}`);
    }
}

class Manager extends Employee {
    public teamSize: number;

    public constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    public printInfo(): void {
        super.printInfo();
        console.log(`Số lượng thành viên: ${this.teamSize}`);
    }
}

let employee = new Employee("Nguyen Van A", "PTIT", "0123456789");
employee.printInfo();