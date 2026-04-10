import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPostById, updatePost, uploadPostImage } from '../api';
import { getToken } from '../auth';

function EditPost() {
  const { postId } = useParams();
  const [postData, setPostData] = useState({
    postTitle: '',
    postContent: '',
    image: null,
  });
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [categoryTitle, setCategoryTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const token = getToken();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;
    loadPost();
  }, [token, postId]);

  const loadPost = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getPostById(postId, token);
      setPostData({
        postTitle: data.postTitle || '',
        postContent: data.postContent || '',
        image: null,
      });
      setExistingImageUrl(data.imageUrl || '');
      setCategoryTitle(data.category?.categoryTitle || '');
    } catch (err) {
      setError(err.message || 'Unable to load post');
    } finally {
      setLoading(false);
    }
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
    setSubmitting(true);
    setError('');

    try {
      await updatePost(
        postId,
        {
          postTitle: postData.postTitle,
          postContent: postData.postContent,
          imageUrl: existingImageUrl,
        },
        token
      );

      if (postData.image) {
        await uploadPostImage(postId, postData.image, token);
      }

      navigate(`/posts/${postId}`);
    } catch (err) {
      setError(err.message || 'Unable to update the post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page create-post-page">
      <div className="form-card">
        <h2>Edit Post</h2>
        {loading ? (
          <div className="loading">Loading post...</div>
        ) : (
          <>
            {error && <div className="alert error">{error}</div>}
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
                <input value={categoryTitle} disabled />
              </label>
              <label>
                Current Image
                <div>
                  {existingImageUrl ? (
                    <img className="post-detail-image" src={existingImageUrl} alt="Current" />
                  ) : (
                    <span>No image set</span>
                  )}
                </div>
              </label>
              <label>
                Change Image
                <input name="image" type="file" accept="image/*" onChange={handleChange} />
              </label>
              <button type="submit" disabled={submitting}>
                {submitting ? 'Updating...' : 'Update Post'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default EditPost;
