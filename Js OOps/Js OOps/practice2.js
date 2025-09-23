function Person(name ,age){
    this.name = name;
    this.age = age;


    this.greet = function(){
        return `Hello , my name is ${this.name}`;
    };

}

let Amit = new Person('Amit',35)

console.log(Amit.greet())