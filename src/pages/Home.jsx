import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import { getCategories, getPosts, getPostsByCategory, searchPosts } from '../api';
import { getToken } from '../auth';

function Home() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const token = getToken();

  useEffect(() => {
    if (!token) return;
    loadAll();
  }, [token]);

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const postsResponse = await getPosts(0, 12, 'postId', token);
      const categoriesData = await getCategories(token);
      setPosts(postsResponse.content || []);
      setCategories(categoriesData || []);
      setSelectedCategory(null);
    } catch (err) {
      setError(err.message || 'Unable to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!search.trim()) {
      return loadAll();
    }
    setLoading(true);
    setError('');
    try {
      const result = await searchPosts(search.trim(), token);
      setPosts(result || []);
      setSelectedCategory(null);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCategory = async (category) => {
    setSelectedCategory(category.categoryId);
    setSearch('');
    setLoading(true);
    setError('');
    try {
      const result = await getPostsByCategory(category.categoryId, token);
      setPosts(result || []);
    } catch (err) {
      setError(err.message || 'Unable to load category posts');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page home-page">
      <section className="hero">
        <div>
          <h1>Blog Feed</h1>
          <p>Browse posts, search by title, and explore categories.</p>
        </div>
        <form className="search-bar" onSubmit={handleSearch}>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search posts by title"
            aria-label="Search posts"
          />
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="categories-panel">
        <h2>Categories</h2>
        <div className="category-list">
          <button
            className={selectedCategory === null ? 'active' : ''}
            type="button"
            onClick={loadAll}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.categoryId}
              className={selectedCategory === category.categoryId ? 'active' : ''}
              type="button"
              onClick={() => handleCategory(category)}
            >
              {category.categoryTitle}
            </button>
          ))}
        </div>
      </section>

      {error && <div className="alert error">{error}</div>}
      {loading ? (
        <div className="loading">Loading posts...</div>
      ) : (
        <section className="post-grid">
          {posts.length > 0 ? (
            posts.map((post) => <PostCard key={post.postId} post={post} />)
          ) : (
            <div className="empty-state">No posts found.</div>
          )}
        </section>
      )}
    </div>
  );
}

export default Home;
