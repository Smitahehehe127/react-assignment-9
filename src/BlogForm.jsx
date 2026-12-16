import { useState } from 'react';

function BlogForm({ blog, onSave, onCancel }) {
  const [title, setTitle] = useState(blog?.title || '');
  const [content, setContent] = useState(blog?.content || '');
  const [image, setImage] = useState(blog?.image || '');
  const [video, setVideo] = useState(blog?.video || '');

  const words = content.trim().split(/\s+/).filter(Boolean).length;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return alert('Title and content are required');
    if (words > 1000) return alert('Maximum 1000 words allowed');
    onSave({ title, content, image, video });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Content" rows="8" value={content} onChange={(e) => setContent(e.target.value)} />
      <p>{words} / 1000 words</p>
      <input placeholder="Image link (optional)" value={image} onChange={(e) => setImage(e.target.value)} />
      <input placeholder="Video link ending in .mp4 (optional)" value={video} onChange={(e) => setVideo(e.target.value)} />
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default BlogForm;