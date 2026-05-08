"use strict";
//? lets one function inside the object. It's more like creating a method in object
Object.defineProperty(exports, "__esModule", { value: true });
const student1 = {
    name: "Tohid",
    age: 21,
    greet: (country) => `Welcome My name is ${student1.name}, I am ${student1.age}yrs old & I am from ${country}`,
};
const student2 = {
    name: "Tohid",
    age: 21,
    greet: (country) => `Welcome My name is ${student1.name}, I am ${student1.age}yrs old & I am from ${country}`,
};
const introduction = (student) => {
    const { name, age } = student;
    return `Welcome My name is ${name}, I am ${age}yrs old`;
};
// console.log(introduction(student1));
console.log(student1.greet("India"));
console.log(student2.greet("America"));
