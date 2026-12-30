function Person(n, a, ct)
{
    this.name = n
    this.age = a
    this.city = ct
}


Person.prototype.sayHi = function()
{
    console.log("Hello")
}

const p1 = new Person("A",1, "Delhi")



console.log(Person.__proto__)
console.log(Function.prototype)


console.log(Person.__proto__ == Function.prototype)

