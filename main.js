// x = 'mazen ashraf';

// console.log(x);
// console.log('this is a first code backend nodejs');

// Q1
// let x = '123';
// let y = Number(x) + 7;
// console.log(y);

// Q2
// let x = -0;

// if(!x) {
//     console.log("Invalid");
// }

// Q3
// for (let i = 0; i < 10; i++) {
//     if(i % 2 === 0) {
//         continue;
//     }
//     console.log(i);
// }
// Q4
// let x = [1,2,3,4,5,6,7,8,9,10];

// let y = x.filter(num => num % 2 === 0);
// console.log(y);

// Q5
// let x= [1,2,3];
// let y = [4,5,6];

// let z = [...x, ...y];
// console.log(z);

// Q6
// let x = 2;

// switch(x) {
//     case 1:
//         console.log('Sunday');
//         break;
//     case 2:
//         console.log('Monday');
//         break;
//     case 3:
//         console.log('Tuesday');
//         break;
//     case 4:
//         console.log('Wednesday');
//         break;
//     case 5:
//         console.log('Thursday');
//         break;
//     case 6:
//         console.log('Friday');
//         break;
//     case 7:
//         console.log('Saturday');
//         break;
// }
// console.log(x)

// Q7
// let x = ['a', 'ab', 'abc'];

// let y = x.map(str => str.length);
// console.log(y);

// Q8
// function divisible(x) {
//     if(x % 3 == 0 && x % 5 == 0) {
//         console.log('Divisible by both');
//     }
// }
// divisible(30)

// Q9
// let square = (x) => x ** 2;
// console.log(square(5));

// Q10
// const person = {name: 'John', age: 25};

// function destructures({name, age}) {
//     return `${name} is ${age} years old`;
// }
// console.log(destructures(person));

// Q11
// function sum(...args) {
//     return args.reduce((acc, curr) => acc + curr, 0);
// }
// console.log(sum(1, 2, 3, 4, 5));

// Q12
// function returnPromise() {
//   return new Promise((resolve, reject) => {
//     let success = true;
//     setTimeout(() => {
//       if (success) {
//         resolve("Notification sent successfully!"); // Fulfills the promise
//       } else {
//         reject(new Error("Failed to send notification.")); // Rejects the promise
//       }
//     }, 3000);
//   });
// }

// returnPromise()
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error.message);
//   });

// Q13
// function findMax(arr) {
//     if (arr.length === 0) return undefined;
//     let max = arr[0];
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] > max) {
//             max = arr[i]
//         }
//     }
//     return max
// }

// console.log(findMax([1, 3, 7, 2, 4]));

// Q14
// function keys(obj) {
//     return Object.keys(obj);
// }
// console.log(keys({name: "John", age: 30}));

// Q15
// function convertStringToArray(str) {
//     return str.split(' ')
// }
// console.log(convertStringToArray("The quick brown fox"));



// Part 2: Q1
/*
forEach loop: This method iterates over the array using a callback function, where each element is passed as an argument (i in this case). The callback function can perform any operation on i
for...of loop: This approach uses a for-of loop to iterate directly over the elements of the array.
*/ 

// Q2
/*
Hoisting is JavaScript's behavior of moving declarations to the top of their scope during the creation phase.
var is hoisted and initialized with undefined, so accessing it before declaration returns undefined.
exp:
console.log(x);

var x = 5; undefined
let and const are also hoisted, but they remain in the Temporal Dead Zone (TDZ) until their declaration is executed. Accessing them before initialization throws a ReferenceError.
console.log(x); (tdz)

const x = 5; // error
console.log(x);(tdz)

let x = 5;error
*/ 

// Q3
/*
== compares values after performing type coercion if needed.
=== compares both value and data type without type coercion
*/ 

// Q4
/*
The try block contains code that might throw an error. If an error occurs, JavaScript immediately jumps to the catch block, where we can handle the error instead of crashing the application.
Because asynchronous operations like API requests can fail due to network issues, server errors, or invalid responses. Using try-catch allows us to handle these errors gracefully instead of crashing the application.
*/

// Q5
/*
Type coercion is an automatic type conversion performed by JavaScript when needed
Example: console.log(10 + "10"); // "1010"
Type conversion is an explicit conversion where the developer manually changes the data type using functions like Number(), String(), or Boolean().
*/