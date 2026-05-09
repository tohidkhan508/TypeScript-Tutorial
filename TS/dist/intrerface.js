"use strict";
//* In TypeScript, an interface is a powerful feature that allows you to define a contract for an object's shape. It specifies the properties and their types that an object must have to be considered of that particular interface type. Interfaces are primarily used for type-checking during development and do not generate any JavaScript code at runtime.
Object.defineProperty(exports, "__esModule", { value: true });
const greet = {
    name: "tohid",
    age: 21,
};
const product = {
    name: "Laptop",
    price: 1000,
    quantity: 5,
};
const product2 = {
    name: "PC",
    price: 10000,
    quantity: 10,
};
//! Calculate Total Price:
//? Given the product object from the previous question, write a function called calculateTotalPrice that calculates and returns the total price (price * quantity) of the product.
const calculateTotalPrices = (product) => {
    const { price, quantity } = product;
    return price * quantity;
};
// call
console.log(calculateTotalPrices(product));
console.log(calculateTotalPrices(product2));
