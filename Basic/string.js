const name = "Anand"
const repocount = 50

// console.log(name + repocount + "Value");

// console.log(`Hello my name is ${name} and my repo count is ${repocount}`)     // ``(Backtick)


const gameName = new String('AnandPrajapati')
// console.log(gameName[0]);
// console.log(gameName.__proto__);

// console.log(gameName.length);       // length = string ki length pata karne ke liye.
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(6));       // charAt  () function
// console.log(gameName.indexOf('P'));    // indexof () function

const newString = gameName.substring(0,4)      // substring (initial value,last value) last value not be conclude.
// console.log(newString)

// const anotherString = gameName.slice(0,4)      // slice() function 
// console.log(anotherString)

const anotherString = gameName.slice(-14,8)         // slice function me -ve values use kar sakte hai.
// console.log(anotherString)

const newStringOne = "        Anand          ";
// console.log(newStringOne)
// console.log(newStringOne.trim());       // trim() function => using trim spaces . 

const url = "https://college.com/abhay%20chaudhary"
console.log(url.replace('%20','-'))                     // replace() fuction => using replace any value . 
                                                        // Syntax:  replace('old value','new value')


console.log(url.includes('abhay'))                     // includes() function 

const Name2 = "Anand-Kumar-Prajapati";
console.log(Name2.split('-'));                        // split() function






