/*Your Day 4 exercises
Complete these in your JavaScript file.

Exercise 1 – Number conversion

Create:
let a = "100";
let b = "50.5";


- Convert a into a number.
- Convert b into a number.
- Display both values and their data types.*/

let a = "100"
let A = Number(a);

let b = "50.5"
let B = Number(b);

console.log(`${a}\n${typeof a}\n${typeof b}\n${typeof A}\n${typeof B}\n${A}\n${b}\n${B}`)

/*Exercise 2 – String conversion

Create:
let age = 21;
let isStudent = true;


Convert both into strings and display their values and data types.*/

let age = 21;
let isStudent = true;

let age1 = String(age);
let isstudent1 = String(isStudent);

console.log(age1, isstudent1, typeof age1, typeof isstudent1);

/*Exercise 3 – Boolean conversion

Find the output of:
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("Nepal"));
console.log(Boolean(null));
console.log(Boolean("0"));


Write down your predictions before running the code.*/

console.log(Boolean(0));//false
console.log(Boolean(1));//true
console.log(Boolean(""));//false
console.log(Boolean("Nepal"));///true
console.log(Boolean(null));//false
console.log(Boolean("0"));//false

/*Exercise 4 – parseInt and parseFloat

Find the output:
console.log(parseInt("150.75"));
console.log(parseFloat("150.75"));
console.log(parseInt("200px"));
console.log(Number("200px"));


Explain why the last two outputs are different.*/

console.log(parseInt("150.75"));
console.log(parseFloat("150.75"));
console.log(parseInt("200px"));
console.log(Number("200px"));

//because parseInt generates only int value so 150, 
//float generates decimal sideko pani
//same for 200 , doesnot takes string,
//generates nan cause 200px is not a num , it mixes number an dstring

/*Exercise 5 – Template literals

Create three variables:
- studentName
- collegeName
- courseName
Display them using a multiline template literal in this format:
Student Information
Name: Sujal
College: Medhavi College
Course: BCSIT*/

let studentName = "Binita";
let collegeName = "MedhaviCollege";
let courseName = "BCSIT";

console.log(`Student Information
Name: ${studentName}
College: ${collegeName}
Course: ${courseName}`)

/*Exercise 6 – Mini practical

Create a simple shopping calculation:
let productName = "Keyboard";
let price = "1500";
let quantity = "2";


Your task:
1. Convert price and quantity into numbers.
2. Calculate the total price.
3. Display the product name, price, quantity and total using template literals.*/

let productName = "Keyboard";
let price = "1500";
let quantity = "2";

let price1 = Number(price);
let quantity1 = Number(quantity);

let total = price1 * quantity1;

console.log(`Product Name=${productName} 
Price=${price1}
Quantity=${quantity1}
Total=${total}
`)