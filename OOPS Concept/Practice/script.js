// let data = "Secret Information";

// class User
// {
//     constructor(name, email)
//     {
//         this.name = name;
//         this.email = email;
//     }

//     viewdata()
//     {
//         console.log("Data = ", data);
//     }
// }


// let student1 = new User("Aniket" , "aniket@gmail.com");
// let student2 = new User("Shiddhi", "shiddi@gmail.com")



//Another
let data = "Secret Information";

class User
{
    constructor(name, email)
    {
        this.name = name;
        this.email = email;
    }

    viewdata()
    {
        console.log("Data = ", data);
    }
}

class Admin extends User
{
    constructor(name, email)
    {
        super(name, email);
    }
    editData()
    {
        data = "Some new value";
    }
}

let Admin1 = new Admin("Aniket","aniket@gmail.com");
