class Vehicle{
    constructor (make,model){
        this.make = make
        this.model = model
    }

    getDetails(){
        return `Car Company : ${this.make} and Car Model : ${this.model}`

    }

    
}

class Car extends Vehicle{

    startEngine(){
        return `Engine Started`
    }
    

}