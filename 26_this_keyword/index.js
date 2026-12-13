// this = reference to the object where THIS is used 
//        (the object depends on the immediate contex)
//        person.name = this.name

const person1 = {
    firstName: "Spongebob",
    lastName: "Squarepants",
    age: 30,
    isEmployed: true,
    sayHello: function(){console.log(`Hi I'm ${this.firstname} ${this.lastName}`)} 
}

person1.sayHello();