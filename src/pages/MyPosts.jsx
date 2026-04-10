import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPostsByUser, getUsers, deletePost } from '../api';
import { getToken, getUsernameFromToken } from '../auth';

function MyPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const token = getToken();

  useEffect(() => {
    if (!token) return;
    loadMyPosts();
  }, [token]);

  const loadMyPosts = async () => {
    setLoading(true);
    setError('');

    try {
      const username = getUsernameFromToken();
      const users = await getUsers(token);
      const currentUser = users.find((user) => user.username === username);

      if (!currentUser) {
        throw new Error('Unable to determine current user');
      }

      const data = await getPostsByUser(currentUser.id, token);
      setPosts(data || []);
    } catch (err) {
      setError(err.message || 'Unable to load your posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await deletePost(postId, token);
      await loadMyPosts();
    } catch (err) {
      setError(err.message || 'Unable to delete post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page my-posts-page">
      <div className="form-card">
        <h2>My Posts</h2>
        {loading && <div className="loading">Loading your posts...</div>}
        {error && <div className="alert error">{error}</div>}
        {!loading && !error && posts.length === 0 && (
          <div className="empty-state">You have not created any posts yet.</div>
        )}
        {!loading && posts.length > 0 && (
          <div className="posts-list">
            {posts.map((post) => (
              <article key={post.postId} className="post-card">
                {post.imageUrl && (
                  <img className="post-card-image" src={post.imageUrl} alt={post.postTitle} />
                )}
                <div className="post-card-body">
                  <h3>{post.postTitle}</h3>
                  <p className="post-excerpt">
                    {post.postContent?.slice(0, 160)}{post.postContent?.length > 160 ? '...' : ''}
                  </p>
                  <div className="post-card-meta">
                    <span>{post.category?.categoryTitle || 'No category'}</span>
                  </div>
                  <div className="post-card-actions">
                    <Link className="button small" to={`/posts/${post.postId}`}>
                      View
                    </Link>
                    <Link className="button small" to={`/posts/${post.postId}/edit`}>
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="button small button-danger"
                      onClick={() => handleDelete(post.postId)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPosts;
