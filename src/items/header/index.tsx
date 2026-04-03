import { useCallback, useState } from "react";
import type { Item } from "../table/types";

type HeaderProps = {
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
  items: Item[];
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
};

function Header({ filter, setFilter, items, setItems }: HeaderProps) {
  const [displayAddItem, setDisplayAddItem] = useState<boolean>(false);
  const [newItemName, setNewItemName] = useState<string>("");
  const [existingItemError, setExistingItemError] = useState<boolean>(false);

  const addItem = useCallback(() => {
    const foundItem = items.find(
      (item) => item.name.toLowerCase() === newItemName.trim().toLowerCase(),
    );
    console.log(foundItem, newItemName);
    if (foundItem) {
      setExistingItemError(true);
    } else {
      setItems((prevItems) => [
        ...prevItems,
        { id: Date.now(), name: newItemName },
      ]);
      setDisplayAddItem(false);
      setNewItemName("");
      setExistingItemError(false);
    }
  }, [newItemName, items]);

  return (
    <>
      <div className="flex justify-center items-center gap-4 mb-4">
        <input
          type="text"
          value={filter}
          className="bg-gray-800 text-white p-2 rounded-md"
          placeholder="Search"
          onChange={(e) => setFilter(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white p-2 rounded-md hover:cursor-pointer"
          onClick={() => setDisplayAddItem(true)}
        >
          Add new item
        </button>
      </div>
      {displayAddItem && (
        <div className="flex justify-center items-center gap-4 mb-4">
          <input
            type="text"
            value={newItemName}
            className="bg-gray-800 text-white p-2 rounded-md"
            placeholder="New item name"
            onChange={(e) => setNewItemName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addItem();
              }
            }}
          />
          <button
            className={`bg-blue-500 text-white p-2 rounded-md hover:cursor-pointer ${existingItemError ? "bg-red-500" : ""}`}
            onClick={addItem}
          >
            Add
          </button>
          {existingItemError && (
            <p className="text-red-500">Item already exists</p>
          )}
        </div>
      )}
    </>
  );
}

export default Header;
