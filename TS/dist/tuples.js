"use strict";
//* In TypeScript, tuples are a data structure that allows you to store a fixed-size collection of elements of different types. They are similar to arrays, but eith a key difference: the types of elements tuple are fixed and the declared at the time of creation, whereas arrays can hold elements of the same type, and their size can vary.
Object.defineProperty(exports, "__esModule", { value: true });
// Function to display person information
const dispalyPersonInfo = (person) => {
    const [name, age, hasDriverLicense] = person;
    console.log(`Name ${name}, Age: ${age}, Driver's License: ${hasDriverLicense ? "Yes" : "No"}`);
};
// Example usage
const person1 = ["tohid", 21, true];
const person2 = ["khan", 22, false];
dispalyPersonInfo(person1);
dispalyPersonInfo(person2);
