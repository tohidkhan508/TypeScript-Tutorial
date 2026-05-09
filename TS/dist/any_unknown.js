"use strict";
// * ─────────────────────────────
// * Any Type
// * ─────────────────────────────
//? The any type is the most flexible type in TypeScript. It essentially turns of all type checking for the varibales or the expressions it is applied to.
//? you will see any type when you first write the code
Object.defineProperty(exports, "__esModule", { value: true });
// let myFavNum: any = 5;
// myFavNum = "Tohid";
// myFavNum = true;
//! useCases
//* Working with Dynamic Data: When dealing with data from dynamic sources like user inputs, network responses, or deserialized JSON objects, the any type can be useful.
//* Migration from JavaScript: When migrating an exi9sting /javaScrip0t code to TypeScript, using the any type can be a convenient way to quick the variables and functions withoput immediately specifying their precise.
// * ─────────────────────────────
// * Unknown Type
// * ─────────────────────────────
//? The unknown type is a safer alternative to any because it still enforces type checking and type safety.
//? Variables of type unknown can hold values of any type, but you must perform type checks or type assertions before using them in specific ways.
// let num2: unknown;
// num2 = 5;
// num2 = "Tohid";
// num2 = true;
// if (typeof num2 === "number") {
//   console.log(num2 + 5);
// } else if (typeof num2 === "boolean") {
//   console.log(num2);
// }
async function fetchData() {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    return data;
}
async function processData() {
    const response = await fetchData();
    if (typeof response === "object") {
        // Perform operations on the resposne object
    }
}
