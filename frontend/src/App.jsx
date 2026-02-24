import CreateTask from "./pages/CreateTask";
import TaskList from "./pages/TaskList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        <h1 className="text-4xl font-bold text-center text-gray-800">
          AI Task Analyzer
        </h1>

        <CreateTask />
        <TaskList />
      </div>
    </div>
  );
}

export default App;
