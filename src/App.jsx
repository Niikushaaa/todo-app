import { useState } from "react";
import "./App.css";
import emptyImage from "./assets/Detective-check-footprint 1.svg";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [todos, setTodos] = useState([
    { id: 1, text: "NOTE #1", completed: false },
    { id: 2, text: "NOTE #2", completed: true },
    { id: 3, text: "NOTE #3", completed: false },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [todoText, setTodoText] = useState("");
  const [editingTodo, setEditingTodo] = useState(null);

  const openAddModal = () => {
    setTodoText("");
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  const openEditModal = (todo) => {
    setTodoText(todo.text);
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTodoText("");
    setEditingTodo(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (todoText.trim() === "") {
      return;
    }

    if (editingTodo) {
      const updatedTodos = todos.map((todo) =>
        todo.id === editingTodo.id
          ? { ...todo, text: todoText.toUpperCase() }
          : todo
      );

      setTodos(updatedTodos);
    } else {
      const newTodo = {
        id: Date.now(),
        text: todoText.toUpperCase(),
        completed: false,
      };

      setTodos([...todos, newTodo]);
    }

    closeModal();
  };

  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );

    setTodos(updatedTodos);
  };

  const selectFilter = (value) => {
    setFilter(value);
    setIsFilterOpen(false);
  };

  const getFilterLabel = () => {
    if (filter === "COMPLETE") return "Complete";
    if (filter === "INCOMPLETE") return "Incomplete";
    return "ALL";
  };

  const visibleTodos = todos
    .filter((todo) => todo.text.toLowerCase().includes(search.toLowerCase()))
    .filter((todo) => {
      if (filter === "COMPLETE") return todo.completed;
      if (filter === "INCOMPLETE") return !todo.completed;
      return true;
    });

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="todo-page">
        <h1>TODO LIST</h1>

        <div className="top-controls">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search note..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span className="search-icon">⌕</span>
          </div>

          <div className="custom-select">
            <button
              type="button"
              className={isFilterOpen ? "select-button active" : "select-button"}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <span>{getFilterLabel()}</span>
              <span className="select-arrow">{isFilterOpen ? "⌃" : "⌄"}</span>
            </button>

            {isFilterOpen && (
              <div className="select-menu">
                <button type="button" onClick={() => selectFilter("ALL")}>
                  All
                </button>

                <button type="button" onClick={() => selectFilter("COMPLETE")}>
                  Complete
                </button>

                <button type="button" onClick={() => selectFilter("INCOMPLETE")}>
                  Incomplete
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Change theme"
          >
            {darkMode ? "☀" : "☾"}
          </button>
        </div>

        <div className="content-area">
          <div className="notes-list">
            {visibleTodos.length === 0 ? (
              <div className="empty-state">
                <img src={emptyImage} alt="Empty notes" />
                <p>Empty...</p>
              </div>
            ) : (
              visibleTodos.map((todo) => (
                <div className="note-item" key={todo.id}>
                  <button
                    type="button"
                    className={todo.completed ? "checkbox checked" : "checkbox"}
                    onClick={() => toggleTodo(todo.id)}
                    aria-label="Toggle note"
                  >
                    {todo.completed && "✓"}
                  </button>

                  <p
                    className={
                      todo.completed ? "note-text completed" : "note-text"
                    }
                  >
                    {todo.text}
                  </p>

                  <div className="note-actions">
                    <button
                      type="button"
                      className="edit-button"
                      onClick={() => openEditModal(todo)}
                      aria-label="Edit note"
                    >
                      ✎
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => deleteTodo(todo.id)}
                      aria-label="Delete note"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <button type="button" className="add-floating" onClick={openAddModal}>
            +
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-bg">
          <div className="modal">
            <h2>{editingTodo ? "EDIT NOTE" : "NEW NOTE"}</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Input your note..."
                value={todoText}
                onChange={(e) => setTodoText(e.target.value)}
                autoFocus
              />

              <div className="modal-buttons">
                <button type="button" onClick={closeModal}>
                  CANCEL
                </button>

                <button type="submit">{editingTodo ? "SAVE" : "APPLY"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;