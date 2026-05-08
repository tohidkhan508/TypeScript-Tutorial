"use strict";
//* Type inference in TypeScript refers to the ability of the TypeScript compiler to automatically determine and assign types to variables, expressions, and function return values based on their usage and context in the code.
Object.defineProperty(exports, "__esModule", { value: true });
let myName = "Tohid";
let myFavNum = 105555;
// myFavNum = true
let firstName = "Tohid"; // The compiler infers the type string for the varibale name.
let age = 21; // The compiler infers the type number for the variable age.
let isValid = true; // The compiler infers the type boolean the varibale isValid.
// todo What are some best prectices for using type inference in TypeScript?
//? Use type inference for simple cases where the assign value clearly indicates the intended type.
//? When in doubt, provide explicit type annotations to make your intensions clear.
//? Avoid relying too heavily on type inference when the assigned value is complex or ambiguous.
//? Regularly review and refector your code to ensure the inferred types and your intensions.
