import { ADD_TODO, MARK_COMPLETE_TODO, MARK_INCOMPLETE_TODO, REMOVE_TODO 
} from "./actionTypes";


export const addTodo = (text) => ({
    type: ADD_TODO,
    payLoad: {text}
})

export const markIncompleteTodo = (id) => ({
    type: MARK_INCOMPLETE_TODO,
    payLoad: {id}
})

export const markCompleteTodo = (id) => ({
    type: MARK_COMPLETE_TODO,
    payLoad: {id}
})

export const removeTodo = (id) => ({
    type: REMOVE_TODO,
    payLoad: {id}
})

