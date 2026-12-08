// 

let age = 22;
age >=18;
console.log("you are eligible");

// Exercise 2 – If...else

// Create:
// let number = 7;


// Task:
// - Check whether the number is even or odd.
// - Print "Even number" or "Odd number".
// Hint: Use the modulus operator %

let number = 7;
if (number % 2 ===0){
    console.log("Even number");
}else{
    console.log("odd number");
}

// Exercise 3 – If...else if...else

// Create:
// let marks = 75;


// Use these conditions:
// Marks	Grade
// 90 or above	A
// 80–89	B
// 70–79	C
// 60–69	D
// Below 60	F

// Print the appropriate grade.

let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
}
else if (marks >= 80) {
    console.log("Grade B");
}
else if (marks >= 70) {
    console.log("Grade C");
}
else if (marks >= 60) {
    console.log("Grade D");
}
else {
    console.log("Grade F");
}

// Exercise 4 – Nested if

// Create:
// let age = 21;
// let hasLicense = true;


// Task:
// - First check whether age is 18 or above.
// - Inside that condition, check whether the person has a license.
// - If both are true, print "You can drive."
// - If age is below 18, print "You are too young to drive."
// - If age is 18 or above but there is no license, print "You need a driving license."

let age = 21;
let hasLicense = true;

if (age >= 18) {
    if (hasLicense === true) {
        console.log("You can drive.");
    }
    else {
        console.log("You need a driving license.");
    }
}
else {
    console.log("You are too young to drive.");
}

// Exercise 5 – Mini practical: Login checker

// Create:
// let username = "admin";
// let password = "12345";


// Task:
// - If username is "admin" AND password is "12345", print "Login successful."
// - Otherwise, print "Invalid username or password."
// Use if...else and the && operator.

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login successful.");
}
else {
    console.log("Invalid username or password.");
}