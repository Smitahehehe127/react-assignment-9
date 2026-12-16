import { useEffect, useState } from 'react';
import { getBlogs, addBlog, updateBlog, deleteBlog } from './api';
import BlogForm from './BlogForm';
import BlogCard from './BlogCard';

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // null = form closed

  async function loadBlogs() {
    try {
      const res = await getBlogs();
      setBlogs(res.data);
      setError('');
    } catch {
      setError('Failed to load blogs. Is JSON Server running?');
    }
    setLoading(false);
  }

  useEffect(() => {
    loadBlogs();
  }, []);

  async function handleSave(data) {
    try {
      if (editing.id) await updateBlog(editing.id, data);
      else await addBlog(data);
      setEditing(null);
      loadBlogs();
    } catch {
      setError('Could not save the blog');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this blog?')) return;
    try {
      await deleteBlog(id);
      loadBlogs();
    } catch {
      setError('Could not delete the blog');
    }
  }

  const results = blogs.filter((b) =>
    (b.title + ' ' + b.content).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>My Blog</h1>
      {error && <p className="error">{error}</p>}

      {editing ? (
        <BlogForm blog={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
      ) : (
        <>
          <button onClick={() => setEditing({})}>Add Blog</button>
          <input placeholder="Search by keyword" value={search} onChange={(e) => setSearch(e.target.value)} />
          {loading && <p>Loading...</p>}
          {!loading && !error && results.length === 0 && <p>No blogs available.</p>}
          {results.map((blog) => (
            <BlogCard key={blog.id} blog={blog} onEdit={setEditing} onDelete={handleDelete} />
          ))}
        </>
      )}
    </div>
  );
}

export default App;