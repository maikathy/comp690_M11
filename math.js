//STEP 1: Convert a negative or positive number to a positive number
let number1 = Number(prompt("Enter a number:"));
console.log(Math.abs(number1));

//STEP 2: Round a decimal number up
let number2 = Number(prompt("Enter a decimal number:"));
console.log(Math.ceil(number2));

//STEP 3: Round a decimal number down
let number3 = Number(prompt("Enter a decimal number:"));
console.log(Math.floor(number3));

//STEP 4: Find the largest and smallest of 5 numbers
let numbers = prompt("Enter 5 numbers separated by commas (0, 1, 2, 3, 4):");

let numberList = numbers.split(",").map(Number);

console.log("Largest number: " + Math.max(...numberList));
console.log("Smallest number: " + Math.min(...numberList));

//STEP 5: Find the square root of a number
let number4 = Number(prompt("Enter a number:"));
console.log(Math.sqrt(number4));
