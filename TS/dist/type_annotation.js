"use strict";
// ? Introduction To Types in Typescript - p-4
// * In TypeScript, type annotaion is a way of explicitly specifying thetype of a variabl,function parameter, or function return value.
Object.defineProperty(exports, "__esModule", { value: true });
// let myFavNum: number = 10;
// let myFullName: string = "tohid khan";
// ! Advantages
//? It helps the TypeScript compiler to
//? enforce type checking and provide type safety during development
//? what operations could we performed on that variable or value
// ? Type annotations are expressedby using a colon (:) followed by the desired typeafter the variable or functionparameter declaration.There ca be space after the colon.
// let myFavNum: number = 10;
// let myFullName: string = "tohid khan";
// myFavNum = "tohid khan";
// console.log(myFavNum.toLocaleString);
// * ─────────────────────────────
// * Number Type
// * ─────────────────────────────
// ? the number type represent numeric values, including integers and floating-point numbers.
// TODO Arithmetic Operations.
//? Number types in TypeScriptsupport arithmetic operationssuch as
//? addition (+), substraction (-), multiplication (*), and division (/).
//? the result on these operations on number also of type number
// let myFavNum: number = 5;
// let myAge: number = 21;
// let pi: number = 3.147;
// let myNegVal: number = -5;
// let invalidResult: number = myAge + "years"
// console.log(invalidResult);      // not valid: false
// let invalidValue: number = "123";
// console.log(invalidValue);      // not valid: false
// let computedValue: number = Math.sqrt(16);
// console.log(computedValue)    // valid: true
// let nanValue:number = NaN
// console.log(nanValue)   // invalid value: false
// * ─────────────────────────────
// * String Type
// * ─────────────────────────────
//* Any value under single of double quotes are treated as string, Also any exp. result string as output
// let myFullName = "Tohid khan"
// let myFirstName = "tohid"
// let myLastName = "khan"
// myFullName = myFirstName + myLastName
// console.log(myFullName)
// ! Here are some practice questions relatedto string in TypeScript:
// todo String Initialization:
//? Declare a variable message of type string and assign the value "Hello, TypeScript"
// let message:string = "Hello, TypeScript!"
// console.log(message)
// todo concatenation
// ? Create two variable firstName and lastName of type string and assign them your first name and last name, respectively. Conctenate the two variables and store the result in a variable called fullName.
// todo string Length
// ? Declare a variable sentence of type string and assign it a sentence of your choice. Find the length of the string and store in it a variable called sentenceLength.
// let sentence:string = "hy my name is tohid"
// let sentenceLength:number = sentence.length
// console.log(sentenceLength)
// todo Uppercase and Lowercase:
// ? Declare a variable text of type string and assign it a sentence of your choice. Convert the entire sentence to uppercase and store the result in a variable called uppercaseText then convert the entire sentence to lowercase and store the result in a variable called lowercaseText.
// let text:string = "hy my name is tohid"
// let uppercaseText:string = text.toUpperCase()
// let lowercaseText:string = text.toLowerCase()
// console.log(uppercaseText)
// console.log(lowercaseText)
