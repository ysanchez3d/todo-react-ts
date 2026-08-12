export interface Todo {
  id: number;
  title: string;
  completed?: boolean;
  description?: string;
  day?: string;
  month?: string;
  year?: string;
  due_date?: string;
}

export interface TodoProps {
  id: number;
  title: string;
  due_date: string;
  completed: boolean;
  handleDelete: (event: React.MouseEvent<HTMLImageElement>) => void;
  handleToggle: (id: number) => void;
  handleEdit: (id: number) => void;
}

export interface HeaderProps {
  title: string;
  count: number;
}

export interface ModalProps {
  toggleModal: () => void;
  handleSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
  todo: Todo | null;
}

export interface SidebarProps {
  all_todos: Todo[];
  done_todos: Todo[];
}
