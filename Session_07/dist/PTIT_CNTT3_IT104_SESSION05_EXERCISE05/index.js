class Account {
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login() {
        this.isLogin = true;
        console.log(`${this.userName} đã đăng nhập thành công`);
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    }
}
class userAcc extends Account {
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`${this.userName} đã đăng nhập thành công`);
        }
        else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}
let user1 = new userAcc("U001", "Nguyễn Văn A", "123", "user", "active");
user1.login();
user1.logout();
user1.logout();
let user2 = new userAcc("U002", "Nguyễn Văn B", "456", "user", "banned");
user2.login();
user2.logout();
