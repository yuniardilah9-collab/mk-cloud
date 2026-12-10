
import { useState } from "react";
import api from "../services/api";

function ServerForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const save = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError("Title dan Description harus diisi.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await api.post("/tasks", {
        title: title.trim(),
        description: description.trim()
      });

      setTitle("");
      setDescription("");

      // Muat ulang data setelah berhasil disimpan
      window.location.reload();

    } catch (err) {
      console.error("Gagal menyimpan data:", err);
      setError("Data gagal disimpan. Periksa koneksi backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={save}>
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Title</label>

        <input
          type="text"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Masukkan Title"
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>

        <textarea
          className="form-control"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Masukkan Description"
          required
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={loading}
      >
        {loading ? "Saving..." : "Save"}
      </button>
    </form>
  );
}

export default ServerForm;

