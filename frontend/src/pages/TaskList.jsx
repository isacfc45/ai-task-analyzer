import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      alert("Erro ao buscar tarefas");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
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
                <td className="p-3 text-gray-600">{task.proximo_passo}</td>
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
