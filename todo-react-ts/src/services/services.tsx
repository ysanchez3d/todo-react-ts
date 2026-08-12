import axios from "axios";
import { type Todo } from "../types/types";

const api = "/api/todos";

const getAllTodos = async () => {
  try {
    const response = await axios.get<Todo[]>(api);
    return response.data;
  } catch (error) {
    console.log("Error fetching all todos: ", error);
    return null;
  }
};

const createTodo = async (formData: FormData) => {
  try {
    const data = Object.fromEntries(formData);
    const response = await axios.post<Todo>(api, data);
    return response.data;
  } catch (error) {
    console.log("Error saving new todo: ", error);
    return null;
  }
};

const updateTodo = async (id: number, formData: FormData) => {
  try {
    const data = Object.fromEntries(formData);

    if ("month" in data && data.month === "") data.month = "00";
    if ("year" in data && data.year === "") data.year = "0000";

    let response = await axios.put<Todo>(`${api}/${id}`, data);
    console.log(response);
  } catch (error) {
    console.log("Error updating todo: ", error);
    return null;
  }
};

const deleteTodo = async (id: number) => {
  try {
    return await axios.delete(`${api}/${id}`);
  } catch (error) {
    console.log("Error deleting todo: ", error);
    return null;
  }
};

export default {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo
};
