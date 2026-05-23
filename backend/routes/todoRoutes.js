const express = require("express");

const {
  getTodos,
  addTodo,
  updateTodo,
  completeTodo,
  deleteTodo,
} = require("../controllers/todoController");

const router = express.Router();

router.get("/todos", getTodos);

router.post("/add", addTodo);

router.put("/update/:id", updateTodo);

router.put(
  "/complete/:id",
  completeTodo
);

router.delete(
  "/delete/:id",
  deleteTodo
);

module.exports = router;