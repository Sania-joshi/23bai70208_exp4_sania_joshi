import { useReducer, useMemo } from "react";
import { AppContext } from "./AppContext";
import { appReducer } from "../reducer/appReducer";

const initialState = {
  theme: "light",
  tasks: []
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // useMemo Optimization
  const totalTasks = useMemo(() => {
    console.log("Recalculating...");
    return state.tasks.length;
  }, [state.tasks]);

  return (
    <AppContext.Provider value={{ state, dispatch, totalTasks }}>
      {children}
    </AppContext.Provider>
  );
};