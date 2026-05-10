//Variables and Datatypes
//==========================

//Ways to create variables
//-------------------------
//1. Using var -> redclared and value can be updated

// var age = 20;
// console.log(age);

// var age  = 40;
// console.log(age);

// var fname = "aniket"
// console.log(fname);

//2. Using let (block level scope)
// can't redcalared but values can be updated

// let fname = "aniket";
// console.log(fname);

//cant redclare
// let fname = "jojo"; 

//Demo for block level scope

//block 1
// {
//     let name = "aniket";
//     console.log(name);
// }

// //block 2
// {
//     let name = "jojo";
//     console.log(name);
// }

//Demo for values updation

// let age = 20;
// console.log(age);
// age = 25;
// console.log(age);

//Using global variable inside a block

// let age = 12;

// {
//     console.log(age);
// }

//3.Using const
//variable cant be redcalred and values cant be updated
//values of keys of an object can be updated

// const age = 20;
// console.log(age);

//variables cant be just created, need to be initialised
// const age;
let hk;
console.log(hk);
// console.log(age);

//values cant be updated
// const age = 20;
// age = 22;
// console.log(age);


//4. Directly intialise values
//Never use it
// age = 20;
// console.log(age);

/*
=================
Datatypes

1.Primitive
-----------
Number
string
boolean
undefined
null
bigint
symbol


2.Non-Primitive
---------------

objects
array
function

=================
;
*/
// primitive datatypes
//--------------------

// let age = 20;
// let fname = "aniket";
// let pet = "dog";
// let isBlue = true;
// let isRed = false;
// let notDefind;
// let not_defined = undefined;
// let val = null;
// let bigVar = BigInt("123");
// let symbolVar = Symbol("aniket")

// console.log(age, typeof age);
// console.log(fname, typeof fname);
// console.log(pet, typeof pet) ;
// console.log(isBlue,typeof isBlue);
// console.log(isRed, typeof isRed);
// console.log(notDefind, typeof notDefind);
// console.log(not_defined, typeof not_defined);
// console.log(val, typeof val);
// console.log(bigVar, typeof bigVar);
// console.log(symbolVar, typeof symbolVar);

//objects

// let student = {
//     name : "aniket",
//     roll : 26,
//     sec : 1
// };

// console.log(student, typeof student);

//accessing values through keys

//console.log(obj.key);
// console.log(student.name);
// console.log(student["name"]);




//Practise

// const profile =
// {
//     username : "@shradhakhapra",
//     isFollow: false,
//     posts: 195,
//     followers : '569k',
//     following : 4,
//     name : "Shardha Khapra",
//     category : "Entreprenuer",
//     bio : "Apna College | Ex-Microsoft, DRDO To educate someone is the highest privilege❤️",
// };

// console.log(profile);