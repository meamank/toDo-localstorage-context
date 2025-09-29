import React, { useState } from 'react'
import { useTodo } from '../context/todoContext'

function TodoItem({todo}) {
    const [isTodoEditable, setTodoEditable] = useState(false)
    const [todoText, setTodoText] = useState(todo.text)

    const {deleteTodo, toggleComplete, updateTodo} = useTodo()

    const editTodo = () => {
        updateTodo(todo.id, {...todo, text:todoText})
        setTodoEditable(false)
}


  return (
    <div className='flex w-2xl mt-2 rounded-b-md p-1 justify-between items-center'>
        <input 
            type="checkbox" 
            className='cursor-pointer'
            checked={todo.completed}
            onChange={() => toggleComplete(todo.id)}
        />
        <input 
            type="text"
            value={todoText}
            className={`text-sm ml-2 border outline-none w-full rounded-lg ${
                    isTodoEditable ? "border-black/10 py-1 px-2" : "border-transparent"
                } ${todo.completed ? "line-through" : ""}`}
            onChange={(e) => setTodoText(e.target.value)}
            readOnly={!isTodoEditable}
        />
        <div className='flex justify-between items-center text-sm gap-1 text-white'>
            <button type='button' onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setTodoEditable((prev) => !prev)
                    
                }} 
                disabled={todo.completed}
                className='bg-zinc-400 py-1 px-3 rounded-sm'>{isTodoEditable ? 'save' : 'Edit'}</button>
            <button type='button' onClick={() => deleteTodo(todo.id)} className='bg-red-500 py-1 px-3 rounded-sm'>delete</button>
        </div>
        
    </div>
  )
}

export default TodoItem