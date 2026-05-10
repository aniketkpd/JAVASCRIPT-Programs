// class Parent
// {   
//     // constructor()
//     // {
//     //     console.log("I am constructor of parent");
//     // }
//     hello()
//     {
//         console.log("Hello");
//     }
// }

// class Child extends Parent 
// {
//     constructor()
//     {
//         console.log("I am constructor of child");
//     }
// }

// let obj = new Child();


// class Person
// {
//     eat()
//     {
//         console.log("eat");
//     }

//     sleep()
//     {
//         console.log("sleep");
//     }
// }

// class Engineer extends Person
// {
//     work()
//     {
//         console.log("Solve Problems");
//     }
// }

// class Doctor extends Person
// {
//     work()
//     {
//         console.log("Treats Patients");
//     }
// }

// let Aniket = new Engineer();
// let Vishal = new Doctor();
 
class Parent
{   
    constructor()
    {
        console.log("I am constructor of parent");
    }
    hello()
    {
        console.log("Hello");
    }
}

class Child extends Parent 
{
    constructor()
    {
        super(); //call the parents constructor
        console.log("I am constructor of child");
    }
}

let obj = new Child();