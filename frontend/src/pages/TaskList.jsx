import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function TaskList({ refreshTrigger, isProcessing, dispatch }) {
  const [tasks, setTasks] = useState([]);
  const [isPolling, setIsPolling] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [refreshTrigger]);

  useEffect(() => {
    if (!isProcessing) return;

    const interval = setInterval(() => {
      fetchTasks(true);
    }, 2000);

    return () => clearInterval(interval);
  }, [isProcessing]);

  const fetchTasks = async (silent = false) => {
    if (!silent) setLoading(true);

    const response = await api.get("/tasks");
    setTasks(response.data);

    if (!silent) setLoading(false);

    const hasPending = response.data.some((t) => t.status === "pendente");

    if (!hasPending) {
      dispatch({ type: "PROCESSING_FINISHED" });
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      {isProcessing && (
        <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full"></div>
            <span className="text-gray-600 text-sm">
              IA analisando tarefa...
            </span>
          </div>
        </div>
      )}
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        Lista de Tarefas
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Título</th>
              <th className="p-3">Categoria</th>
              <th className="p-3">Dificuldade</th>
              <th className="p-3">Próximo Passo</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr
                key={task.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-3 font-medium text-gray-800">{task.titulo}</td>
                <td className="p-3">{task.categoria}</td>
                <td className="p-3">{task.dificuldade}</td>
                <td className="p-3 text-gray-600">{task.proximoPasso}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {tasks.length === 0 && (
          <p className="text-center py-6 text-gray-500">
            Nenhuma tarefa cadastrada ainda.
          </p>
        )}
      </div>
    </div>
  );
}
