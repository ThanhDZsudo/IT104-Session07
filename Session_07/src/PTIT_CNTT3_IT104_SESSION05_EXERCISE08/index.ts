// class Account {
//     public accountNumber: string;
//     protected balance: number;
//     protected history: string[];
//     protected status: string;
//     constructor(accountNumber: string, initialBalance: number) {
//         this.accountNumber = accountNumber;
//         this.balance = initialBalance;
//         this.history = [];
//         this.status = "active";
//     }
//     deposit(amount: number): void {
//         if (this.status === "active") {
//             this.balance += amount;
//             this.history.push(`Deposited: ${amount}`);
//             console.log(`Deposited ${amount}. New balance: ${this.balance}`);
//         } else {
//             console.log("Account is not active.");
//         }
//     }
//     withdraw(amount: number): void {
//         if (this.status === "active" && this.balance >= amount) {
//             this.balance -= amount;
//             this.history.push(`Withdrew: ${amount}`);
//             console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
//         } else if (this.status !== "active") {
//             console.log("Account is not active.");
//         } else {
//             console.log("Insufficient funds.");
//         }
//     }
//     showHistory(): void {
//         console.log("Transaction History:");
//         this.history.forEach((entry) => {
//             console.log(entry);
//         });
//     }
// }
// class SavingsAccount extends Account {
//     private interestRate: number;
//     constructor(
//         accountNumber: string,
//         initialBalance: number,
//         interestRate: number
//     ) {
//         super(accountNumber, initialBalance);
//         this.interestRate = interestRate;
//     }
//     withdraw(amount: number): void {
//         if (amount > this.balance) {
//             console.log("Insufficient funds for withdrawal.");
//             return;
//         }
//         this.balance -= amount;
//         this.history.push(`Withdrew: ${amount}`);
//         console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
//     }
// }

// class CheckingAccount extends Account {
//     private overdraftLimit: number;

//     constructor(accountNumber: string, initialBalance: number, overdraftLimit: number) {
//         super(accountNumber, initialBalance);
//         this.overdraftLimit = overdraftLimit;
//     }

//     withdraw(amount: number): void {
//         if (this.status !== "active") {
//             console.log("Account is not active.");
//             return;
//         }

//         if (this.balance - amount >= -this.overdraftLimit) {
//             this.balance -= amount;
//             this.history.push(`Withdrew: ${amount}`);
//             console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
//         } else {
//             console.log("Withdrawal exceeds overdraft limit.");
//         }
//     }
// }

// const myChecking = new CheckingAccount("987654321", 1000, 500);

// myChecking.deposit(500);
// myChecking.withdraw(1200);
// myChecking.withdraw(500);

// myChecking.showHistory();