import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function PostForm({ updateId }) {
  const navigate = useNavigate();
  const [fields, setFields] = useState({
    title: "",
    description: "",
    rating: 0,
    categoryId: 0,
    image: null,
  });
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    async function fetchCategories() {
      const response = await fetch("http://localhost:3000/categories");
      const data = await response.json();
      setCategories(data);
      if (updateId) {
        const response = await fetch(
          `http://localhost:3000/videogames/${updateId}`,
        );
        const data = await response.json();
        setFields({
          title: data.title,
          description: data.description,
          rating: data.rating,
          categoryId: data.category.id,
        });
      } else {
        setFields((actual) => ({ ...actual, categoryId: data[0].id }));
      }
    }
    fetchCategories();
  }, [updateId]);

  // Impedisce di ricaricare la pagina quando viene inviata la form
  async function handleSubmit(e) {
    e.preventDefault();
    // Permette di rendere dinamici l'url per la fetch e il method da scegliere (tra PATCH e POST)
    const callUrl = updateId
      ? `http://localhost:3000/videogames/${updateId}`
      : "http://localhost:3000/videogames";
    const method = updateId ? "PATCH" : "POST";
    const formData = new FormData();
    // Iterazione su fields
    for (const key in fields) {
      if (fields[key] !== null) {
        formData.append(key, fields[key]);
      }
    }
    // Fetch
    const response = await fetch(callUrl, {
      method,
      body: JSON.stringify(fields),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(
        data.error || data.message || `Errore ${response.status}`,
      );
    }
    navigate(`/vault/${data.id}`);
  }
  return (
    <form onSubmit={handleSubmit}>
      {/* TITLE */}
      <div className="mb-3">
        <label htmlFor="title" className="form-label text-white">
          Game title
        </label>
        <input
          id="title"
          type="text"
          className="form-control"
          value={fields.title}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, title: e.target.value }))
          }
        />
      </div>
      {/* DESCRIPTION */}
      <div className="mb-3">
        <label htmlFor="content" className="form-label text-white">
          Put the description here
        </label>
        <textarea
          id="content"
          className="form-control"
          rows={6}
          value={fields.description}
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              description: e.target.value,
            }))
          }
        ></textarea>
      </div>
      {/* RATING */}

      {/* CATEGORYID */}
      <div className="mb-4">
        <label htmlFor="category" className="form-label text-white">
          Post category
        </label>
        <select
          id="category"
          className="form-select"
          value={fields.categoryId}
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              categoryId: Number(e.target.value),
            }))
          }
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>
      {/* IMAGE */}
      <div className="mb-4">
        <label htmlFor="image" className="form-label">
          Post image
        </label>
        <input
          type="file"
          id="image"
          className="form-control"
          accept="image/*"
          onChange={(e) =>
            setFields((actual) => ({ ...actual, image: e.target.files[0] }))
          }
        />
      </div>
      {/* SUBMIT BUTTON */}
      <button type="submit" className="btn btn-primary">
        Add Game
      </button>
    </form>
  );
}
