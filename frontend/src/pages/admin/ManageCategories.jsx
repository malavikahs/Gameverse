
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Tags,
  RefreshCw
} from "lucide-react";
import "./ManageCategories.css";

const API_URL = "http://localhost:8080/api/admin/categories";

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const fetchCategories = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        headers
      });

      if (!response.ok) {
        throw new Error("Failed to load categories.");
      }

      const data = await response.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setCategoryName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      setError("Please enter a category name.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const categoryData = {
      name: categoryName.trim(),
      description: description.trim()
    };

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(categoryData)
      });

      if (!response.ok) {
        throw new Error(
          editingId
            ? "Unable to update category."
            : "Unable to add category."
        );
      }

      setSuccess(
        editingId
          ? "Category updated successfully!"
          : "Category added successfully!"
      );

      resetForm();
      await fetchCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setCategoryName(category.name || "");
    setDescription(category.description || "");
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers
      });

      if (!response.ok) {
        throw new Error("Unable to delete category.");
      }

      setSuccess("Category deleted successfully!");
      await fetchCategories();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredCategories = categories.filter((category) =>
    category.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="manage-categories-page">

      <div className="categories-header">
        <div>
          <h1>Manage Categories</h1>
          <p>Create and manage GameVerse game categories.</p>
        </div>

        <button
          className="category-refresh-btn"
          onClick={fetchCategories}
          type="button"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && <div className="category-error">{error}</div>}
      {success && <div className="category-success">{success}</div>}

      <div className="category-form-card">
        <h2>
          <Plus size={20} />
          {editingId ? "Edit Category" : "Add New Category"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="category-form-grid">

            <div className="category-field">
              <label>Category Name</label>
              <input
                type="text"
                placeholder="Example: Action"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
              />
            </div>

            <div className="category-field">
              <label>Description</label>
              <input
                type="text"
                placeholder="Enter category description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

          </div>

          <div className="category-form-actions">
            {editingId && (
              <button
                type="button"
                className="category-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              className="category-submit-btn"
              disabled={saving}
            >
              <Plus size={18} />
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Category"
                  : "Add Category"}
            </button>
          </div>
        </form>
      </div>

      <div className="categories-list-card">

        <div className="categories-list-header">
          <div>
            <h2>All Categories</h2>
            <span>{categories.length} categories</span>
          </div>

          <div className="category-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="category-loading">
            Loading categories...
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="category-empty">
            <Tags size={40} />
            <h3>No categories found</h3>
            <p>Add a category or try another search.</p>
          </div>
        ) : (
          <div className="category-table-wrapper">
            <table className="category-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCategories.map((category) => (
                  <tr key={category.id}>
                    <td>#{category.id}</td>
                    <td>
                      <div className="category-name-cell">
                        <Tags size={18} />
                        {category.name}
                      </div>
                    </td>
                    <td>
                      {category.description || "No description"}
                    </td>
                    <td>
                      <div className="category-actions">
                        <button
                          type="button"
                          className="category-edit-btn"
                          onClick={() => handleEdit(category)}
                          title="Edit category"
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          type="button"
                          className="category-delete-btn"
                          onClick={() => handleDelete(category.id)}
                          title="Delete category"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
