"use strict";
//! Function Declaration:
// * You can declare a function suing the function keyword, followed by the function name, a lastv list of parameters enclosed in parentheses, and a return type.
// * The function body contains the code that will be executed when the function its called.
Object.defineProperty(exports, "__esModule", { value: true });
//! Fucntion Invocation:
//* To execute a function, you simply invoke it by using its name followed by parentheses.
//* You can provide arguments (actual values) for the parameters defined in the function declaration.
// Greeting function
// function greet(name: string, id: number) {
//   console.log(`Welcome, ${name} and your id is ${id}`);
// }
// // function call
// greet("Tohid", 1);
// using arrow function
// const greet = (name: string, id: number) => {
//   console.log(`Welcome, ${name} and your id is ${id}`);
// }
// // function call
// greet("Tohid", 1);
//! Function return: How do you the specify the return type of a function in TypeScript?
//* To specify the return type of a function, you can use the colon (:) followed by the desired type after the function's parameter list.
// const greet = (name: string, id: number): string => {
// return `Welcome, ${name} and your id is ${id}`;
// }
// // function call
// console.log(greet("Tohid", 1))
//TODO Practice Time
//? Write a function is called isPalindrome that takes a string as a parameter and returns true if the string is a palindrome (reads the same forwards and backwards), and false otherwise.
// const isPalindrome = (palin:string):boolean => {
//     const myPaline = palin.split("").reverse().join("")
//     return myPaline === palin
// }
// console.log(isPalindrome("12321"))
