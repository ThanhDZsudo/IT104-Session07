// class Account {
//     public id: number;
//     public username: string;
//     private password: string;
//     public isLogin: boolean;
//     public role: string;
//     constructor(id: number, username: string, password: string, role: string) {
//         this.id = id;
//         this.username = username;
//         this.password = password;
//         this.isLogin = false;
//         this.role = role;
//     }
//     login(password: string): boolean {
//         if (this.password === password) {
//             console.log("Đăng nhập thành công");
//             this.isLogin = true;
//             return true;
//         }
//         return false;
//     }
//     logout(): void {
//         if (this.isLogin == true) {
//             console.log("Đăng xuất thành công");
//             this.isLogin = false;
//         }
//     }
// }
// class userAcc extends Account {
//     status: string;
//     constructor(id: number, username: string, password: string, status: string) {
//         super(id, username, password, "user");
//         this.status = status;
//     }
//     login(password: string): boolean {
//         if (this.status === "active") {
//             console.log("Đăng nhập thành công");
//             return (this.isLogin = true);
//         } else if (this.status === "banned") {
//             console.log("Tài khoản đã bị khóa");
//             return false;
//         }
//         return false;
//     }
// }
// class adminAcc extends Account {
//     constructor(id: number, username: string, password: string) {
//         super(id, username, password, "admin");
//     }
//     banUser(user: userAcc): void {
//         if (user.isLogin) {
//             user.status = "banned";
//             user.logout();
//             console.log(`User ${user.username} has been banned.`);
//         } else {
//             console.log(`User ${user.username} is not logged in.`);
//         }
//     }
// }
// const user = new userAcc(1, "user1", "password123", "active");
// user.login("password123");
// const admin = new adminAcc(2, "admin1", "adminpass");
// admin.banUser(user);