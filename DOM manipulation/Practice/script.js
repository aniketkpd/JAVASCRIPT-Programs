// let head = document.querySelector("h2");
// textToAdd = " from Apna College Students";
// head.innerText = head.innerText + textToAdd;



let textForbox1 = "uniqueText 1";
let textForbox2 = "uniqueText 2";
let textForbox3 = "uniqueText 3";

let box = document.querySelectorAll("div");


//accessing each
// console.log(box);
// console.log(box[0]);
// console.log(box[1]);
// console.log(box[2]);

//now adding text to each

// box[0].innerText = textForbox1;
// box[1].innerText = textForbox2;
// box[2].innerText = textForbox3;

// console.log(box.length);

for(let i = 0; i<box.length; i++)
{
    box[i].innerText = `Unique Text ${i}`;
}