function partialUpdate<T>(obj: T, updates: Partial<T>): T {
    return { ...obj, ...updates };
}

const person = { name: 'Alice', age: 30, job: 'Developer' };

console.log(partialUpdate(person, { age: 31 }));

console.log(partialUpdate(person, { name: 'Bob', job: 'Designer' }));
