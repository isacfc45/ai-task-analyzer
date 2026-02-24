const db = require("../database/database");
const { analyzeTaskWithAI } = require("../services/openaiService");
const { sendTaskToWebhook } = require("../services/webhookService");

exports.createTask = async (req, res) => {
  try {
    const { titulo, descricao } = req.body;

    if (!titulo || !descricao) {
      return res
        .status(400)
        .json({ error: "Título e descrição são obrigatórios" });
    }

    // 🔥 1. Chamar IA
    const aiResult = await analyzeTaskWithAI(titulo, descricao);

    const { categoria, dificuldade, proximo_passo } = aiResult;

    // 🔥 2. Salvar no banco com dados da IA
    const query = `
      INSERT INTO tasks (titulo, descricao, categoria, dificuldade, proximo_passo)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.run(
      query,
      [titulo, descricao, categoria, dificuldade, proximo_passo],
      function (err) {
        if (err) {
          return res.status(500).json({ error: "Erro ao salvar tarefa" });
        }

        const newTask = {
          id: this.lastID,
          titulo,
          descricao,
          categoria,
          dificuldade,
          proximo_passo,
        };

        // 🔥 Dispara webhook (não bloqueante)
        sendTaskToWebhook(newTask);

        return res.status(201).json(newTask);
      },
    );
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao analisar tarefa com IA" });
  }
};

exports.getTasks = (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Erro ao buscar tarefas" });
    }

    res.json(rows);
  });
};
