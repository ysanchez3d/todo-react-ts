import { type Todo } from "../types/types";

export const sortByDate = (todos: Todo[]) => {
  todos = todos.toSorted((a, b) => {
    // order by year
    if (a.year === "" || a.month === "") return -1;
    if (b.year === "" || b.month === "") return 1;

    if (Number(a.year) < Number(b.year)) {
      return -1;
    } else if (Number(a.year) > Number(b.year)) {
      return 1;
    }

    if (Number(a.month) < Number(b.month)) {
      return -1;
    } else if (Number(a.month) > Number(b.month)) {
      return 1;
    }

    return 0;
  });

  return [...todos].sort((a, b) => Number(a.completed) - Number(b.completed));
};

export const addDueDates = (todos: Todo[]) => {
  return todos.map((todo) => {
    if ("month" in todo && todo.month === "00") todo.month = "";
    if ("year" in todo && todo.year === "00") todo.year = "";

    if (todo.month === "" || todo.year === "") {
      todo.due_date = "No Due Date";
    } else {
      let yr = todo.year ? todo.year[2] + todo.year[3] : "";
      todo.due_date = `${todo.month}/${yr}`;
    }
    return todo;
  });
};
