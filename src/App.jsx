
import { useEffect, useState } from 'react'
import './App.css'
import InputForm from './components/InputForm'
import Input from './components/InputForm'
import TodoItem from './components/TodoItem'
import { TodoProvider, useTodo } from './context/todoContext'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos((existingTodos) => [{id:Date.now(), completed:false, ...todo}, ...existingTodos])
  }
  const deleteTodo = (id) => {
    setTodos((existingTodos) => existingTodos.filter((existingTodo) => existingTodo.id !== id))
  }
  const toggleComplete = (id) => {
    setTodos((existingTodos) => existingTodos.map((existingTodo) => existingTodo.id === id ? {...existingTodo, completed: !existingTodo.completed} : existingTodo))
  }
  const updateTodo = (id, todo) => {
    setTodos((existingTodos) => existingTodos.map((existingTodo) => existingTodo.id === id ? todo : existingTodo))
    
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem('todos'))

    if(todos && todos.length) setTodos(todos)
  },[])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  },[todos])

  return (
    <TodoProvider value={{todos, addTodo, deleteTodo, toggleComplete,updateTodo}}>
    <div className='flex flex-col w-full min-h-screen bg-amber-100 justify-start items-center py-6 text-2xl font-bold text-zinc-700 gap-3'>
      <h1>Todo with LocalStorage</h1>
      <InputForm />
      {todos.map((item) => (
        <TodoItem key={item.id} todo={item}/>
      ))}
      {/* <TodoItem /> */}
    </div>
   </TodoProvider>
  )
}

export default App
