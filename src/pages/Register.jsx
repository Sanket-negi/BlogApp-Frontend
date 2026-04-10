import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    about: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await register(formData);
      setSuccess('Registration successful. Please login.');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page auth-page">
      <div className="form-card">
        <h2>Register</h2>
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
              value={formData.email}
              onChange={handleChange}
              type="email"
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              type="password"
              required
              minLength={3}
            />
          </label>
          <label>
            About
            <textarea
              name="about"
              value={formData.about}
              onChange={handleChange}
              required
              rows={4}
            />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p>
          Already registered? <Link to="/login">Login now</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
