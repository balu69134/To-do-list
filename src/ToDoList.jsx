import { useState } from "react";
import React from "react";
import "./App.css";

function ToDoList() {
  const [tasks, setTasks] = useState("add a new task here...".split(" "));
  const [newTask, setNewTask] = useState("");

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
  };

  function addTask() {
    if (newTask.trim() === "") {
      return;
    }
    setTasks([...tasks, newTask]);
    setNewTask("");
  }
  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }
  function moveTaskUp(index) {
    if (index === 0) {
      return;
    }
    const temp = tasks[index];
    tasks[index] = tasks[index - 1];
    tasks[index - 1] = temp;
    setTasks([...tasks]);
  }
  function moveTaskDown(index) {
    if (index === tasks.length - 1) {
      return;
    }
    const temp = tasks[index];
    tasks[index] = tasks[index + 1];
    tasks[index + 1] = temp;
    setTasks([...tasks]);
  }
  return (
    <div className="to-do-list">
      <h1> To-Do-List</h1>
      <input
        type="text"
        placeholder="Add a new task"
        value={newTask}
        onChange={handleInputChange}
      />
      <button className="add-task-btn" onClick={addTask}>
        Add Task
      </button>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text"> {task}</span>
            <button
              className="delete-task-btn"
              onClick={() => deleteTask(index)}>
              Delete
            </button>
            <button className="move-up-btn" onClick={() => moveTaskUp(index)}>
              Move Up
            </button>
            <button
              className="move-down-btn"
              onClick={() => moveTaskDown(index)}>
              Move Down
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
export default ToDoList;
