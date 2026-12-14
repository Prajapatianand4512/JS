
//*******************Normal Conversion*****************************************************************************

// console.log(2>1)     // true
// console.log(2>=1)   // true
// console.log(2<1)    // false
// console.log(2<=1)   // false
// console.log(2==1)   // false
// console.log(2!=1)   // true


// *******************Avoid These Types of Conversion****************************************************************

// console.log("2">1)    // true
// console.log("02">1)  // true
                                                                                                      
// console.log(null>0)         // false
// console.log(null>=0)       // true
// console.log(null==0)      // false

// console.log(undefined == 0)          //false
// console.log(undefined > 0)          //false
// console.log(undefined >= 0)         //false
// console.log(undefined < 0)          //false
// console.log(undefined <= 0)         //false
// console.log(undefined == 0)         //false
// ***************************Avoid These type of Conversions*********************************************************


//***********************Strict Conversion*********************************************

// === (strict check)

// console.log("2"=== 2)    // same datatype check then comparison.   false
// console.log(2 === 2)    //  false


// let id1 = 2
// let id2 = 2

// console.log(id1 === id2)



