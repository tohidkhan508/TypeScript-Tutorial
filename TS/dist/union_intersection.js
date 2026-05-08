"use strict";
//? Union types allow you to specify that a variable can hold values of multiple types. You use the | (pipe) symbol to define a union type.In
// *In TypeScript, when using a union type, it is essential to ensure that at least one of the types in the union includes all the required properties. Failure to do so will result in a type error during compilation.
Object.defineProperty(exports, "__esModule", { value: true });
const inputValue = (value) => { };
inputValue(55);
inputValue("tohid");
inputValue(true);
//* Practice, we'll create a function that can accept different types of arguments and perform different actions based on the type of the input. Suppose we want to create a function that doubles the value if the input is a number, or converts the input to uppercase if it's a string. To achieve this, we can use a union type to allow the function to accept both numbers and strings.
// Define
const userInput = (value) => {
    if (typeof value === "number") {
        return value * 2;
    }
    else if (typeof value === "string") {
        return value.toUpperCase();
    }
    else {
        throw new Error("Invalid input data");
    }
};
// function call
console.log(userInput(10));
console.log(userInput("tohid"));
const employee = {
    name: "tohid",
    age: 21,
    emp_id: 1111,
    department: "IT",
};
const myPersonalInfo = {
    name: "tohid",
    age: 21,
};
console.log(myPersonalInfo);
const user = { name: "tohid", age: 21 };
const myLocation = { city: "Jodhpur", country: "India" };
// Defined
const createUserProfile = (user, location) => {
    //   return `my name is ${user.name} and I am living in city: ${myLocation.city}`;
    return Object.assign(Object.assign({}, user), location);
};
// call
// console.log(createUserProfile(user, myLocation));
const myCompleteInfo = createUserProfile(user, myLocation);
console.log(myCompleteInfo);
