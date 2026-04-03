import type { Item } from "../table/types";

function Row({
  item,
  onDelete,
}: {
  item: Item;
  onDelete: (id: number) => void;
}) {
  return (
    <tr>
      <td>{item.id}</td>
      <td>{item.name}</td>
      <td>
        <button
          className="bg-red-500 text-white p-2 rounded-md hover:cursor-pointer"
          onClick={() => onDelete(item.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default Row;
