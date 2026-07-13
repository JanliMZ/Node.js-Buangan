import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // CREATE
  const handleAdd = () => {
    if (newItem.trim() === "") return;
    setItems([...items, newItem]);
    setNewItem("");
  };

  // UPDATE
  const handleUpdate = (index) => {
    const updated = [...items];
    updated[index] = editValue;
    setItems(updated);
    setEditIndex(null);
  };

  // DELETE
  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>CRUD dengan React Hooks </h2>

      {/* Input Tambah Item */}
      <input
        type="text"
        placeholder="Tambahkan item baru"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button onClick={handleAdd}>Tambah</button>
 {/* Daftar Item */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <button onClick={() => handleUpdate(index)}>Simpan</button>
                <button onClick={() => setEditIndex(null)}>Batal</button>
              </>
            ) : (
              <>
                {item}
                <button
                  onClick={() => {
                    setEditIndex(index);
                    setEditValue(item);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(index)}>Hapus</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;


