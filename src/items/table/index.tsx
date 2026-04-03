import { useCallback, useMemo, useState } from "react";
import Header from "../header";
import Row from "../row";
import type { Item } from "./types";

function Table() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState<string>("");
  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(filter.toLowerCase()),
    );
  }, [items, filter]);
  const onDelete = useCallback(
    (id: number) => {
      setItems(items.filter((item) => item.id !== id));
    },
    [items],
  );
  return (
    <div>
      <Header
        filter={filter}
        setFilter={setFilter}
        items={items}
        setItems={setItems}
      />
      <table className="w-full pt-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.length > 0 &&
            filteredItems.map((item) => (
              <Row key={item.id} item={item} onDelete={onDelete} />
            ))}
          {filteredItems.length === 0 && (
            <tr className="text-center mt-4">
              <td colSpan={3}>No items found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
