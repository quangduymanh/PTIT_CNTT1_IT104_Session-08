function findFirstDivisibleByTwo<T>(arr: T[]): T | undefined {
    return arr.find(item => 
        typeof item === "number" && item % 2 === 0
    );
}

console.log(findFirstDivisibleByTwo([1, 3, 5, 8, 10]));
console.log(findFirstDivisibleByTwo([1, 3, 5]));
console.log(findFirstDivisibleByTwo(["a", "b", "c"]));
