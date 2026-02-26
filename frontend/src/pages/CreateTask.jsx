import { useState } from "react";
import { api } from "../services/api";

export default function CreateTask({ dispatch }) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResultado(null);

    try {
      const response = await api.post("/tasks", { titulo, descricao });
      setResultado(response.data);
      setTitulo("");
      setDescricao("");
      dispatch({ type: "TASK_CREATED" });
    } catch (error) {
      alert("Erro ao criar tarefa" + error.message);
    }

    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        Criar Nova Tarefa
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Título da tarefa"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <textarea
          placeholder="Descrição detalhada"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          rows="4"
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Analisando com IA..." : "Analisar com IA"}
        </button>
      </form>

      {resultado && (
        <div className="mt-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-lg mb-2">Resultado da IA</h3>
          <p>
            <strong>Categoria:</strong> {resultado.categoria}
          </p>
          <p>
            <strong>Dificuldade:</strong> {resultado.dificuldade}
          </p>
          <p>
            <strong>Próximo passo:</strong> {resultado.proximo_passo}
          </p>
        </div>
      )}
    </div>
  );
}
