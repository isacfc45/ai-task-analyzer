const prisma = require("../lib/prisma");

class TaskRepository {
  async create(data) {
    return prisma.task.create({
      data,
    });
  }

  async updateAIData(id, data) {
    return prisma.task.update({
      where: { id },
      data,
    });
  }

  async findAll() {
    return prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });
  }
}

module.exports = new TaskRepository();
