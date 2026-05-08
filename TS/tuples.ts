//* In TypeScript, tuples are a data structure that allows you to store a fixed-size collection of elements of different types. They are similar to arrays, but eith a key difference: the types of elements tuple are fixed and the declared at the time of creation, whereas arrays can hold elements of the same type, and their size can vary.

//? Real-life example of using tuples in TypeScript:

//? Let's consider a scenario where you want to represnt a person's a basic information, including their name, age, and whether they have drivers licence. Using a tuple can be an appropriate choice because these three elements have a specific order and type.

// Defining a tuple type for a person information
type PerosnInfo = readonly [string, number, boolean];

// Function to display person information
const dispalyPersonInfo: (person: PerosnInfo) => void = (
  person: PerosnInfo,
): void => {
  const [name, age, hasDriverLicense] = person;
  console.log(
    `Name ${name}, Age: ${age}, Driver's License: ${hasDriverLicense ? "Yes" : "No"}`,
  );
};

// Example usage
const person1: PerosnInfo = ["tohid", 21, true];
const person2: PerosnInfo = ["khan", 22, false];

dispalyPersonInfo(person1);
dispalyPersonInfo(person2);
