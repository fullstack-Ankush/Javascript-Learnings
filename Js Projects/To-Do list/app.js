document.addEventListener('DOMContentLoaded', function() {
    const Input_task = document.getElementById('task-input')
    const TaskButton = document.getElementById('add-task-btn')
    const Todolist = document.getElementById('todo-list')
    const taskArr = JSON.parse(localStorage.getItem("tasks")) || []


    TaskButton.addEventListener('click', ()=>{
        let task = Input_task.value.trim()
        taskArr.forEach(tasks => {
        RenderTask(tasks)
        });
    
        const TaskObj = {
        Id : Date.now(),
        Name : task,
        Completed : false
    }
    if(task === "") return ;
    taskArr.push(TaskObj)
    SaveTask()
    console.log(taskArr);
    task = ""

    




    } )
    function SaveTask(){
    localStorage.setItem("tasks", JSON.stringify(taskArr))
    }

    function RenderTask(taskArr){
        console.log(taskArr);


    }

})