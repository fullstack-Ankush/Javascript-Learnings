// function createCounter(){
//     let counter = 5;
//     return function(){
        
//         return ++counter
//     }

// }

// let result = createCounter()

// console.log(result())
// console.log(result())
// console.log(result())
// console.log(result())



function outer(){
    let counter = 0
    return function(){
        counter++
        return counter
    }
}

let increment = outer()



console.log(increment())
console.log(increment())
console.log(increment())