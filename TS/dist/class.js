"use strict";
// ******************************
// * How to crate a class and also instance of class in TS
// ******************************
Object.defineProperty(exports, "__esModule", { value: true });
// * A class in terms of OOP is a blueprint for creating objects
// * A class is like a blueprint for creating similar things.
// ? In TypeScript, there is a convention to use PascalCase (also known as UpperCamelCase) for class names. This means that class names should start with a capital letter and each subsequent word in the class name should also begin with a capital letter.
class Person {
    name;
    age;
    hobbies;
    constructor(name, age, hobbies) {
        this.name = name;
        this.age = age;
        this.hobbies = hobbies;
    }
}
const perosn1 = new Person("tohid", 21, ["reading", "painting"]);
const perosn2 = new Person("khan", 22, ["coding", "running"]);
const perosn3 = new Person("rangrej", 20, ["playing", "gaming"]);
console.log(perosn1);
console.log(perosn2);
console.log(perosn3);
