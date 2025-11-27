import React, { useEffect, useState } from "react";
import {
  getAllTodos,
  deleteTodo,
  createTodo,
  toggleTodo,
} from "../../api/todoApi";
import { Link } from "react-router-dom";
import { Switch } from "antd";
import "./Todo.css";

interface Todo {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  // const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState({ title: "", description: "" });

  const fetchTodos = async (): Promise<Todo[]> => {
    try {
      const todosList = await getAllTodos();
      if (todosList.isArray) {
        setTodos(todosList);
      } else {
        setTodos([]);
      }
      return todosList;
    } catch (error) {
      console.error("Error fetching todos:", error);
      return [];
    } finally {
      // setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const createdTodo = await createTodo(newTodo);
      if (createdTodo && createdTodo._id) {
        setTodos((prev) => [createdTodo, ...prev]);
      }
      setNewTodo({ title: "", description: "" });
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  const handleToggle = async (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? { ...t, completed: !t.completed } : t))
    );

    try {
      await toggleTodo(id);
    } catch (err) {
      console.error(err);
      console.log("Failed to toggle");

      setTodos((prev) =>
        prev.map((t) => (t._id === id ? { ...t, completed: !t.completed } : t))
      );
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTodo({ ...newTodo, [e.target.name]: e.target.value });
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <form onSubmit={handleCreate} className="todo-form">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newTodo.title}
          onChange={handleChange}
          className="todo-input"
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newTodo.description}
          onChange={handleChange}
          className="todo-input"
        />
        <button type="submit" className="todo-button">
          Add Todo
        </button>
      </form>
      <ul className="todo-list">
        {todos?.filter(Boolean).map((todo) =>
          todo ? (
            <li key={todo._id} className="todo-item">
              <Link to={`/todo/${todo._id}`} className="todo-title">
                {todo.title}
              </Link>
              <div className="todo-buttons">
                <Switch
                  value={todo.completed}
                  className="toggle"
                  onChange={() => handleToggle(todo._id)}
                ></Switch>
                <button
                  onClick={() => handleDelete(todo._id)}
                  className="todo-button"
                >
                  Delete
                </button>
                <Link to={`/todo/edit/${todo._id}`} className="todo-button">
                  Edit
                </Link>
              </div>
            </li>
          ) : null
        )}
      </ul>
    </div>
  );
};

export default TodoList;
