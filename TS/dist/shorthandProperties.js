"use strict";
//?           Parent Class  | Child Class | Outside Class |
//? Public    | ✅         | ✅          | ✅
//? Protected | ✅         | ✅          | ❌
//? Private   | ✅         | ❌          | ❌
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    age;
    hobbies;
    constructor(name, age, hobbies) {
        this.name = name;
        this.age = age;
        this.hobbies = hobbies;
    }
    introduceParent() {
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
        // return `${super.introduce()}. I am in grade ${this.grade}`;
        return this.hobbies;
    }
}
const perosn1 = new Person("tohid", 21, ["reading", "painting"]);
console.log(perosn1.introduceParent());
const student4 = new Students("mohammad", 20, ["playing", "coding"], 10);
console.log(student4.introduce());
