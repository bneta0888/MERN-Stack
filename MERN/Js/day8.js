let day = 2;

switch (day){
    case 1:
    console.log("sunday");
    break;
    
    case 2:
        console.log("monday");
        break;

    case 3:
        console.log("tuesday");
        break;

    default:
        console.log("not valid day");
}

let agee=20;

let result = agee>=10 ? "adult" : "minor";

console.log(result);

// Day 8 exercises
// Now it's your turn!

// Exercise 1 – switch statement

// Create:
// let day = 5;


// Task:
// - Use switch to check the day.
// - 1 = Sunday
// - 2 = Monday
// - 3 = Tuesday
// - 4 = Wednesday
// - 5 = Thursday
// - 6 = Friday
// - 7 = Saturday
// - Use default for invalid days.
// Print the day name.

let dayy = 5;

switch(dayy){
    case 1:
    console.log("Sunday");
    break;
     case 2:
    console.log("Monday");
    break;
     case 3:
    console.log("Tuesday");
    break;
     case 4:
    console.log("Wednesday");
    break;
     case 5:
    console.log("Thursday");
    break;
     case 6:
    console.log("Friday");
    break;
     case 7:
    console.log("Saturday");
    break;
    default:
    console.log("Not valid day");
}

// Exercise 2 – Ternary operator

// Create:
// let age = 17;


// Task:
// - Check whether the person is eligible to vote.
// - If age is 18 or above, print "Eligible".
// - Otherwise, print "Not eligible".
// - Use the ternary operator.


let aage = 17;

let results = aage >= 18 ? "Eligible" : "Not eligible";
console.log(results);

// Exercise 3 – Truthy and Falsy

// Predict the output:
// console.log(Boolean(0)); false
// console.log(Boolean("Hello")); true
// console.log(Boolean("")); false
// console.log(Boolean("0"));true
// console.log(Boolean(null));false
// console.log(Boolean(100));true
// console.log(Boolean([]));true
// console.log(Boolean(undefined));false

// Exercise 4 – If with truthy/falsy

// Create:
// let username = "";


// Task:
// - Check whether username exists using if...else.
// - If it exists, print "Username found".
// - Otherwise, print "Username is empty".

let username = "";

if (username) {
    console.log("username found");
}
else{
    console.log("username is empty");
}

// Exercise 5 – Mini practical

// Create:
// let marks = 85;
// let attendance = 80;


// Task:
// - First check whether marks are at least 40 AND attendance is at least 75.
// - Store the result in isPassed.
// - Use a ternary operator to display "Congratulations! You passed." or "Sorry! You failed."

let marks = 85;
let attendance = 80;

let isPassed = marks >=40 && attendance >= 75 ? "Congratularions ! You passed" : "Sorry ! you failed";

console.log(isPassed);

