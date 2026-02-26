const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const { validate } = require("../middlewares/validate");
const { createTaskSchema } = require("../validations/task.schema");

router.post("/", taskController.createTask);
router.get("/", taskController.getTasks);
router.post("/", validate(createTaskSchema), taskController.createTask);

module.exports = router;
