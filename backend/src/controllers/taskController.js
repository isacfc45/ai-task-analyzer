const taskService = require("../services/taskService");

exports.createTask = async (req, res) => {
  try {
    const task = await taskService.createTask(req.body);
    return res.status(201).json(task);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await taskService.listTasks();
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar tarefas" });
  }
};
