function simulateMultipleTask(){
    setTimeout(function(){
        console.log("Task completed in 1 Sec")
    },1000)
    setTimeout(function(){
        console.log("Task completed in 2 Sec")
    },2000)
    setTimeout(function(){
        console.log("Task completed in 3 Sec")
    },3000)


}

simulateMultipleTask()