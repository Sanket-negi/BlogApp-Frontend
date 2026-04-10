import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { createComment, deleteComment, getPostById } from '../api';
import { getToken, getUsernameFromToken } from '../auth';
import { formatDate, getImageUrl } from '../utils';

function PostDetail() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const token = getToken();

  useEffect(() => {
    if (!token) return;
    loadPost();
  }, [token, postId]);

  const loadPost = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getPostById(postId, token);
      setPost(data);
    } catch (err) {
      setError(err.message || 'Unable to load post');
    } finally {
      setLoading(false);
    }
  };

  const handleCommentSubmit = async (event) => {
    event.preventDefault();
    if (!commentText.trim()) {
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await createComment(postId, { content: commentText.trim() }, token);
      setCommentText('');
      await loadPost();
    } catch (err) {
      setError(err.message || 'Unable to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) {
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await deleteComment(commentId, token);
      await loadPost();
    } catch (err) {
      setError(err.message || 'Unable to delete comment');
    } finally {
      setSubmitting(false);
    }
  };

  const imageUrl = getImageUrl(post?.imageUrl);
  const currentUsername = getUsernameFromToken();
  const isAuthor = post?.user?.username === currentUsername;

  return (
    <div className="page post-detail-page">
      {loading ? (
        <div className="loading">Loading post...</div>
      ) : error ? (
        <div className="alert error">{error}</div>
      ) : post ? (
        <article className="post-detail-card">
          {imageUrl && <img className="post-detail-image" src={imageUrl} alt={post.postTitle} />}
          <div className="post-detail-body">
            <h1>{post.postTitle}</h1>
            <div className="post-card-meta">
              <span>{post.category?.categoryTitle}</span>
              <span>{post.user?.username}</span>
              <span>{formatDate(post.addeddate)}</span>
            </div>
            {isAuthor && (
              <Link className="button small" to={`/posts/${postId}/edit`}>
                Edit Post
              </Link>
            )}
            <p className="post-detail-content">{post.postContent}</p>
            <section className="comments-section">
              <h2>Comments</h2>
              {post.comments?.length ? (
                <ul className="comment-list">
                  {post.comments.map((comment) => (
                    <li key={comment.id} className="comment-item">
                      <span>{comment.content}</span>
                      <button
                        type="button"
                        className="button small button-danger"
                        onClick={() => handleDeleteComment(comment.id)}
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No comments yet.</p>
              )}
            </section>
            <form className="comment-form" onSubmit={handleCommentSubmit}>
              <h3>Add a comment</h3>
              <textarea
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                rows={4}
                placeholder="Write your comment here"
                required
              />
              <button type="submit" disabled={submitting}>
                {submitting ? 'Posting...' : 'Post Comment'}
              </button>
            </form>
          </div>
        </article>
      ) : (
        <div className="empty-state">Post not found.</div>
      )}
    </div>
  );
}

export default PostDetail;
