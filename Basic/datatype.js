"use strict"  // treat all JS code as newer version

// alert(3+3) // we are using nodejs, not browser 

// console.log(3
//     +
// 3)          // code readability should be high

// console.log("Anand")



// let name = "Anand"  // String datatype
// let age = 19        // number datatype
// let isloggedIn = false  // boolean  datatype 



// number =>  2 to power 53 
// bigint 
// string => ""
// boolean => true/false
// null => standalone value (representation of empty value) 
// undefined =>  not a assign value
// symbol 


// object 

// console.log(typeof "Anand")       // string
// console.log(typeof age)          // number
// console.log(typeof null)        // object
// console.log(typeof undefined)  // undefined

// * Symbol Datatype : 
// let id1 = Symbol("id")
// let id2 = Symbol("id")
// console.log(id1 === id2 )


//* BigInt: 

// let value = 252142876933687987112258741122589963332255n
// console.log(typeof value)
// console.log(value)

// let score = 30
// console.log(score)
// score = 80
// console.log(score)


// Non-Primitive Datatype:

// Object: 
const heroes =["Shaktimaan","Chhota Bheem","Nagraaj"]
// console.log(heroes)

let student  ={
    name: "Anand",
    age:19,
    branch:"IT",
    college: "Gpl"

}
// console.log(student)


// Function: 
const myFunction = function(){
    console.log("Hello World");

}
// console.log( typeof myFunction)
// console.log(myFunction)


// let bigNumber  = 14252363789522n
// console.log(typeof bigNumber)


// Creating an object
let person = {
    name: "Rahul",        // property
    age: 25,              // property
    greet: function() {   // method
        return "Hello " + this.name;
    }
};

// Accessing values
console.log(person.name);      // Rahul (dot notation)
console.log(person["age"]);    // 25 (bracket notation)
console.log(person.greet());   // Hello Rahul



//*****************************Memory******************************************

// Stack (Primitive)  =>    original value ki copy milti hai.(change karne par original value me change nahi hota hai.)
// Heap (Non-Primitive)  => original value ka reference milta hai. (jo bhi change karte hai vo original value me change hota hai.)

// Stack Example:

let name1 = "Anand Prajapati"
let name2 = name1
name2 = "Ankit Pandey"

// console.log(name1)
// console.log(name2)


// Heap Example:

let user1 = {
    name: "Aman",
    email: "aman34@google.com",
    city: "Prayagraj"
}

// console.log(user1)

let user2 = user1

user2.email = "ankit34@gmail.com"
user2.name = "Ankit"

console.log(user1.email)
console.log(user2.email)
console.log(user1.name)


















