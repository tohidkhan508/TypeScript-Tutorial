//? lets one function inside the object. It's more like creating a method in object

//? Very important => call signatures are typically used inside type notation object type notations to decribe the shape of functions within object types.

type Student = {
  name: string;
  age: number;
  gender?: string;
  greet: (country: string) => string; // method call signature
};

const student1: Student = {
  name: "Tohid",
  age: 21,
  greet: (country): string =>
    `Welcome My name is ${student1.name}, I am ${student1.age}yrs old & I am from ${country}`,
};

const student2: Student = {
  name: "Tohid",
  age: 21,
  greet: (country): string =>
    `Welcome My name is ${student1.name}, I am ${student1.age}yrs old & I am from ${country}`,
};

const introduction: (student: Student) => string = (
  student: Student,
): string => {
  const { name, age } = student;
  return `Welcome My name is ${name}, I am ${age}yrs old`;
};

// console.log(introduction(student1));
console.log(student1.greet("India"));
console.log(student2.greet("America"));
