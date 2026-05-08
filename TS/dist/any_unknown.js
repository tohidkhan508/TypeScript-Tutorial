"use strict";
// * ─────────────────────────────
// * Any Type
// * ─────────────────────────────
//? The any type is the most flexible type in TypeScript. It essentially turns of all type checking for the varibales or the expressions it is applied to.
//? you will see any type when you first write the code
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
// let myFavNum: any = 5;
// myFavNum = "Tohid";
// myFavNum = true;
//! useCases
//* Working with Dynamic Data: When dealing with data from dynamic sources like user inputs, network responses, or deserialized JSON objects, the any type can be useful.
//* Migration from JavaScript: When migrating an exi9sting /javaScrip0t code to TypeScript, using the any type can be a convenient way to quick the variables and functions withoput immediately specifying their precise.
// * ─────────────────────────────
// * Unknown Type
// * ─────────────────────────────
//? The unknown type is a safer alternative to any because it still enforces type checking and type safety.
//? Variables of type unknown can hold values of any type, but you must perform type checks or type assertions before using them in specific ways.
// let num2: unknown;
// num2 = 5;
// num2 = "Tohid";
// num2 = true;
// if (typeof num2 === "number") {
//   console.log(num2 + 5);
// } else if (typeof num2 === "boolean") {
//   console.log(num2);
// }
function fetchData() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch("https://api.example.com/data");
        const data = yield response.json();
        return data;
    });
}
function processData() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetchData();
        if (typeof response === "object") {
            // Perform operations on the resposne object
        }
    });
}
