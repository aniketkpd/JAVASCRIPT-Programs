//Understaning methods.
/*
    getAttribute(attr)
    setAttribute(attr,value)
*/

//getAttribute method
//=====================

// let val = document.querySelector("div");
// console.log(val);

// let attrOf = val.getAttribute("id");
// console.log(attrOf);

// let val = document.querySelector("img");
// console.log(val);

// let attrOf = val.getAttribute("src");
// console.log(attrOf);

// let attrOf = val.getAttribute("alt");
// console.log(attrOf);

// let attrOf = val.getAttribute("height");
// console.log(attrOf);

//setAttribute
//=============

// let val = document.querySelector("img");
// console.log(val);

// let attrOf = val.getAttribute("height");
// console.log(attrOf);

// val.setAttribute("height", "400");


//Understanding of changing style of an element
//It cannot be accessed but can be changed or assmigned a new value
//Using node.style


// let val = document.querySelector("div");
// console.log(val);
// console.log(val.style);


// val.style.background = "yellow";
// val.style.border = "10px solid blue";
// val.style.color = "black";
// val.style.borderRadius = "10px";



// let myImg = document.querySelector("img");
// console.log(myImg);

// myImg.style.width = "100px";
// myImg.style.border = "5px solid red";
// myImg.style.borderRadius = "30px";




//Inserting Elements
/*
node.append(el) //adds at the end of node
node.prepend(el) //adds at the start of node
node.before(el) //adds before the node
node.after(el) //adds after the node

*/

//creating new element and then adding it to DOM

//creation using createElement method

let el = document.createElement("button");
// console.log(el);

el.innerText = "Click me!";

// let myDiv = document.querySelector("div");
// myDiv.append(el);
// myDiv.prepend(el);
// myDiv.before(el);
// myDiv.after(el);


// let myDiv = document.querySelector("img");
// myDiv.after(el);

// let myDiv = document.querySelector("img");
// myDiv.remove();









