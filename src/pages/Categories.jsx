import { useEffect, useState } from 'react';
import { createCategory, deleteCategory, getCategories, updateCategory } from '../api';
import { getToken } from '../auth';

function Categories() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ categoryTitle: '', categoryDescription: '' });
  const [editingCategory, setEditingCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const token = getToken();

  useEffect(() => {
    if (!token) return;
    loadCategories();
  }, [token]);

  const loadCategories = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getCategories(token);
      setCategories(data || []);
    } catch (err) {
      setError(err.message || 'Unable to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      if (editingCategory) {
        await updateCategory(editingCategory.categoryId, formData, token);
        setSuccess('Category updated successfully');
      } else {
        await createCategory(formData, token);
        setSuccess('Category created successfully');
      }
      setFormData({ categoryTitle: '', categoryDescription: '' });
      setEditingCategory(null);
      await loadCategories();
    } catch (err) {
      setError(err.message || 'Unable to save category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      categoryTitle: category.categoryTitle || '',
      categoryDescription: category.categoryDescription || '',
    });
    setSuccess('');
    setError('');
  };

  const handleDelete = async (categoryId) => {
    if (!window.confirm('Delete this category?')) {
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      await deleteCategory(categoryId, token);
      setSuccess('Category deleted successfully');
      await loadCategories();
    } catch (err) {
      setError(err.message || 'Unable to delete category');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setEditingCategory(null);
    setFormData({ categoryTitle: '', categoryDescription: '' });
    setError('');
    setSuccess('');
  };

  return (
    <div className="page categories-page">
      <div className="form-card">
        <h2>{editingCategory ? 'Edit Category' : 'Create Category'}</h2>
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name="categoryTitle"
              value={formData.categoryTitle}
              onChange={handleChange}
              required
              minLength={4}
            />
          </label>
          <label>
            Description
            <textarea
              name="categoryDescription"
              value={formData.categoryDescription}
              onChange={handleChange}
              rows={4}
              required
            />
          </label>
          <div className="form-actions">
            <button type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : editingCategory ? 'Update Category' : 'Create Category'}
            </button>
            {editingCategory && (
              <button type="button" className="button secondary" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      <div className="form-card">
        <h2>All Categories</h2>
        {loading ? (
          <div className="loading">Loading categories...</div>
        ) : categories.length === 0 ? (
          <div className="empty-state">No categories found.</div>
        ) : (
          <ul className="category-list">
            {categories.map((category) => (
              <li key={category.categoryId} className="category-item">
                <div>
                  <strong>{category.categoryTitle}</strong>
                  <p>{category.categoryDescription}</p>
                </div>
                <div className="category-actions">
                  <button type="button" className="button small" onClick={() => handleEdit(category)}>
                    Edit
                  </button>
                  <button type="button" className="button small button-danger" onClick={() => handleDelete(category.categoryId)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Categories;
