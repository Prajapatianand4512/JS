// Q.1. Variable: Variable is a container which is created and store value.
// ex. age,marks etc.

// Q.2. var => var is a keyword to use create a variable which means value can  vary or reassign.(used in previous version)
//      let => let is a keyword to use create a variable which means value can vary or reassign. 
//      const => const is a keyword to use create a variable which value  can not be reassign. 

// Q.3. Primitive Datatypes of javascript => 1. number 2. string  3. boolean  4. null  5. undefined   6.bigint  
//                                            7. symbol  

// Q.4  typeof null => object 

// Q.5. typeof Nan = number

// let score = NaN
// console.log(typeof score)
// console.log(score)

// Q.6. No const variable is not assign after the assign a value.

// Q.7. undefined => undefined means the variable is created but the value is not assign.
//      null      =>  null means the variable is created and the assign value is empty.

// Q.8. 

// let a = 10;
// let b ="20";

// console.log(a+b);  // Output =>  1020 

// Q.9 

// let x = "5";
// let y = 2;

// console.log(x-y)  // Output =>  3 


// Q.10. 
// console.log(typeof "100")  => string
// console.log(typeof 100)    => number 
// console.log(typeof true)   => boolean

// Q.11. 
// let m = 10;
// m = 20;
// console.log(m)    // Output => 20 

// Q.12. 
        // console.log(Number("50"));           // Output => 50
        // console.log(Number("Hello"));       //  Output => Nan
        // console.log(String(100));           //  Output => 100

// Q.13. 

let num1 = "25"
let valueINnum = Number(num1)
console.log(valueINnum)      //25

// Q.14. 

let num2 = 100
let valueInString = String(num2)
console.log(valueInString)         // 100
console.log(typeof valueInString)  //  string


// Q.15.
console.log("10"+5)      // 105  Reason: + operator is perform both concatenation and addition.
console.log(typeof("10"-5))      // Number   Reason: -,* and / operator is perform arithmetic calculation.
console.log("10"-5)     // output => 5

// console.log("Anand"+9)

// Q.16. 
console.log(Boolean(0))  // false 
console.log(Boolean(1))           // true
console.log(Boolean(""))         // false


// Q.17 
console.log(parseInt("25.8"))  //   Output => 25   parseInt() string se integer parse karta hai. 
console.log(Number("25.8"))   //    Output => 25.8


// Q.18. 
let a = "10"
let b = 10

console.log(a == b)     // true 
console.log(a === b)    // false

// Q.19 
let x = 5
let y = "5"

console.log(x+y)   // Output => 55
console.log(x*y)   // Output => 25


// Q.20 
let p;
console.log(p)       // Output => undefined
console.log(typeof p)     // output => undefined 

// Q.21.
let z = null;
console.log(Number(z))  // output => 0
console.log(String(z))  // output => null
console.log(Boolean(z)) // output => false