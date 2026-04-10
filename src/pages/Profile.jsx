import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteUser, getUsers, updateUser } from '../api';
import { clearToken, getToken, getUsernameFromToken } from '../auth';

function Profile() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    about: '',
    password: '',
  });
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const token = getToken();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;
    loadProfile();
  }, [token]);

  const loadProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const username = getUsernameFromToken();
      const users = await getUsers(token);
      const currentUser = users.find((user) => user.username === username);
      if (!currentUser) {
        throw new Error('Unable to load current user');
      }
      setUserId(currentUser.id);
      setFormData({
        username: currentUser.username || '',
        email: currentUser.email || '',
        about: currentUser.about || '',
        password: '',
      });
    } catch (err) {
      setError(err.message || 'Unable to load profile');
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
      await updateUser(
        userId,
        {
          username: formData.username,
          email: formData.email,
          about: formData.about,
          password: formData.password,
        },
        token
      );
      setSuccess('Profile updated successfully');
      setFormData({ ...formData, password: '' });
    } catch (err) {
      setError(err.message || 'Unable to update profile');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await deleteUser(userId, token);
      clearToken();
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Unable to delete account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page profile-page">
      <div className="form-card">
        <h2>My Profile</h2>
        {loading ? (
          <div className="loading">Loading profile...</div>
        ) : (
          <>
            {error && <div className="alert error">{error}</div>}
            {success && <div className="alert success">{success}</div>}
            <form onSubmit={handleSubmit}>
              <label>
                Username
                <input
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  minLength={4}
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                About
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  rows={4}
                  required
                />
              </label>
              <label>
                New Password (leave blank to keep current)
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={3}
                  maxLength={10}
                />
              </label>
              <button type="submit" disabled={submitting}>
                {submitting ? 'Updating...' : 'Update Profile'}
              </button>
            </form>
            <button type="button" className="button button-danger" onClick={handleDelete} disabled={submitting}>
              Delete Account
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;
