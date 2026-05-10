//Understanding strings

//general way
// let strVar = "Hi";
// let strVar2 = 'bro';
// console.log(strVar,strVar2);

//template literal
// let strVar3 = `aniket`;
// console.log(strVar3);

// let classs = 5;
// let age = 12;

// let strVar4 = `I am in  class ${classs} and my age is ${age}`;
// console.log(strVar4);


// obj =
// {
//     fname : "aniket",
//     age : 20,
// };

// let strVar = `my name is ${obj.fname} and my age is ${obj.age}`;
// console.log(strVar);

//escape characters
// let something = "i am \naniket from \txyz";
// console.log(something);

// fname = "aniket";
// length_of_name = fname.length;
// console.log(fname, length_of_name);


//String Methods
/*
str.toUpperCase()
str.toLowerCase()
str.trim() //remove whitespace
str.slice(start,end)
str.concat(str2)
str.replace(searchValue,Newvalue)
str.charAt(index)
*/


// let fname = 'aniket';
// let ffname = 'ANIKET';

// let new_fname = fname.toUpperCase();
// let new_ffname = ffname.toLowerCase();


// console.log("Old\n",fname, ffname);
// console.log("New\n",new_fname, new_ffname);

//trim

// let fname = "      aniket      ";
// let new_fname = fname.trim();
// console.log(new_fname);

//slice

// let fname = "aniket";
// let new_fname = fname.slice(2,4);
// console.log(new_fname);

//concatenation

// let str1 = "aniket";
// let str2 = "kumar";

// let new_str = str1.concat(str2);
// console.log(new_str);

//replace

// let str = "aniket kumar prasad";
// let new_str = str.replace("aniket","rahul");
// console.log(str,new_str);

//what is the Character at index - charAT(index)

// let fname = "aniket";
// let index_num = fname.charAt(2);
// console.log(index_num);
