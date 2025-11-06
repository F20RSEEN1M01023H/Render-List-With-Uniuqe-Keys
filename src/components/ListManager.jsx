import React, { useState } from "react";

export default function ListManager() {
  const [items, setItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Orange" },
  ]);

  const [newItem, setNewItem] = useState("");

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const newObject = { id: Date.now(), name: newItem.trim() };
    setItems([newObject, ...items]);
    setNewItem("");
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      <form onSubmit={addItem} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Enter item..."
          className="flex-1 px-4 py-2 rounded-md border border-gray-600 bg-gray-900 text-white focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition"
        >
          Add
        </button>
      </form>

      <ul className="divide-y divide-gray-700">
        {items.length === 0 ? (
          <p className="text-gray-400 text-center py-4">No items yet!</p>
        ) : (
          items.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center py-2 px-2 hover:bg-gray-700 rounded-md transition"
            >
              <span className="text-lg">{item.name}</span>
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-400 hover:text-red-500 font-semibold"
              >
                Remove
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
