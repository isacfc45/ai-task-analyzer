import { useReducer } from "react";
import CreateTask from "./pages/CreateTask";
import TaskList from "./pages/TaskList";

function App() {
  const initialState = {
    refreshTrigger: 0,
    isProcessing: false,
  };

  function taskReducer(state, action) {
    switch (action.type) {
      case "TASK_CREATED":
        return {
          ...state,
          refreshTrigger: state.refreshTrigger + 1,
          isProcessing: true,
        };

      case "PROCESSING_FINISHED":
        return {
          ...state,
          isProcessing: false,
        };

      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(taskReducer, initialState);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        <h1 className="text-4xl font-bold text-center text-gray-800">
          AI Task Analyzer
        </h1>

        <CreateTask dispatch={dispatch} />

        <TaskList
          refreshTrigger={state.refreshTrigger}
          isProcessing={state.isProcessing}
          dispatch={dispatch}
        />
      </div>
    </div>
  );
}

export default App;
