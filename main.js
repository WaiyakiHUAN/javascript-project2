main.js
// =====================
// String Manipulation
// =====================

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// =====================
// Array Functions
// =====================

// 4. Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array (example: remove numbers less than 10)
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}

// =====================
// Mathematical Functions
// =====================

// 8. Factorial
function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence.slice(0, n);
}

// =====================
// Example Calls
// =====================
console.log("Reverse String:", reverseString("hello"));
console.log("Count Characters:", countCharacters("hello"));
console.log("Capitalize Words:", capitalizeWords("hello world from javascript"));

let nums = [5, 12, 3, 19, 7];
console.log("Max:", findMax(nums));
console.log("Min:", findMin(nums));
console.log("Sum:", sumArray(nums));
console.log("Filter >= 10:", filterArray(nums, num => num >= 10));

console.log("Factorial 5:", factorial(5));
console.log("Is 7 Prime?:", isPrime(7));
console.log("Fibonacci (10 terms):", fibonacci(10));
