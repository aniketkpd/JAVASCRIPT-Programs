//DOM manipulation

//Window Object

// console.log(window);
// console.dir(window);

//prints same thing
// window.console.log("Hello");
// window.console.dir("Hello");
// window.alert("Hi");
// window.prompt("Enter your name");

//print the html code using javascript
// console.log(window.document);
// console.log(document);

//console.dir() is used to print property and methods of an object which is simply in the form of an object

// console.log(document) //prints the html code
// console.dir(document) //prints  object file document

//Accessing our document in 2 ways either printing thier html code or in object form.

// console.log(document);
// console.dir(document);


//Now accessing different html elements using DOM tree method

// console.log(document.body);
// console.log(document.head);
// console.log(document.doctype);
// console.log(document.body);

//but in this method we cant directly access the elememts inside the body tag as such we do it for the document.body, because body is a property of document but other elements inside the body are not the property of body element, thats why there is a need of

// - document.getElementById("");
// - document.getElementsByTagName("");
// - document.getElementsByClassName("");

//All in one
// - document.querySelector("");
// - document.querySelectorAll("");


//Accessing element using document.getElementById()
//file -> object //behaves weirdly
//browser -> html code

// h1 = document.getElementById("head");
// console.log(h1);


//Accessing element using document.getElementByClassName()

// let head = document.getElementsByClassName("headed");

// console.log(head); //return collection
// console.log(head[0]); //return html code 


//Accesing element using tag names document.getElementByTagName()

// let myTag = document.getElementsByTagName("button");
// console.log(myTag);
// console.log(myTag[0]);

//Accessing element using universal selector that means document.querySelector() and document.querySelectorAll()

// let mySelector = document.querySelector("#head");
// console.log(mySelector);

// let mySelector = document.querySelector(".headed");
// console.dir(mySelector);
// console.log(mySelector);

// let mySelector = document.querySelectorAll(".headed");
// console.log(mySelector);
// console.log(mySelector[0]);
// console.log(mySelector[1]);


// let mySelector = document.querySelector("button");
// console.log(mySelector);
// console.dir(mySelector);

// let mySelector = document.querySelectorAll("button");
// console.log(mySelector);
// console.log(mySelector[0]);



//changing style of elements

// document.body.style.background = "black";
// document.body.style.background = "blue";
// document.body.style.border = "10px solid black";

// let mySelector = document.body.childNodes;
// console.log(mySelector);
// console.log(mySelector[1]);
// mySelector[1].innerHTML = "Changed here";


//These were all about accessing different elements of html through javascript which can also be called accessing objects through javascript.




// Properties
//============
/*
    .tagName
    .innerText
    .innerHTML
    .textContent
    .childNode
    .children
*/


//tagName property

// let tag = document.querySelector("button");
// let tag = document.querySelectorAll("button");
// console.log(tag);

// let nameOfTag = tag.tagName;
// let nameOfTag = tag[0].tagName;

// console.log(nameOfTag);

// let tag = document.querySelectorAll("p");

// let nameOfTag = tag[0].tagName;
// console.log(nameOfTag);


//Dom always have three types of nodes
// - text Node
// - comment node
// - element node


// let mySelector = document.querySelectorAll("div");
// console.log(mySelector); //returns nodelist
// console.log(mySelector[0]); 
// console.log(mySelector[1]);

// let child = mySelector[0].children;
// console.log(child[0]);

//=======================
// .innerText property
// .innerHTML property

// let mySelector = document.querySelector("div");
// console.dir(mySelector);
// console.log(mySelector[0]);

// let  text = mySelector.innerText;
// let  textWithElement = mySelector.innerHTML;

// console.log(text);
// console.log(textWithElement);

// mySelector.innerHTML = "<i> hi </i>";
// mySelector.innerHTML = "<button> clickme </button>";

// mySelector.innerText = "<i> hi </i>";
// mySelector.innerText = "<button> clickme </button>";


// let mySelector = document.querySelector("div");
// let mySelector2 = document.querySelector("h3");
// console.log(mySelector);

// let  text = mySelector.innerText;

// let  text = mySelector.textContent;
// let  text = mySelector2.textContent;
// console.log(text);