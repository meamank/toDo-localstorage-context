import React, { useState } from 'react'
import { useTodo } from '../context/todoContext'

function InputForm() {
    const [todoText, setTodoText] = useState('')

    const {addTodo} = useTodo()

    const handleAdd = (e) => {
      e.preventDefault()
      if(!todoText) return
      
      addTodo({text:todoText, completed:false})
      setTodoText('')
    }
  return (
    <form onSubmit={ handleAdd} className='flex min-w-2xl'>
      <input 
        className='font-semibold text-lg border border-zinc-700 rounded-l-lg px-3 py-1.5 outline-none w-full'
        type="text"
        placeholder='start writing.....'
        value={todoText}
        onChange={(e) => setTodoText(e.target.value)}
    />
    <button type='submit' className='rounded-r-lg px-3 py-1 bg-amber-600 text-zinc-700 shrink-0'>
      Add
    </button>
    </form>
    
  )
}

export default InputForm