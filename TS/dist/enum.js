"use strict";
// * ─────────────────────────────
// * Enum in TS
// * ─────────────────────────────
Object.defineProperty(exports, "__esModule", { value: true });
//? Enum in TypeScript are commonly use when you want to represent a set of related values and choose one value from multiple options. Enum provide a convenient way to define a set of rname values and associate them with specific meanings.
//* In TypeScript, when enum constants are not explicitly assigned numeric values, they are automatically assigned incremental numeric values starting from 0. The default numeric value  for the first enum constant is 0, and subsequent enum constants receive values incremented by 1.
// user1 = login => normal user
// user2 = login => admin user
var Roles;
(function (Roles) {
    Roles["user"] = "user";
    Roles["admin"] = "admin";
})(Roles || (Roles = {}));
const user1 = {
    name: "tohid",
    email: "tohidkhan@gmail.com",
    password: "tohid",
    role: Roles.admin,
};
const user2 = {
    email: "tohid@gmail.com",
    password: "khan",
    role: Roles.user,
};
const isAdmin = (user) => {
    const { name, email, role } = user;
    return role === "admin"
        ? `${email} is allow to edit the website`
        : `${email} is not allow to edit the website`;
};
console.log(isAdmin(user1));
console.log(isAdmin(user2));
