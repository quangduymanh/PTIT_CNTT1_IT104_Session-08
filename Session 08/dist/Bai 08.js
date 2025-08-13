"use strict";
function partialUpdate(obj, updates) {
    return Object.assign(Object.assign({}, obj), updates);
}
const person = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person, { age: 31 }));
console.log(partialUpdate(person, { name: 'Bob', job: 'Designer' }));
