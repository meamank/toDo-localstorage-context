import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos:[
            {
                id:1,
                text:'todo 1',
                completed:false
            },
            {
                id:2,
                text:'todo 2',
                completed:false
            }
          ],
          addTodo: (todo) => {},
          updateTodo: (id, todo) => {},
          deleteTodo: (id) => {},
          toggleComplete: (id) => {}
})

export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider