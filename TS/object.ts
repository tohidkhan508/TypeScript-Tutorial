//* In TypeScript, objects are used to represent data with key value pairs. Each key in the object is a string (or a symbol in ES6) that maps to a value.

//? Let's consider a real-life example of representing a person's information using TypeScript objects
//? Person -> name, age, isStudent, address{city, country}

const person: {
  name: string;
  age: number;
  isStudent: boolean;
  address: { city: string; country: string };
} = {
  name: "Tohid",
  age: 21,
  isStudent: true,
  address: {
    city: "Jodhpur",
    country: "India",
  },
};

// Todo Accessing the object data
console.log(person.address.country);

// Todo Updating object properties
person.address.country = "America";
console.log(person.address.country);
