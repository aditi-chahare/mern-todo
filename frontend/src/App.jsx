import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaTrash,
  FaEdit,
  FaCheck,
} from "react-icons/fa";

import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const [todos, setTodos] = useState([]);

  const [filter, setFilter] =
    useState("all");

  const [editId, setEditId] =
    useState(null);

  const getTodos = async () => {
    const res = await axios.get(
      "http://13.200.253.243:5000/todos"
    );

    setTodos(res.data);
  };

  useEffect(() => {
    getTodos();
  }, []);

  const addOrUpdateTodo = async () => {
    if (!title || !description) return;

    if (editId) {
      await axios.put(
        `http://13.200.253.243:5000/update/${editId}`,
        {
          title,
          description,
        }
      );

      setEditId(null);
    } else {
      await axios.post(
        "http://13.200.253.243:5000/add",
        {
          title,
          description,
        }
      );
    }

    setTitle("");
    setDescription("");

    getTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(
      `http://13.200.253.243:5000/delete/${id}`
    );

    getTodos();
  };

  const completeTodo = async (id) => {
    await axios.put(
      `http://13.200.253.243:5000/complete/${id}`
    );

    getTodos();
  };

  const editTodo = (todo) => {
    setTitle(todo.title);

    setDescription(todo.description);

    setEditId(todo._id);
  };

  const completedTasks = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingTasks =
    todos.length - completedTasks;

  return (
    <div className="container">
      <h1>Todo List</h1>

      <p className="subtitle">
        Stay organized and get things done!
      </p>

      <div className="stats">
        <div className="card">
          <h2>{todos.length}</h2>

          <p>Total Tasks</p>
        </div>

        <div className="card">
          <h2>{completedTasks}</h2>

          <p>Completed</p>
        </div>

        <div className="card">
          <h2>{pendingTasks}</h2>

          <p>Pending</p>
        </div>
      </div>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Enter description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <button onClick={addOrUpdateTodo}>
          {editId
            ? "Update Task"
            : "Add Task"}
        </button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button
          onClick={() =>
            setFilter("completed")
          }
        >
          Completed
        </button>

        <button
          onClick={() =>
            setFilter("pending")
          }
        >
          Pending
        </button>
      </div>

      <div className="todos">
        {todos
          .filter((todo) => {
            if (filter === "completed")
              return todo.completed;

            if (filter === "pending")
              return !todo.completed;

            return true;
          })

          .map((todo) => (
            <div
              className={`todo ${
                todo.completed
                  ? "completed"
                  : ""
              }`}
              key={todo._id}
            >
              <div>
                <h3>{todo.title}</h3>

                <p>{todo.description}</p>

                <small>
                  {new Date(
                    todo.createdAt
                  ).toLocaleDateString()}
                </small>
              </div>

              <div className="btns">
                <button
                  className="complete"
                  onClick={() =>
                    completeTodo(todo._id)
                  }
                >
                  <FaCheck />
                </button>

                <button
                  className="edit"
                  onClick={() =>
                    editTodo(todo)
                  }
                >
                  <FaEdit />
                </button>

                <button
                  className="delete"
                  onClick={() =>
                    deleteTodo(todo._id)
                  }
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;