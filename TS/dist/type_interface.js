"use strict";
// ******************************
// INTERFACE VS TYPE
// ******************************
Object.defineProperty(exports, "__esModule", { value: true });
class BioData {
    name;
    age;
    city;
    state;
    constructor(name, age, city, state) {
        this.name = name;
        this.age = age;
        this.city = city;
        this.state = state;
    }
}
const std1 = new BioData("tohid", 21, "Jodhpur", "Rajasthan");
console.log(BioData);
console.log(std1);
