class Staff {
    private name: string;
    private salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    public getDetails(): string {
        return "Name: " + this.name + ", Salary: $" + this.salary;
    }
}

class Manager extends Staff {
    private department: string;

    constructor(name: string, salary: number, department: string) {
        super(name, salary);
        this.department = department;
    }

    public getDetails(): string {
        return super.getDetails() + ", Department: " + this.department;
    }
}

class Main {
    public static main(args: string[]): void {
        const employee = new Staff("Alice", 50000);
        const manager = new Manager("Bob", 80000, "Engineering");

        console.log(employee.getDetails());
        console.log(manager.getDetails());
    }
}

Main.main([]);