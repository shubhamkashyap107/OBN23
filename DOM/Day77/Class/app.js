

class User{
    // name = "Admin"
    // age = 24
    // city = "Delhi"

    


    constructor(n = "", age = "", ct = "", country = "India")
    {
        this.name = n
        this.age = age
        this.city = ct
    }

    sayHello()
    {
        console.log("Hello user!!")
    }


    introduce()
    {
        this.sayHello()
        console.log("Hello my name is", this.name, "and i live in", this.country)
    }
    
}

let user1 = new User("Shubham", 26, "Delhi")
// console.log(user1)
user1.introduce()