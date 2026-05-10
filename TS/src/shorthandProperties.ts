//?           Parent Class  | Child Class | Outside Class |
//? Public    | ✅         | ✅          | ✅
//? Protected | ✅         | ✅          | ❌
//? Private   | ✅         | ❌          | ❌


class Person {
  constructor(
    public name: string,
    public age: number,
    protected hobbies: string[],
  ) {}

  introduceParent(): string {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old. I love ${this.hobbies.join(", ")}.`;
  }
}

class Students extends Person {
  constructor(
    name: string,
    age: number,
    hobbies: string[],
    public grade: number,
  ) {
    super(name, age, hobbies);
  }

  introduce(): string[] {
    // return `${super.introduce()}. I am in grade ${this.grade}`;
    return this.hobbies;
  }
}

const perosn1: Person = new Person("tohid", 21, ["reading", "painting"]);

console.log(perosn1.introduceParent());

const student4: Students = new Students(
  "mohammad",
  20,
  ["playing", "coding"],
  10,
);

console.log(student4.introduce());
