"use strict";
//! Array in TS
Object.defineProperty(exports, "__esModule", { value: true });
//? In TypeScript, you can create and initialize arrays using various approaches
// a) Using square brackets:
// const numbers: number[] = [1, 2, 3, 4, 5, 6];
// b) Using the Arrray contructor:
// const numbers1: number[] = new Array(1, 2, 3, 4, 5, 6);
// c) Using the Array.of method:
const names = Array.of("tohid", "khan", "developer");
// Operation: Accessing elements using index:
//? You can access individual elements of an array using square brackets notations with the index of the element. Remember that array indicates from 0.
console.log(names[1]);
