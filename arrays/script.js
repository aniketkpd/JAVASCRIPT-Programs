//Understanding arrays
//====================

// let arr = [1,2,3,4,5];
// console.log(arr);

// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);
// console.log(arr[4]);

// let arrS = ["a","n","i","k","e","t"];

// for(let i=0; i<arrS.length;i++)
// {
//     console.log(arrS[i]);
// }

// console.log(typeof arrS)

// arrS[0] = "A";
// console.log(arrS);


//Iteration using for of

// let marks = [33,44,65,23,76];

// let ind = 0;
// for(let i of marks)
// {
//     console.log(i);
//     marks[ind] = null;
//     ind++;
// }
// console.log(marks);


// Iteration using for in

// let marks = [33,44,65,23,76];

// for(let i in marks)
// {
//     console.log(i,marks[i]);
// }


// practise
// price = [250, 645, 300, 900, 50];
// price2 = [0,0,0,0,0];

// for(let i = 0; i<price.length; i++)
// {
//     price2[i] = price[i]/10;
// }

// console.log(price2);

// let sum = 0;
// for(let i = 0; i<price.length; i++)
// {
//     sum += price2[i];
// }

// let avg  = sum/price2.length;
// console.log(avg);


//Methods
//========

/*
push()
pop()
toString()
concat()
unshift()
shift()
slice()
splice()

*/

// let numbers = [1,2,3,4,5];

// numbers.push(6,7,8,9);
// console.log(numbers);

// numbers.pop();
// console.log(numbers);

//converting an array to string

// new_numbers = numbers.toString();
// console.log(typeof numbers);
// console.log(typeof new_numbers);


// let x = [1,2,3];
// let y = [4,5,6];
// let z = x.concat(y);
// console.log(x);
// console.log(typeof z,z);


// let numb = [3,4,5];
// numb.unshift(1,2);
// numb.shift();

// console.log(numb);



// let arr = [1,2,3,4,5];

// new_arr = arr.slice(1,2);
// console.log(new_arr);


//splice method
/*
used to
- replace an element
- add 1 or more element
- delete 1 or more element 
at any position
*/


// let arr = [1,2,3,4,5];
// // arr.splice(0,0,0);
// // arr.splice(1,1,20,30);
// arr.splice(2,3)
// console.log(arr);

//Practice

// let company = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

// company.splice(2,1,"Ola");
// company.shift()
// company.push("Amazon");

// console.log(company);



//forEach method of array only
/*
forEach is a method associated with arrays only and will not work with other datatypes.
it is also called higher order functions as it's input parameter or return values are also a function.
*/


// let arr = [1,2,3,4,5];

// arr.forEach((i)=>
// {
//     let sq = i*i;
//     console.log(sq);
// }
// )



//Understanding forEach function

// let arr = [1,2,3,4,5];

// arr.forEach((i) =>
// {
//     console.log(i);
// })


//array methods
//================
/*
arr.forEach(arrow function)
arr.map(arrow function)
arr.filter(arrow function)
arr.reduce(arrow function)
*/

//arr.map
// let arr = [1,2,3,4,5];

// new_arr = arr.map((i) =>
// {
//     return i;
// })

// console.log(new_arr);


//arr.filter
// let arr = [1,2,3,4,5];

// new_arr = arr.filter((i) =>
// {
//     return i%2===0;
// })

// console.log(new_arr);

//arr.reduce(res,curr)

// let arr = [1,2,3,4,5];


// output = arr.reduce((acc, curr)=>
// {
//     return acc + curr;
// });

// console.log(output);


//Practice
// let marks = [92,93,29,65,23];

// filt = marks.filter((val)=>
// {
//     return val > 90;
// });

// console.log(filt);


// let num = prompt("Enter a number : ");

// let  arr = [];
// for(let i = 1; i<=num;i++)
// {
//     arr.push(i);
// }

// console.log(arr);


// //Using reduce method to find the sum;
// let sum = arr.reduce((acc, val)=>
// {
//     return acc + val;
// });

// console.log(sum);


// //Using reduce method to find the product;
// let product = arr.reduce((acc, val)=>
// {
//     return acc * val;
// });

// console.log(product);