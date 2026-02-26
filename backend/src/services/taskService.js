const taskRepository = require("../repositories/taskRepository");
const { sendTaskToWebhook } = require("./webhookService");

class TaskService {
  async createTask({ titulo, descricao }) {
    const newTask = await taskRepository.create({
      titulo,
      descricao,
      status: "pendente",
    });

    this.processAI(newTask);

    return newTask;
  }

  async processAI(task) {
    try {
      const response = await sendTaskToWebhook(task);

      const { categoria, dificuldade, proximo_passo } = response.data.output;

      await taskRepository.updateAIData(task.id, {
        categoria,
        dificuldade,
        proximoPasso: proximo_passo,
        status: "concluida",
      });
    } catch (error) {
      console.error("Erro ao processar IA:", error.message);
    }
  }

  async listTasks() {
    return taskRepository.findAll();
  }
}

module.exports = new TaskService();
