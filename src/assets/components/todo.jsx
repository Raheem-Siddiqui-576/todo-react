import React from 'react'
import { useState } from 'react'

export default function Todo() {
  let [input, setInput] = useState("")
  let [todos, setTodos] = useState([])
  let [isEditing, setIsEditing] = useState(false)
  let [editId, setEditId] = useState(null)

  let handleInput = (e) => {
    setInput(e.target.value)
  }

  let addTodo = () => {
    if (input.trim() !== "") {
      let newTodo = {
        id: Date.now(),
        text: input,
        completed: false
      }
      setTodos([...todos, newTodo])
      setInput("")
    }
  }

  let deleteTodo = (id) => {
    let remainingTodos = todos.filter((todo) => todo.id !== id)
    setTodos(remainingTodos)
  }

  let editTodo = (id, text) => {
    setInput(text)
    setIsEditing(true)
    setEditId(id)
  }

  let updateTodo = () => {
    if (input.trim() !== "") {
      let updatedTodos = todos.map((todo) => {
        if (todo.id === editId) {
          return { ...todo, text: input }
        }
        return todo
      })
      setTodos(updatedTodos)
      setInput("")
      setIsEditing(false)
      setEditId(null)
    }
  }

  let toggleComplete = (id) => {
    let toggledTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed }
      }
      return todo
    })
    setTodos(toggledTodos)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Todo List</h1>
      
      <div>
        <input
          type="text"
          value={input}
          onChange={handleInput}
          placeholder="Enter task..."
          style={{ padding: "10px", width: "250px", marginRight: "10px" }}
        />
        
        {isEditing ? (
          <button onClick={updateTodo} style={{ padding: "10px", cursor: "pointer" }}>
            Update
          </button>
        ) : (
          <button onClick={addTodo} style={{ padding: "10px", cursor: "pointer" }}>
            Add
          </button>
        )}
      </div>

      <div style={{ marginTop: "30px" }}>
        {todos.length === 0 ? (
          <p>No todos yet. Add something!</p>
        ) : (
          todos.map((todo) => {
            return (
              <div
                key={todo.id}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "10px",
                  margin: "10px",
                  padding: "10px",
                  border: "1px solid #ccc",
                  width: "400px",
                  marginLeft: "auto",
                  marginRight: "auto"
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                />
                
                <p
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    margin: 0,
                    width: "200px",
                    textAlign: "left"
                  }}
                >
                  {todo.text}
                </p>
                
                <button
                  onClick={() => editTodo(todo.id, todo.text)}
                  style={{ cursor: "pointer", backgroundColor: "blue", color: "white", border: "none", padding: "5px 10px" }}
                >
                  Edit
                </button>
                
                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={{ cursor: "pointer", backgroundColor: "red", color: "white", border: "none", padding: "5px 10px" }}
                >
                  Delete
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}