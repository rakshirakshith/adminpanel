// client/src/pages/Admin/ManageCourses.jsx
import React, { useEffect, useState } from 'react';
import { getCourses, createCourse, updateCourse, deleteCourse } from '../../services/adminApi';

export default function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const data = await getCourses();
      setCourses(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!title) return;
    const newCourse = { title, category };
    try {
      await createCourse(newCourse);
      setTitle('');
      setCategory('');
      load();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this course?')) return;
    try {
      await deleteCourse(id);
      load();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Manage Courses</h1>

      <form onSubmit={handleAdd} className="mb-4 flex gap-2">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Course title" className="p-2 border rounded" />
        <input value={category} onChange={e => setCategory(e.target.value)} placeholder="Category" className="p-2 border rounded" />
        <button className="p-2 bg-blue-600 text-white rounded">Add</button>
      </form>

      {loading ? (
        <div>Loading courses...</div>
      ) : (
        <div className="space-y-2">
          {courses.length === 0 ? <div>No courses yet</div> : courses.map(c => (
            <div key={c.id} className="p-3 bg-white rounded shadow flex justify-between items-center">
              <div>
                <div className="font-medium">{c.title}</div>
                <div className="text-sm text-gray-500">{c.category}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { const newTitle = prompt('New title', c.title); if (newTitle) updateCourse(c.id, { ...c, title: newTitle }).then(load); }} className="px-3 py-1 border rounded">Edit</button>
                <button onClick={() => handleDelete(c.id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
