"use strict";
function mergeObjects(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
const person = { name: "Mạnh", age: 20 };
const job = { title: "Kỹ sư", salary: 1500 };
const merged = mergeObjects(person, job);
console.log(merged);
