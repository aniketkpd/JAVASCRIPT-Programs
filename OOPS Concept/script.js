//Understanding the OOPs Concept
//============================

//Creation of Objects

// const student = 
// {
//     //properties
//     fname : "aniket kumar prasad",
//     roll : 2102026,
//     marks : 99,

//     //methods
//     printMarks : function ()
//     {
//         console.log("Marks is ", this.marks);
//     }
// };



// const employee =
// {
//     Number_of_employee : 20,
//     calcTax : function ()
//     {
//         console.log("Tax is 10%");
//     },

//     calcTax2()
//     {
//         console.log("Tax is 20%");
//     }

// }


// const emp_Aniket = 
// {
//     salary : 20000,
//     work : "System Admin"
// };


// const emp_Shalini = 
// {
//     salary : 30000,
//     work : "Network Admin",
//     // Number_of_employee : 202
// };



// emp_Aniket.__proto__ = employee;
// emp_Shalini.__proto__ = employee;


//This was all we have created objects without using classes.

//Now creating Objects using classes.
//=================================

// class ToyotaCar
// {


//     constructor()
//     {
//         console.log("Swagat nhi kroge hamara");
//         console.log("Hum h constructor");
//     }

//     // constructor(brand)
//     // {
//     //     console.log("|| Constructor is initialized ||");
//     //     this.brandName = brand;
//     // }

//     start()
//     {
//         console.log("Start the CAR");
//     }

//     stop()
//     {
//         console.log("Stop the CAR");
//     }

//     setBrand(brand)
//     {
//         this.brandName = brand;
//     }
}


//creating an object using the class ToyotaCar
//==============================================

// let fortuner = new ToyotaCar();
// fortuner.setBrand("High");


// let lexus  = new ToyotaCar();
// lexus.setBrand("Low");


//Constructor will be automatically intiallized / inoked /called when we intialise a class in a object
// let fortuner = new ToyotaCar("car");
// let lexus  = new ToyotaCar("NEW car");

// let fortuner = new ToyotaCar();
// let lexus  = new ToyotaCar();



















