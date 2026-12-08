let attendance = 80;
let feepaid = true;

let canattendexam = attendance >= 75 && feepaid;

console.log(canattendexam);

// Exercise 1 – AND operator

// Predict the output:
// console.log(10 > 5 && 20 > 10); true
// console.log(10 > 5 && 20 < 10); false
// console.log(5 > 10 && 20 > 10); false

// Exercise 2 – OR operator

// Predict the output:
// console.log(10 > 5 || 20 < 10); true
// console.log(10 < 5 || 20 < 10); false
// console.log(10 < 5 || 20 > 10); true

// Exercise 3 – NOT operator

// Predict the output:
// console.log(!true); false
// console.log(!false); true

// let isStudent = true;
// console.log(!isStudent); false

// Exercise 4 – Combined operators

// Create these variables:
// let age = 20;
// let hasLicense = true;
// let hasCar = false;

// console.log(age >= 18 && hasLicense); true
// console.log(hasLicense || hasCar); true
// console.log(!hasCar); true
// console.log(age >= 18 && hasLicense && hasCar); false

// Exercise 5 – Mini practical

// A student passes an exam if:
// - Marks are greater than or equal to 40.
// - Attendance is greater than or equal to 75.
// Create:
// let marks = 65;
// let attendance = 80;


// Tasks:
// 1. Check both conditions using &&. true
// 2. Store the result in a variable called isPassed.
// 3. Print the result using a template literal.

let marks = 65;
let attaandance = 80;
let ispassed = (marks >=40 && attaandance>=75);
console.log(`student passed, ${ispassed}`);




