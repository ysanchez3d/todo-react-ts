import Sidebar from "./components/Sidebar";
import Modal from "./components/Modal";
import Header from "./components/Header";
import Todo from "./components/Todo";
import services from "./services/services";
import { sortByDate, addDueDates } from "./utils/todoUtils";

import { useState, useEffect } from "react";
import "./assets/stylesheets/reset.css";
import "./assets/stylesheets/todo.css";
import newItemImage from "./assets/images/plus.png";
import type { Todo as TodoType } from "./types/types";

function App() {
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [selectedTodo, setSelectedTodo] = useState<TodoType | null>(null);
  const [selected, setSelected] = useState({ title: "", count: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  useEffect(() => {
    getAllTodos();
  }, []);

  useEffect(() => {
    setSelected({
      title: "All Todos",
      count: todos.length
    });
  }, [todos]);

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    console.log("formData: ", formData);

    if (!selectedTodo) {
      const response = await services.createTodo(formData);
      if (!response) return;
    } else {
      await services.updateTodo(selectedTodo.id, formData);
      setSelectedTodo(null);
    }

    getAllTodos();
    setIsModalOpen(false);
  };

  const handleDelete = async (event: React.MouseEvent<HTMLImageElement>) => {
    const id = (event.target as HTMLElement)
      .closest("[data-id]")
      ?.getAttribute("data-id");

    if (!id) return;
    await services.deleteTodo(Number(id));
    getAllTodos();
  };

  const editTodo = async (id: number) => {
    let todo = todos.find((todo) => todo.id === id) || null;
    setSelectedTodo(todo);
    setIsModalOpen(true);
  };

  const toggleTodo = async (id: number) => {
    let todo = todos.find((todo) => todo.id === id);
    if (!todo) return;

    const data = new FormData();
    data.append("completed", `${!todo.completed}`);
    await services.updateTodo(id, data);
    getAllTodos();
  };

  const getAllTodos = async () => {
    let response = await services.getAllTodos();
    if (!response) return;

    response = sortByDate(addDueDates(response));
    setTodos(response);
  };

  return (
    <>
      <Sidebar all_todos={todos} done_todos={[]} />
      <div id="items">
        <Header title={selected.title} count={selected.count} />
        <main>
          <label htmlFor="new_item" onClick={toggleModal}>
            <img src={newItemImage} alt="Add Todo Item" />
            <h2>Add new to do</h2>
          </label>
          <table style={{ borderSpacing: "0", borderCollapse: "separate" }}>
            <tbody>
              {todos.map((todo) => (
                <Todo
                  key={todo.id}
                  id={todo.id}
                  title={todo.title}
                  completed={todo.completed || false}
                  due_date={todo.due_date || ""}
                  handleDelete={handleDelete}
                  handleToggle={toggleTodo}
                  handleEdit={editTodo}
                />
              ))}
            </tbody>
          </table>
          {isModalOpen && (
            <Modal
              toggleModal={toggleModal}
              handleSubmit={handleSubmit}
              todo={selectedTodo}
            />
          )}
        </main>
      </div>
    </>
  );
}

export default App;
