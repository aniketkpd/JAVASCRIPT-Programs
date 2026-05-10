//Understanding functions

//1.Function without return without argument
// function myfun()
// {
//     console.log("Myfunction");
// }

// myfun();
// myfun();

//2.Function without return with argument

// function myname(fname)
// {
//     console.log(`my name is ${fname}`);
// }

// naame = "aniket";
// myname(naame);

//3. Function with return without argument
// function sum()
// {
//     result  = 2 + 2;
//     return result;
// }

// add = sum();
// console.log(add);

//4. Function with return with argument

// function sum(num1,num2)
// {
//     let sum = num1 + num2;
//     return sum;
// }

// let add = sum(2,2);

// console.log(add);


//arrow function

// let ar_sum = (num1, num2) => console.log("Sum is = ",num1 + num2);


// let arrow_mul = (a,v) =>
// {
//     console.log(a*v);
// }

//Practice
//Count numeber of vowels in a string

// function vowels_counter(str)
// {
//     let count = 0;
//     str = str.toLowerCase();
//     for(let i = 0; i<str.length;i++)
//     {
//         if(str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u")
//         {
//             count++;
//         }
//     }
//     return count;
// }

// let string = "aniket kumar prasad";
// vowels = vowels_counter(string);
// console.log(vowels);

//Doing same thing using arrow function

// let arr_v_counter = (str) =>
// {
//     let count = 0;
//     str = str.toLowerCase();
//     for(let i = 0; i<str.length;i++)
//     {
//         if(str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u")
//         {
//             count++;
//         }
//     }
//     return count;
// }


// let string = "aniket kumar prasad";
// vowels = arr_v_counter(string);
// console.log(vowels);