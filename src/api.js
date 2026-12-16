import axios from 'axios';

const URL = import.meta.env.DEV ? 'http://localhost:3001/blogs' : '/blogs';
export const getBlogs = () => axios.get(URL);
export const addBlog = (blog) => axios.post(URL, blog);
export const updateBlog = (id, blog) => axios.put(`${URL}/${id}`, blog);
export const deleteBlog = (id) => axios.delete(`${URL}/${id}`);