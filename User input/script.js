//Use of prompt
//prompt is used to take user input in javascript refer as python input()


// alert("Hello aniket");
// prompt("Enter a number : ");

// let num = prompt("Enter a number : ");
// if(num >= 18)
// {
//     console.log("you can vote");
// }
// else
// {
//     console.log("You cant vote");
// }

// let fname = prompt("Your name : ");
// console.log(fname);


//Number Guessing game

let num = 25;
user_num = prompt("Enter a number : ");


while (true)
{
if(num == user_num)
{
console.log("You guess Correctly");
break;
}
else
{
    if(user_num > num)
    {
        console.log("Try entering smaller number");
        user_num = prompt("Enter a number : ");
    }
    else
    {
        console.log("Try entering larger number");
        user_num = prompt("Enter a number : ");
    }
}
}