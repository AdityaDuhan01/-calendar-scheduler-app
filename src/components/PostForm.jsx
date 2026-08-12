import { useState, useEffect } from "react";

const PLATFORMS = ["Twitter", "LinkedIn", "Instagram"];

export default function PostForm({ mode, initial, onSave, onDelete, onClose }) {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState(PLATFORMS[0]);
  const [date, setDate] = useState("");

  useEffect(() => {
    setTitle(initial?.title || "");
    setPlatform(initial?.platform || PLATFORMS[0]);
    setDate(initial?.date || "");
  }, [initial]);

  if (!mode) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !date) return;
    onSave({ id: initial?.id, title, platform, date });
  }

  return (
    <div className="post-form-panel">
      <h3>{mode === "edit" ? "Edit post" : "Schedule a post"}</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <div className="post-form-actions">
          <button type="submit">{mode === "edit" ? "Save" : "Add"}</button>
          {mode === "edit" && (
            <button type="button" className="danger" onClick={() => onDelete(initial.id)}>
              Delete
            </button>
          )}
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
