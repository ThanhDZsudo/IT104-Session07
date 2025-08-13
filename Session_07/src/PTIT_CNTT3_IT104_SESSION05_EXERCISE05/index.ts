class Account {
    public id: string;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    public constructor(id: string, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    public login(): void {
        this.isLogin = true;
        console.log(`${this.userName} đã đăng nhập thành công`);
    }

    public logout(): void {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đăng xuất thành công");
        }
    }
}

class userAcc extends Account {
    public status: string;

    public constructor(id: string, userName: string, password: string, role: string, status: string) {
        super(id, userName, password, role);
        this.status = status;
    }

    public login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`${this.userName} đã đăng nhập thành công`);
        } else if (this.status === "banned") {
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