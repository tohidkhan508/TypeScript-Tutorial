// ******************************
// INTERFACE VS TYPE
// ******************************

// 1:
//? Use custom types when you need unions, intersections, or mapped types.
//? Use interfaces when defining object shapes or classes that adhere to a contract.

// 2:
//? Interfaces can extend other interfaces to inherit their members.
//? Custom types can use unions and intersections for more complex type compositions.

// same Interface name treated as one

// type Stud = {
//    name: string;
//    age: number;
// };

// type StudAdrr = {
//     city: string;
//     state: string;
// }

// type Data = Stud | StudAdrr

// const BioData: Data = {
//     name: "tohid",
//     city: "Jodhpur",
//     state: "Rajasthan"
// }

// console.log(BioData);

//* Interface

interface Stud {
  name: string;
  age: number;
}

interface StudAdrr {
  city: string;
  state: string;
}

interface Data extends Stud, StudAdrr {}

class BioData implements Data {
  constructor(
    public name: string,
    public age: number,
    public city: string,
    public state: string,
  ) {}
}

const std1 = new BioData("tohid", 21, "Jodhpur", "Rajasthan");

console.log(BioData);
console.log(std1);

