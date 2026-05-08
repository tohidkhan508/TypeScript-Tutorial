"use strict";
//* In TypeScript, a type alias is a way to give a name to a specific type or combination of types. It allows you to create a custom name for a type, making it easier to reuse and refer to the same type in different parts of your code. Type aliases provide better readability, organization of complex types
Object.defineProperty(exports, "__esModule", { value: true });
const person = {
    name: "Tohid",
    age: 21,
    isStudent: true,
    address: {
        city: "Jodhpur",
        country: "India",
    },
};
const person1 = {
    name: "Tohid",
    age: 21,
    isStudent: true,
    address: {
        city: "Jodhpur",
        country: "India",
    },
};
const person2 = {
    name: "Tohid",
    age: 21,
    isStudent: true,
    address: {
        city: "Jodhpur",
        country: "India",
    },
};
const person3 = {
    name: "Tohid",
    age: 21,
    isStudent: true,
    address: {
        city: "Jodhpur",
        country: "India",
    },
};
const product = {
    name: "Laptop",
    price: 1000,
    quantity: 5
};
//! Calculate total price:
//? Given the product object from the previous question, write a function called calculateTotalPriceand return the total price (price * quantity) of the product.
const calculateTotalPrice = (product) => {
    return `${product.name} total cost ${product.price * product.quantity}`;
};
console.log(calculateTotalPrice(product));
