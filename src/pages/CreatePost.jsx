import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost, getCategories, getUsers, uploadPostImage } from '../api';
import { getToken, getUsernameFromToken } from '../auth';

function CreatePost() {
  const [postData, setPostData] = useState({
    postTitle: '',
    postContent: '',
    categoryId: '',
    image: null,
  });
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = getToken();

  useEffect(() => {
    if (!token) return;
    fetchCategories();
  }, [token]);

  const fetchCategories = async () => {
    try {
      const data = await getCategories(token);
      setCategories(data || []);
    } catch (err) {
      setError(err.message || 'Unable to load categories');
    }
  };

  const getCurrentUserId = async () => {
    const username = getUsernameFromToken();
    const users = await getUsers(token);
    const currentUser = users.find((user) => user.username === username);
    return currentUser?.id;
  };

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    if (name === 'image') {
      setPostData({ ...postData, image: files[0] });
      return;
    }
    setPostData({ ...postData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const userId = await getCurrentUserId();
      if (!userId) {
        throw new Error('Unable to determine current user');
      }

      const created = await createPost(
        {
          postTitle: postData.postTitle,
          postContent: postData.postContent,
        },
        userId,
        postData.categoryId,
        token
      );

      if (postData.image) {
        await uploadPostImage(created.postId, postData.image, token);
      }

      setSuccess('Post created successfully');
      navigate(`/posts/${created.postId}`);
    } catch (err) {
      setError(err.message || 'Unable to create the post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page create-post-page">
      <div className="form-card">
        <h2>Create New Post</h2>
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name="postTitle"
              value={postData.postTitle}
              onChange={handleChange}
              required
              minLength={4}
            />
          </label>
          <label>
            Content
            <textarea
              name="postContent"
              value={postData.postContent}
              onChange={handleChange}
              rows={8}
              required
              minLength={10}
            />
          </label>
          <label>
            Category
            <select
              name="categoryId"
              value={postData.categoryId}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category.categoryId} value={category.categoryId}>
                  {category.categoryTitle}
                </option>
              ))}
            </select>
          </label>
          <label>
            Image (optional)
            <input name="image" type="file" accept="image/*" onChange={handleChange} />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Post'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
