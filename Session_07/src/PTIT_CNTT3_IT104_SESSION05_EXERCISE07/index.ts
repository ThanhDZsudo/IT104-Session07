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
// const mySaving = new SavingsAccount("123456789", 5000, 0.05);

// mySaving.deposit(2000);
// mySaving.withdraw(3000);
// mySaving.withdraw(4000);
// mySaving.withdraw(4000 - 2000);

// mySaving.showHistory();