let bd = document.querySelector("body");
console.log(bd);

bd.style.backgroundColor = "white";
fun = () =>
{
    if (bd.style.backgroundColor == "white")
    {
        bd.style.backgroundColor = "black";
    }
    else
    {
        bd.style.backgroundColor = "white"; 
    }
}

bd.addEventListener("click", fun);
