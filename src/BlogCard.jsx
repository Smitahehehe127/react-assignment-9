import { useState } from 'react';

function BlogCard({ blog, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <h2>{blog.title}</h2>
      <p>{open ? blog.content : blog.content.slice(0, 100)}</p>
      {open && blog.image && <img src={blog.image} alt={blog.title} />}
      {open && blog.video && <video src={blog.video} controls />}
      <button onClick={() => setOpen(!open)}>{open ? 'Close' : 'View'}</button>
      <button onClick={() => onEdit(blog)}>Edit</button>
      <button onClick={() => onDelete(blog.id)}>Delete</button>
    </div>
  );
}

export default BlogCard;