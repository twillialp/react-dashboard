import { useState, ChangeEvent } from "react"

function ToDoList(): any {

const [tasks, setTasks] = useState<string[]>(["Task 1", "Task 2", "Task 3"])
const [newTask, setNewTask] = useState<string>('')  

function handleInputChange(e: ChangeEvent<HTMLInputElement>): void {
    setNewTask(e.target.value)
}

function addTask(): void {
    if(newTask.trim() !== ""){
        setTasks(t => [...t, newTask]);
        setNewTask("");
    }
}

function deleteTask(index: number): void {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
}

    return (<>
    <div>
        <h1>To-Do List</h1>
        <div>
            <input type="text" placeholder="Enter a task here" value={newTask} onChange={handleInputChange}/>
            <button className="add-button" onClick={addTask}>Add</button> 
        </div>
        <ol>
            {tasks.map((task, index) => (
                <li key={index}>
                    <span className="text">{task}</span>
                  <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                </li>
            )) }
        </ol>
      
    </div>
    </>)

}

export default ToDoList