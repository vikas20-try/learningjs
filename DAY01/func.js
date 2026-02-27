// Hi, in this file am going to learn about the fuctions quickly and effectively as possible :

// in js there are two ways to write it 
// 1. normal declaration
// 2. arrow method 

//1. Normal methods
// function add(a,b){
//     return a+b;
// }

// // calling the fuction
// let sum = add(2,3);
// console.log(sum);

//2. using the arrow method 

// const add =(a,b)=> {
//     return a+b;
// }
// const sum = add(2,2);
// console.log(sum);

//trying the even number number finder
// function isEven(number){
//     if(number%2===0){
//         console.log("is EVEN");
//     }
//     else{
//         console.log("is Odd");
//     }
// }

// //calling the fuction isEven 
// isEven(3);

// ✏️ Your Turn — Mini Challenge 5
// Task 1: Create a Calculator Function
// Write a function calculate that takes 3 parameters: num1, operator (as string: +, -, *, /), and num2. It should return the result.
// Examples:
// calculate(10, "+", 5) → returns 15
// calculate(10, "*", 3) → returns 30
// Hint: Use if/else if to check which operator was passed!

// function cal(a,b,c){
//     switch(b) {
//         case "+":
//             console.log(a+c);
//             break;
//         case "-":
//             console.log(a-c);
//             break;
//         case "*":
//             console.log(a*c);
//             break;
//         case "/":
//             console.log(a/c);
//             break;
    
//         default :
//             console.log("pls enter correctly :");
//             break; 
//     }
// }
// cal(2,"-",3);

//task 2

// Task 2: Temperature Converter
// Write a function toFahrenheit(celsius) that converts Celsius to Fahrenheit using this formula: (celsius × 9/5) + 32
// Test: toFahrenheit(0) should return 32, toFahrenheit(100) should return 212

function tofar(temp){
    console.log((temp*(9/5)+(32)));
}
tofar(0);
tofar(100);