import { ADD_TODO, MARK_COMPLETE_TODO,MARK_INCOMPLETE_TODO, REMOVE_TODO } from "../Action/actionTypes";

const initialState = {
    todos: [],
    search: "",
}

const todoReducer = (state = initialState, action) => {
    switch(action.type){
        case ADD_TODO:
            return {
                todos: [...state.todos, {
                    id: Date.now(),
                    text: action.payLoad.text,
                    completed: false
                }],
                search: state.search
                 
            }
        case MARK_INCOMPLETE_TODO:
            return {
                ...state,
                todos: state.todos.map((todo) =>
                todo.id === action.payLoad.id
                    ? { ...todo, completed: false }
                    : todo
                ),
            };


        case MARK_COMPLETE_TODO:
            return {
                ...state,
                todos: state.todos.map((todo) =>
                todo.id === action.payLoad.id
                    ? { ...todo, completed: true }
                    : todo
                ),
            };
        case REMOVE_TODO:
            return{
                ...state,
                todos: state.todos.filter(todo => todo.id !== action.payLoad.id) 

            }
        default:
            return state;


    }
}

export default todoReducer;