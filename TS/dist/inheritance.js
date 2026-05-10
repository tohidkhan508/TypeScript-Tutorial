"use strict";
// *******************************
//* Inheritance in TS
// *******************************
Object.defineProperty(exports, "__esModule", { value: true });
//* Inheritance allows a class to reuse the functionality of an existing class without rewriting it.
//? Inheritance is a mechanism in which one class acquires the property of another class. For example, a child inherits the traits of his/her parents.
class Person {
    name;
    age;
    hobbies;
    constructor(name, age, hobbies) {
        this.name = name;
        this.age = age;
        this.hobbies = hobbies;
    }
    introduce() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old. I love ${this.hobbies.join(", ")}.`;
    }
}
class Students extends Person {
    grade;
    constructor(name, age, hobbies, grade) {
        super(name, age, hobbies);
        this.grade = grade;
    }
    introduce() {
        return `${super.introduce()}. I am in grade ${this.grade}`;
    }
}
const perosn1 = new Person("tohid", 21, ["reading", "painting"]);
const perosn2 = new Person("khan", 22, ["coding", "running"]);
const perosn3 = new Person("rangrej", 20, ["playing", "gaming"]);
const student4 = new Students("mohammad", 20, ["playing", "coding"], 10);
console.log(student4.introduce());
