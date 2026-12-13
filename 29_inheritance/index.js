// inheritance = allows a new class to inherit properties and methods 
//               from an existing class (parent -> child)
//               - help with code reusability

class Animal{

    alive = true;

    eat(){
        console.log(`This ${this.name} is eating`);
    }

}

class Rabbit extends Animal{

    name = "rabbit";

    run(){
        console.log(`The ${this.name} is running`);
    }

}

class Fish extends Animal{

    name = "fish";

}

class Hawk extends Animal{

    name = "hawk";

}

const fish = new Fish();
const rabbit = new Rabbit();

fish.eat();
rabbit.run();