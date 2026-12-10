import { useState } from "react";
import api from "../services/api";

function AddTask({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const save = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", {
        title,
        description,
      });

      setTitle("");
      setDescription("");

      if (onTaskAdded) {
        onTaskAdded();
      }

      alert("Data berhasil ditambahkan!");
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      alert("Gagal menambahkan data!");
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header">
        <h5 className="mb-0">Tambah Task</h5>
      </div>

      <div className="card-body">
        <form onSubmit={save}>
          <div className="mb-3">
            <label className="form-label">Title</label>

            <input
              type="text"
              className="form-control"
              placeholder="Masukkan judul task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>

            <textarea
              className="form-control"
              rows="3"
              placeholder="Masukkan deskripsi task"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTask;
