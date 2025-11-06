// CLASS
class person
{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    greet()
    {
        console.log(`Hi, my name is ${this.name} I'm ${this.age} year old`)
    }
}

const person1 = new person("razik", 20);
const person2 = new person("hameed", 24)
const person3 = new person("kareem", 30)

person1.greet();
person2.greet();
person3.greet();
