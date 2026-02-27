import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const TasksCrud = () => {

  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [editTask, setEditTask] = useState(null)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  const [taskForm, setTaskForm] = useState({
    name: "",
    description: "",
    status: ""
  })

  useEffect(() => {
    const fetchTasks = async () => {
      const data = await axios.get("http://localhost:9000/api/tasks");
      console.log(data.data)
      setTasks(data.data.data)
      setLoading(false)
    }
    setTimeout(() => {
      fetchTasks();
    }, 3000)

    // setInterval(() => {
    //   fetchTasks();
    // }, 3000)

    // const interval = setInterval(fetchTasks, 5000); // every 5 sec
    // return () => clearInterval(interval); // cleanup (VERY IMPORTANT)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500)

    return () => clearTimeout(timer)
  }, [search])

  if (loading) return <p>Loading...</p>

  const handleChange = (e) => {
    const { name, value } = e.target
    setTaskForm({ ...taskForm, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const response = await axios.post("http://localhost:9000/api/tasks", taskForm)
    console.log(response.data)
    if (response.data.success) {
      toast.success('Task added successfully!');
      setTaskForm({
        name: '',
        description: '',
        status: ''
      });
      setTasks(prev => [response.data.data, ...prev]);
    } else {
      toast.error('Failed to add task. Please try again.');
    }
  }

  const handleEdit = async(task) =>{
    setEditTask(task._id)
    setTaskForm({
      name : task.name, 
      description : task.description,
      status : task.status
    })
  }


  const handleDelete = async (id) => {
    const response = await axios.delete(`http://localhost:9000/api/tasks/${id}`)
    if (response.data.success) {
      toast.success("Task Deleted Successfully")
      setTasks(prev => prev.filter(task => task._id !== id));
    } else {
      toast.error("Failed to delete task. Please try again.")
    }
  }

  // Normal Search
  // const filteredTasks = tasks.filter(task =>
  //   task.name.toLowerCase().includes(search.toLowerCase()) ||
  //   task.description.toLowerCase().includes(search.toLowerCase()) ||
  //   task.status.toLowerCase().includes(search.toLowerCase())
  // )

  // Debounced Search
  const filteredTasks = tasks.filter(task =>
    task.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    task.description.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    task.status.toLowerCase().includes(debouncedSearch.toLowerCase())
  )

  return (
    <div>
      <ToastContainer position='top-right' autoClose={3000} />
      <h1>Tasks Manager Crud</h1>

      <form onSubmit={handleSubmit}>
        <input value={taskForm.name} name='name' type="text" placeholder='name' onChange={handleChange} />
        <input value={taskForm.description} name='description' type="text" placeholder='description' onChange={handleChange} />
        <select name="status" value={taskForm.status} onChange={handleChange}>
          <option value="">Select status</option>
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button type='submit'>Add Task</button>
      </form>

      <input type="text" placeholder='search...' value={search} onChange={(e) => setSearch(e.target.value)} />

      {filteredTasks.map((task) => (
        <ul key={task._id}>
          <li>{task.name}</li>
          <li>{task.description}</li>
          <li>{task.status}</li>
          <button onClick={() => handleEdit(task)}>Edit</button>
          <button onClick={() => handleDelete(task._id)}>Delete</button>
        </ul>
      ))}
    </div>
  )
}

export default TasksCrud












// const express = require("express");
// const app = express();

// app.use(express.json());

// // 👉 Static data (fake database)
// let users = [
//   { id: 1, name: "Karm", age: 22 },
//   { id: 2, name: "Rahul", age: 25 }
// ];


// // ==================
// // 📌 CREATE
// // ==================
// app.post("/users", (req, res) => {
//   const newUser = {
//     id: Date.now(),
//     name: req.body.name,
//     age: req.body.age
//   };

//   users.push(newUser);
//   res.json(newUser);
// });


// // ==================
// // 📌 READ ALL
// // ==================
// app.get("/users", (req, res) => {
//   res.json(users);
// });


// // ==================
// // 📌 READ ONE
// // ==================
// app.get("/users/:id", (req, res) => {
//   const user = users.find(u => u.id == req.params.id);

//   if (!user) return res.status(404).json({ message: "User not found" });

//   res.json(user);
// });


// // ==================
// // 📌 UPDATE
// // ==================
// app.put("/users/:id", (req, res) => {
//   const user = users.find(u => u.id == req.params.id);

//   if (!user) return res.status(404).json({ message: "User not found" });

//   user.name = req.body.name || user.name;
//   user.age = req.body.age || user.age;

//   res.json(user);
// });


// // ==================
// // 📌 DELETE
// // ==================
// app.delete("/users/:id", (req, res) => {
//   users = users.filter(u => u.id != req.params.id);
//   res.json({ message: "User deleted" });
// });


// app.listen(5000, () => console.log("Server running"));