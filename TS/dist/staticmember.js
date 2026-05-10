"use strict";
//*******************************
//* STATIC PROPERTIES & METHODS
//*******************************
Object.defineProperty(exports, "__esModule", { value: true });
//* In TypeScript, static methods and properties belong to the class itself rather than to instances of the class. By making methods and properties static, we can access them directly from the class without needing to create an instance of the class. This is useful for utility functions or properties that don't rely on instance-specific data.
//? Example: Math Operations Utility - creating a utility class to perform various mathematical operations.
class MathOperations {
    static PI = Math.PI;
    static add(num1, num2) {
        return num1 + num2;
    }
    static substract(num1, num2) {
        return num1 - num2;
    }
}
console.log(MathOperations.PI);
console.log(MathOperations.add(5, 10));
console.log(MathOperations.substract(10, 5));
