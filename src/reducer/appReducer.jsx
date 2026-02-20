/**
 * App Reducer - Manages global state with useReducer
 * Actions: ADD_TASK, DELETE_TASK, TOGGLE_THEME
 */

export const appReducer = (state, action) => {
  switch (action.type) {
    // Action 1: Add a new task to the tasks array
    case "ADD_TASK":
      return { 
        ...state, 
        tasks: [...state.tasks, action.payload] 
      };

    // Action 2: Delete a task by index
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((_, i) => i !== action.payload)
      };

    // Action 3: Toggle theme between light and dark
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light"
      };

    default:
      return state;
  }
};