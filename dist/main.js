"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const sh1 = {
    name: "Ali",
    age: 12,
    isStudent: false,
};
//vazifa 2
function add(a, b) {
    return a + b;
}
console.log(add(2, 2));
//vazifa 3
function greeting() {
    console.log("Hello");
}
greeting();
const user1 = {
    id: 1n,
    name: "Muhammad",
    age: 29,
    isStudent: true,
};
let c1 = "kok";
//vazifa 6
function ageCheck(age) {
    if (age < 0)
        throw new Error("Age cannnot be less than 0");
    throw new Error("Never function");
}
//vazifa 7
function unknownCheck(a) {
    if (typeof a === "string")
        console.log(a.length);
    if (typeof a === "number")
        console.log(a.toExponential(9));
    if (typeof a === "bigint")
        console.log(a + 1n);
    if (typeof a === "boolean")
        console.log(a, "boolen");
    if (typeof a === "object")
        console.log(Object.entries(a));
    if (typeof a === "symbol")
        console.log(Object.entries(a), "Symbol");
}
const a = 7;
unknownCheck(a);
//vazifa 8
class Car {
    name;
    year;
    probeg;
    owner;
    constructor(name, year, probeg, owner) {
        this.name = name;
        this.year = year;
        this.probeg = probeg;
        this.owner = owner;
        this.name = name;
        this.year = year;
        this.probeg = probeg;
        this.owner = owner;
    }
}
const car1 = new Car("maluba", 2033, 0, "No owner");
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
        this.radius = radius;
    }
    get draw() {
        const r = this.radius;
        let result = "";
        for (let y = -r; y <= r; y++) {
            for (let x = -r; x <= r; x++) {
                if (x * x + y * y <= r * r) {
                    result += ".";
                }
                else {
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
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.age = age;
        this.name = name;
    }
}
class It extends Hayvon {
    name;
    age;
    turi;
    constructor(name, age, turi) {
        super(name, age);
        this.name = name;
        this.age = age;
        this.turi = turi;
        this.turi = turi;
    }
}
//vazifa 11
function returnIt(a) {
    return a;
}
//vazifa 12
function Evens(a) {
    if (a.every((val) => typeof val === "number"))
        return a.filter((val) => val % 2 === 0);
    return a;
}
//vazifa 13
const user2 = {
    name: "Ali",
};
//vazifa 14
const user3 = {
    name: "ali",
    age: 12,
};
// /vazifa 15
const readable_array = [12, "as"];
// vazifa 16
function typeNarrowing(a) {
    if (typeof a === "string")
        return a.toUpperCase();
    if (typeof a === "number")
        return a * 2;
    if (typeof a === "bigint")
        return a * 2n;
    if (typeof a === "boolean")
        return !a;
    return a;
}
const res1 = {
    success: true,
    message: "Good",
    data: [{ a: 1 }],
};
// vazifa 18
var MathUtils;
(function (MathUtils) {
    function add(a, b) {
        return a + b;
    }
    MathUtils.add = add;
    function subtract(a, b) {
        return a - b;
    }
    MathUtils.subtract = subtract;
})(MathUtils || (MathUtils = {}));
//vazifa 19-20
function Log(target, propertyName, descriptor) {
    const originalMethond = descriptor.value;
    descriptor.value = function (...args) {
        console.log("Log dekororator ishladi");
        return originalMethond.apply(this, args);
    };
    return descriptor;
}
function Timer(target, propertyName, descriptor) {
    const originalMethond = descriptor.value;
    descriptor.value = function (...args) {
        const start = Date.now();
        const res = originalMethond.apply(this, args);
        const end = Date.now();
        console.log(`${propertyName} took ${end - start}ms`);
        return res;
    };
}
class User {
    greet() {
        console.log("Hello I'am user");
    }
    countToN(n) {
        for (let i = 1; i <= n; i++) {
            console.log(i);
        }
    }
}
__decorate([
    Log
], User.prototype, "greet", null);
__decorate([
    Timer
], User.prototype, "countToN", null);
const user4 = new User();
user4.greet();
user4.countToN(100);
//# sourceMappingURL=main.js.map