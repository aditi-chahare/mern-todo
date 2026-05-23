const Todo = require("../models/todo");

const getTodos = async (req, res) => {
  const todos = await Todo.find();

  res.json(todos);
};

const addTodo = async (req, res) => {
  const { title, description } =
    req.body;

  const newTodo = new Todo({
    title,
    description,
  });

  await newTodo.save();

  res.json("Todo Added");
};

const updateTodo = async (req, res) => {
  const { id } = req.params;

  const { title, description } =
    req.body;

  await Todo.findByIdAndUpdate(id, {
    title,
    description,
  });

  res.json("Todo Updated");
};

const completeTodo = async (req, res) => {
  const { id } = req.params;

  const todo = await Todo.findById(id);

  todo.completed = !todo.completed;

  await todo.save();

  res.json("Todo Completed");
};

const deleteTodo = async (req, res) => {
  const { id } = req.params;

  await Todo.findByIdAndDelete(id);

  res.json("Todo Deleted");
};

module.exports = {
  getTodos,
  addTodo,
  updateTodo,
  completeTodo,
  deleteTodo,
};