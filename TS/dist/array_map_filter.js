"use strict";
//* Map & Filter Method in Array in TS
Object.defineProperty(exports, "__esModule", { value: true });
const numbers = [1, 2, 3, 4, 5, 6];
//! Map Method
//* The map method creates a new array by applying a provided function to each element of the original array. It transforms each elements and return a new array with the transformed value.
//? 1: Doubling each number
// const doubleData: number[] = numbers.map((curVal:number) => curVal * 2)
// console.log(doubleData);
//? 2: Converting numbers to strings
// const numberToString: string[] = numbers.map((curElm: number) =>
//   curElm.toString(),
// );
// console.log(numberToString);
//! Filter Method
//? 1: Filtering even numbers
const evenNumber = numbers.filter((curElm) => curElm % 2 === 0);
console.log(evenNumber);
//? 2: Filtering numbers to greater than 3
// const greaterNumber: number[] = numbers.filter((curVal: number) => curVal > 3)
// console.log(greaterNumber);
