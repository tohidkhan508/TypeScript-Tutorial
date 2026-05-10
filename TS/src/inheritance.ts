// *******************************
//* Inheritance in TS
// *******************************

//* Inheritance allows a class to reuse the functionality of an existing class without rewriting it.
//? Inheritance is a mechanism in which one class acquires the property of another class. For example, a child inherits the traits of his/her parents.

class Person {
  name: string;
  age: number;
  hobbies: string[];

  constructor(name: string, age: number, hobbies: string[]) {
    this.name = name;
    this.age = age;
    this.hobbies = hobbies;
  }

  introduce(): string {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old. I love ${this.hobbies.join(", ")}.`;
  }
}

class Students extends Person {
  grade;
  constructor(name: string, age: number, hobbies: string[], grade: number) {
    super(name, age, hobbies);
    this.grade = grade;
  }

  introduce(): string {
    return `${super.introduce()}. I am in grade ${this.grade}`;
  }
}

const perosn1: Person = new Person("tohid", 21, ["reading", "painting"]);
const perosn2: Person = new Person("khan", 22, ["coding", "running"]);
const perosn3: Person = new Person("rangrej", 20, ["playing", "gaming"]);
const student4: Person = new Students(
  "mohammad",
  20,
  ["playing", "coding"],
  10,
);

console.log(student4.introduce());
