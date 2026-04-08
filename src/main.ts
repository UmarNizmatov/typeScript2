// vazifa 1
interface ShaxsInterface {
  name: string;
  age: number;
  isStudent: boolean;
}
const sh1: ShaxsInterface = {
  name: "Ali",
  age: 12,
  isStudent: false,
};
//vazifa 2
function add(a: number, b: number): number {
  return a + b;
}
console.log(add(2, 2));
//vazifa 3
function greeting(): void {
  console.log("Hello");
}
greeting();
//vazifa 4
interface UserInterface extends ShaxsInterface {
  readonly id: BigInt;
}
const user1: UserInterface = {
  id: 1n,
  name: "Muhammad",
  age: 29,
  isStudent: true,
};
//vazifa 5
type colors = "qizil" | "yashil" | "kok";
let c1: colors = "kok";
//vazifa 6
function ageCheck(age: number): never {
  if (age < 0) throw new Error("Age cannnot be less than 0");
  throw new Error("Never function");
}
//vazifa 7
function unknownCheck(a: unknown): void {
  if (typeof a === "string") console.log((a as string).length);
  if (typeof a === "number") console.log((a as number).toExponential(9));
  if (typeof a === "bigint") console.log((a as bigint) + 1n);
  if (typeof a === "boolean") console.log(a as boolean, "boolen");
  if (typeof a === "object") console.log(Object.entries(a as object));
  if (typeof a === "symbol") console.log(Object.entries(a as symbol), "Symbol");
}
const a: unknown = 7;
unknownCheck(a);
//vazifa 8
class Car {
  constructor(
    public name: string,
    public year: number,
    protected probeg: number,
    private owner: string,
  ) {
    this.name = name;
    this.year = year;
    this.probeg = probeg;
    this.owner = owner;
  }
}
const car1 = new Car("maluba", 2033, 0, "No owner");
//vazifa 9
interface drawingInterface {
  get draw(): string;
}
class Circle implements drawingInterface {
  constructor(public radius: number) {
    this.radius = radius;
  }
  get draw(): string {
    const r = this.radius;

    let result = "";

    for (let y = -r; y <= r; y++) {
      for (let x = -r; x <= r; x++) {
        if (x * x + y * y <= r * r) {
          result += ".";
        } else {
          result += " ";
        }
      }
      result += "\n";
    }

    return result;
  }
}
const circle1 = new Circle(30);
console.log(circle1.draw);
//vazifa 10
class Hayvon {
  constructor(
    public name: string,
    public age: number,
  ) {
    this.age = age;
    this.name = name;
  }
}
class It extends Hayvon {
  constructor(
    public name: string,
    public age: number,
    public turi: string,
  ) {
    super(name, age);
    this.turi = turi;
  }
}
//vazifa 11
function returnIt<T>(a: T): T {
  return a;
}
//vazifa 12
function Evens<T>(a: T[]): T[] {
  if (a.every((val) => typeof val === "number"))
    return a.filter((val) => val % 2 === 0);
  return a;
}
//vazifa 13
const user2: Partial<UserInterface> = {
  name: "Ali",
};
//vazifa 14
const user3: Pick<UserInterface, "name" | "age"> = {
  name: "ali",
  age: 12,
};
// /vazifa 15

const readable_array: readonly any[] = [12, "as"];

// vazifa 16
function typeNarrowing(a: any): any {
  if (typeof a === "string") return a.toUpperCase();
  if (typeof a === "number") return a * 2;
  if (typeof a === "bigint") return a * 2n;
  if (typeof a === "boolean") return !a;
  return a;
}

//vazifa 17
interface apiResponseInterface<T> {
  success: boolean;
  message: string;
  data: T;
}
const res1: apiResponseInterface<object[]> = {
  success: true,
  message: "Good",
  data: [{ a: 1 }],
};

// vazifa 18
namespace MathUtils {
  export function add(a: number, b: number): number {
    return a + b;
  }
  export function subtract(a: number, b: number): number {
    return a - b;
  }
}
//vazifa 19-20-22
function Log(
  target: any,
  propertyName: string,
  descriptor: PropertyDescriptor,
) {
  const originalMethond = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log("Log dekororator ishladi");
    return originalMethond.apply(this, args);
  };
  return descriptor;
}
function Timer(
  target: any,
  propertyName: string,
  descriptor: PropertyDescriptor,
) {
  const originalMethond = descriptor.value;
  descriptor.value = function (...args: any[]) {
    const start = Date.now();

    const res = originalMethond.apply(this, args);

    const end = Date.now();
    console.log(`${propertyName} took ${end - start}ms`);
    return res;
  };
}
class User {
  @Log
  greet() {
    console.log("Hello I'am user");
  }
  @Timer
  countToN(n: number) {
    for (let i: number = 1; i <= n; i++) {
      console.log(i);
    }
  }
}
const user4 = new User();
user4.greet();
user4.countToN(100)
