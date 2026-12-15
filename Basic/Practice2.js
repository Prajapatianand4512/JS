// Q.1.
// let a = 10;
// let b = "10";

// console.log(a+b)  // 1010
// console.log(a-b)  // 0
// console.log(a*b)  // 100

// Q.2.

// console.log(typeof undefined)  // undefined
// console.log(typeof null)      // object
// console.log(typeof Nan)      // undefined
// console.log(typeof [])       // object

// Q.3

// let x = "5";
// let y = 2;

// console.log(x+y+3)   // 523
// console.log(x-y+3)   // 6

// Q.4.

// console.log(Boolean("false"))  // true
// console.log(Boolean("0"))     //  true
// console.log(Boolean(0))      //  false
// console.log(Boolean(null))  //  false

// Q.5.

// console.log(Number(""))       // 0
// console.log(Number(" "))     // 0
// console.log(Number("abc"))   // Nan
// console.log(Number(null))    // 0

// Q.6.
//  let a = 10;
//  let b = a;
//  b = 20;

//  console.log(a)   // 10
//  console.log(b)  // 20

 // Q.7. 

 const user ={
    name: "Anand",
 };

 user.name = "Rahul"

// console.log(user.name)     // Rahul

// Q.8.

// console.log("10" == 10);          // true
// console.log("10" === 10);        // false     * (===) check both left and right side variable should be same datatype.
// console.log(0 == false);         // true
// console.log(0 === false);        //  false

// Q.9. 

// let a = "20";
// let b = "5";
// console.log(a-b)           //15
// console.log(a/b)          // 4
// console.log(a+b)         // 205

// Q.10.

// console.log(parseInt("12.9"));              // 12
// console.log(parseFloat("12.9"));           //  12.9
// console.log(Number("12.9"))               // 12.9
// console.log(parseInt("12abc"))           // 12
// console.log(Number("12abc"))            // Nan

// Q.11.

let a = 5;
let b = "5";
// console.log(a+b-a)        / 50

// Q.12.

let x;
let y = null;

// console.log(x==y);      // true
// console.log(x===y);    // false

// Q.13.

// console.log(typeof(10 + "5"));        // string 
// console.log((10 + "5"));             // 15

// console.log(typeof ("10" - 5))       //  number
// console.log(("10" - 5))             //  5

// console.log(typeof (true + 1))      //   number
// console.log((true + 1))            //   2


// console.log(typeof ("5" * "2"))    //    number
// console.log( ("5" * "2"))         //     10


// Q.14.

// console.log(Boolean(" "));         // true
// console.log(Boolean([]));          // true
// console.log(Boolean({}));          // true
// console.log(Boolean(undefined));   // false
// console.log(Boolean(null));        // false


// Q.15.

let price = "250";
let priceInNum = Number(price)
console.log((priceInNum+50))
console.log(typeof priceInNum)








