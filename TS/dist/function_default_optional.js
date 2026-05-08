"use strict";
//? Optional and Default Parameters:
Object.defineProperty(exports, "__esModule", { value: true });
//* TypeScript allows you to define optional and default parameters in function.
//* Optional parameter are denoted by appending a ? symbol after the parameter name,
//* and default parameters are specified by providing a default value in the parameter declaration.
// define func
// const greet = (name:string, id:number):string => {
//     return `welcome, ${name} and your id is ${id}`
// }
// // func call
// const emp = greet("tohid", 5)
// console.log(emp);
//* Default parameter
// // define func
// const greet = (name:string, id:number = 1):string => {
//     return `welcome, ${name} and your id is ${id}`
// }
// // func call
// const emp = greet("tohid")
// console.log(emp);
//* Optional parameter
// define func
// const greet = (name: string, id?: number): string => {
//   if (id) {
//     return `welcome, ${name} and your id is ${id}`;
//   } else {
//     return `welcome, ${name}`;
//   }
// };
// // func call
// const emp = greet("tohid");
// console.log(emp);
