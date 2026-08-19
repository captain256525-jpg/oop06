
abstract class Shape {
    protected color: string;

    public constructor(color: string) {
        this.color = color;
    }

    public getColor(): string {
        return this.color;
    }
    public abstract calculateArea(): number; 
}
class Circle extends Shape {
    private radius: number;

    constructor(color: string, radius: number) {
        super(color);
        this.radius = radius;
    }
    public calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}
class Square extends Shape {
    private side: number;

    constructor(color: string, side: number) {
        super(color);
        this.side = side;
    }
    public calculateArea(): number {
        return this.side * this.side;
    }
}
function main(): void {
    const circle = new Circle("Red", 5.0);
    const square = new Square("Blue", 4.0);

    console.log(`Circle - Color: ${circle.getColor()}, Area: ${circle.calculateArea()}`);
    console.log(`Square - Color: ${square.getColor()}, Area: ${square.calculateArea()}`);
}

main();