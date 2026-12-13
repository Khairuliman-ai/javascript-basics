// super = keyword is used in classess to call the constructor or
//         access the properties and methods of a parent (superclass)
//         this = this object
//         super = the parent

class Animal{

    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    move(speed){
        console.log(`this ${this.name} can move at speed of ${speed}  km/h`);
    }

}

class Rabbit extends Animal{

    constructor(name, age, runSpeed){
        super(name, age);
        this.runSpeed = runSpeed;
    }

    run(){
        console.log(`this ${this.name} can run`);
        super.move(this.runSpeed);
    }

}

class Fish extends Animal{

        constructor(name, age, swimSpeed){
        super(name, age);
        this.swimSpeed = swimSpeed;
    }

    swim(){
        console.log(`this ${this.name} can swim`);
        super.move(this.swimSpeed);
    }

}

class Hawk extends Animal{

        constructor(name, age, flySpeed){
        super(name, age);
        this.flySpeed = flySpeed;
    }

    fly(){
        console.log(`this ${this.name} can run`);
        super.move(this.flySpeed);
    }

}

const rabbit = new Rabbit("rabbit", 2, 40);
const fish = new Fish("fish", 1, 30);
const hawk = new Hawk("Halk", 5, 110);

console.log(rabbit.name);
rabbit.run();

console.log(" ");

console.log(fish.name);
fish.swim();

console.log(" ");

console.log(hawk.name);
hawk.fly();

