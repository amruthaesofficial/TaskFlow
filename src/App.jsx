import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [filter, setFilter] = useState('all')
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks')
  return savedTasks ? JSON.parse(savedTasks) : []
})
  useEffect(() => {
  localStorage.setItem('tasks', JSON.stringify(tasks))
}, [tasks])
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  function addTask() {
    if (task.trim() === '') return

    setTasks([...tasks, {
      id: Date.now(),
      title: task,
      completed: false,
dueDate: dueDate,
priority: priority
    }])

    setTask('')
    setDueDate('')
setPriority('Medium')
  } 

  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }
  function deleteTask(id) {
    setTasks(
      tasks.filter((item) => item.id !== id)
    )
  }
  function editTask(id, title) {
  setEditId(id)
  setEditText(title)
}

function updateTask() {
  setTasks(
    tasks.map((item) =>
      item.id === editId
        ? { ...item, title: editText }
        : item
    )
  )

  setEditId(null)
  setEditText('')
}

  const completedCount = tasks.filter(
  (item) => item.completed
).length

const pendingCount = tasks.filter(
  (item) => !item.completed
).length

const totalCount = tasks.length
const filteredTasks = tasks.filter((item) => {
  if (filter === 'completed') return item.completed
  if (filter === 'pending') return !item.completed
  return true
})

  return (
    <div className="app">
      <h1>TaskFlow</h1>
      <p>Organize your daily tasks</p>
      <div className="task-stats">
  <div>
    <h2>{totalCount}</h2>
    <p>Total Tasks</p>
  </div>

  <div>
    <h2>{completedCount}</h2>
    <p>Completed</p>
  </div>

  <div>
    <h2>{pendingCount}</h2>
    <p>Pending</p>
  </div>
</div>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
>
  <option value="High">High</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
</select>

        <input
  type="date"
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
/>

        <button onClick={addTask}>Add Task</button>
      </div>
      <div className="filter-buttons">
  <button onClick={() => setFilter('all')}>All</button>
  <button onClick={() => setFilter('pending')}>Pending</button>
  <button onClick={() => setFilter('completed')}>Completed</button>
</div>

      <div className="task-list">
  {filteredTasks.map((item) => (
    <div
      className={`task ${item.completed ? 'completed' : ''}`}
      key={item.id}
    >
      <label className="task-content">
        <input
          className="task-checkbox"
          type="checkbox"
          checked={item.completed}
          onChange={() => toggleTask(item.id)}
        />
        {editId === item.id ? (
  <input
    type="text"
    value={editText}
    onChange={(e) => setEditText(e.target.value)}
  />
) : (
  <span>{item.title}</span>
)}
      </label>
      <small className={`priority ${item.priority.toLowerCase()}`}>
  {item.priority}
</small>
      
      {editId === item.id ? (
  <button onClick={updateTask}>Save</button>
) : (
  <button onClick={() => editTask(item.id, item.title)}>
    Edit
  </button>
)}

      <button
        className="delete-btn"
        onClick={() => deleteTask(item.id)}
      >
        Delete
      </button>
    </div>
  ))}
</div>
   </div>
  )
}

export default App
