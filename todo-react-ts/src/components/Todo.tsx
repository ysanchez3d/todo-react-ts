import trashIcon from "../assets/images/trash.png";
import { type TodoProps } from "../types/types";
const Todo = ({
  id,
  title,
  due_date,
  completed,
  handleDelete,
  handleToggle,
  handleEdit
}: TodoProps) => {
  const handleClick = async (event: React.MouseEvent<HTMLTableCellElement>) => {
    event.preventDefault();
    const id = (event.target as HTMLElement)
      .closest("[data-id]")
      ?.getAttribute("data-id");
    const isEditing =
      event.target instanceof HTMLElement &&
      event.target.closest("label") instanceof HTMLLabelElement;

    console.log("id: ", id);
    console.log("isEditing: ", isEditing);

    if (isEditing) {
      handleEdit(Number(id));
      return;
    }

    handleToggle(Number(id));
  };

  return (
    <>
      <tr data-id={id}>
        <td className="list_item" onClick={handleClick}>
          <input
            type="checkbox"
            name={`item_${id}`}
            id={`item_${id}`}
            checked={completed}
            readOnly
          />
          <span className="check"></span>
          <label htmlFor={`item_${id}`}>
            {title} - {due_date}
          </label>
        </td>
        <td className="delete">
          <img src={trashIcon} alt="Delete" onClick={handleDelete} />
        </td>
      </tr>
    </>
  );
};

export default Todo;
