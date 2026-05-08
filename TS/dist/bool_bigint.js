"use strict";
// * ─────────────────────────────
// * Boolean Type
// * ─────────────────────────────
// ? In TypeScript, the boolean type represent a value that can be either true or false. It is one of the basic primitive types in the language.
Object.defineProperty(exports, "__esModule", { value: true });
// let isMyNameTohid: boolean = true;
// let isDone: boolean = true;
// let hasStarted: boolean = false;
//! Questions: Check Even Number
//* Write a TypeScript function called isEven that takes a number as a parameter and returns true if the number is even and false otherwise.
// function isEven(a:number):boolean {
//     return a % 2 === 0
// }
// func call
// console.log(isEven(5))
// todo write a TypeScript function called isDivisibleBy4and8 that take as a parameter and returns true if the number is divisible by both 4
// function isDivisibleBy4and8(a:number):boolean {
//     return a % 4 === 0 && a % 8 === 0
// }
// func call
// console.log(isDivisibleBy4and8(2))
// * ─────────────────────────────
// * BigInt Type
// * ─────────────────────────────
//? It is a built-in type that allows you to work with numbers that are larger than the range supported by the regular number type.
//? BigInt literals are written by appending the n suffix to an integer literals
//? In JS we can't read the whole numbers beyond to raise to power 53
// let maxNumber = Number.MAX_SAFE_INTEGER
// let bigNumber:bigint = 9007199254740991n
// console.log(bigNumber)
// let anotherBigNumber = BigInt("9007199254740991")
// console.log(anotherBigNumber)
