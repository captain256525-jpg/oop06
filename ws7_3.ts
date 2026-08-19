class Character {
    protected name: string;
    protected health: number;
    protected level: number;

    public constructor(name: string, health: number, level: number) {
        this.name = name;
        this.health = health;
        this.level = level;
    }

    public takeDamage(damageAmount: number): void {
        this.health -= damageAmount;
        console.log(this.name + " takes " + damageAmount + " damage. Remaining health: " + this.health);
    }

    public attack(): void {
        console.log(this.name + " performs a basic attack.");
    }
}

class Mage extends Character {
    private mana: number;

    public constructor(name: string, health: number, level: number, mana: number) {
        super(name, health, level); 
        this.mana = mana;
    }

    public attack(): void {
        console.log(this.name + " attacks with a Spell!");
    }
}

class Warrior extends Character {
    private stamina: number;

    public constructor(name: string, health: number, level: number, stamina: number) {
        super(name, health, level);
        this.stamina = stamina;
    }

    public attack(): void {
        console.log(this.name + " attacks with a Sword!");
    }
}

const mage = new Mage("Eldoria", 80, 5, 100);
const warrior = new Warrior("Garrosh", 120, 5, 80);

mage.attack();
warrior.attack();

mage.takeDamage(15);
warrior.takeDamage(25);