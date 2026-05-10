// let butt = document.createElement("button");
// butt.innerText = "click me";
// butt.style.backgroundColor = "red";
// butt.style.color = "white";


// let body = document.querySelector("body");

// body.prepend(butt);







//Next question

// let el = document.querySelector("p");
// // console.log(el);

// let attrOf = el.getAttribute("class");
// // console.log(attrOf);

// el.setAttribute("class","newClass");


//As we have used setAttribute we just replaced the new class with the new one but we dont want to replace rather we want to add new class to to existing class to combine the styling without losing our existing styling untill overritten.

//So we will try new approach called classList
/*
    el.classList.add(className);
    el.classList.remove(className);
*/



// let el = document.querySelector("p");
// // console.log(el);

// let classListOf = el.classList;
// console.log(classListOf);

// el.classList.add("newClass");
// el.classList.remove("newClass");