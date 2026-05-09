//* Generics in TypeScript allow you to create reusable components or functions that can work with multiple data types.

// function logAndReturn(value: number | string|boolean): number | string|boolean {
//   console.log(value);
//   return value;
// }

// const numberResult = logAndReturn(42)
// const stringResult  = logAndReturn("Hello, Generics!");
// const booleanResult = logAndReturn(true)

// console.log(numberResult);
// console.log(stringResult);
// console.log(booleanResult);


// Generic function to log and return an input value
function logAndReturn<Type>(value:Type):Type {
  return value;
}

// Using the generic function with different types
const numberResult = logAndReturn<number>(42)
const stringResult  = logAndReturn<string>("Hello, Generics!");
const booleanResult = logAndReturn<boolean>(true)

console.log(numberResult);
console.log(stringResult);
console.log(booleanResult);
