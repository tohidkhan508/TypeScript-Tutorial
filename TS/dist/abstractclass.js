"use strict";
//* Abstract classes provide a way to define common properties and methods that multiple derived classes can share. This promotes code reuse and helps establish a common interface for related classes.
//* abstract class cannot be instantiated
Object.defineProperty(exports, "__esModule", { value: true });
//* abstract classes focus on class inheritance and sharing common functionality,
//* whereas the useContext hook in React focuses on managing global state and allowing components to consume that state.
// abstract class PerObj {
//     name: string;
//     age: number;
// }
// class Person: PerObj = {
//   name: "tohid",
//   age: 21,
// };
// class person1: PerObj = {
//   name: "khan",
//   age: 22,
// };
// class person3: PerObj = {
//   name: "rangrej",
//   age: 20,
// };
//? Example: Shape Hierarchy
//? Suppose you're building a graphics application, and you want to create a hierarchy of different shapes. You can use an abstract base class Shape to define common properties and methods that all shapes share.
class Shape {
    color;
    constructor(color) {
        this.color = color;
    }
}
class Circle extends Shape {
    color;
    radius;
    constructor(color, radius) {
        super(color);
        this.color = color;
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
    displayArea = () => {
        console.log(`This is a ${this.color} circle with radius ${this.radius}.`);
    };
}
const circle = new Circle("red", 5);
console.log(circle.calculateArea());
circle.displayArea();
