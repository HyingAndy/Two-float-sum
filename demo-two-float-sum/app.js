// Shewchuk’s Floating-Point Expansion

const Decimal = require('decimal.js');

// Set precision for Decimal.js
Decimal.set({ precision: 50 }); // Set to high precision to handle input numbers

// Shewchuk's Floating-Point Expansion algorithms adapted for Decimal.js

// TwoSum: Computes a + b, returns [sum, error] using Decimal.js
function twoSum(a, b) {
    a = new Decimal(a);
    b = new Decimal(b);
    const sum = a.plus(b);
    const bVirtual = sum.minus(a);
    const aVirtual = sum.minus(bVirtual);
    const bError = b.minus(bVirtual);
    const aError = a.minus(aVirtual);
    const error = aError.plus(bError);
    return [sum, error];
}

// GrowExpansion: Adds a single number b to an expansion e, returns new expansion
function growExpansion(e, b) {
    let q = new Decimal(b);
    const result = [];
    for (let i = 0; i < e.length; i++) {
        const [sum, error] = twoSum(e[i], q);
        if (!error.isZero()) result.push(error);
        q = sum;
    }
    if (!q.isZero()) result.push(q);
    return result;
}

// ExpansionSum: Computes the sum of two expansions
function expansionSum(e, f) {
    let result = e.slice();
    for (let i = 0; i < f.length; i++) {
        result = growExpansion(result, f[i]);
    }
    return result;
}

// Convert a number to an expansion (single term)
function numberToExpansion(x) {
    return [new Decimal(x)];
}

// Sum all terms in an expansion to get final result
function sumExpansion(e) {
    let sum = new Decimal(0);
    for (let i = 0; i < e.length; i++) {
        sum = sum.plus(e[i]);
    }
    return sum;
}

// Main function to compute the sum of numbers using Shewchuk's method
function exactSum(numbers) {
    let result = numberToExpansion(numbers[0]);
    for (let i = 1; i < numbers.length; i++) {
        const next = numberToExpansion(numbers[i]);
        result = expansionSum(result, next);
    }
    return sumExpansion(result);
}

// Test the sum:
// test case 1 OK
// const numbers = [
//     '100.12345678912345',
//     '100',
//     '100.1234'
// ];
// test case 2 OK
// const numbers = [
//      '200.98765432198765',
//       '50',
//       '50.4321'
// ];

// test case 3 accurence at 17th number
// const numbers = [
//      '300.5678901234567878529',
//       '50',
//       '50.4321'
// ];

// test case 4
// const numbers = [
//      '300.56789012345678',
//       '75.0',
//       '25.67891234'
// ];

// test case 5
const numbers = [
     '300.5678901234567878529',
      '1561616515616516561.5',
      '50.4321'
];

const result = exactSum(numbers);
console.log("Exact sum:", result.toFixed(17)); // Output with exact precision