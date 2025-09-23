function SimulateAsyncTask(){
    setTimeout(function(){
        console.log("Task Completed in 3 sec")
    },3000)
}
SimulateAsyncTask()
// console.log(SimulateAsyncTask())