// client/src/pages/Admin/ManageStudents.jsx
import React, { useEffect, useState } from 'react';
import { getUsers } from '../../services/adminApi';

export default function ManageStudents() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);
  async function load() {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Manage Students</h1>

      {loading ? (
        <div>Loading students...</div>
      ) : (
        <div className="space-y-2">
          {users.length === 0 ? <div>No users</div> : users.map(u => (
            <div key={u.id} className="p-3 bg-white rounded shadow flex justify-between">
              <div>
                <div className="font-medium">{u.name}</div>
                <div className="text-sm text-gray-500">{u.email} • {u.role}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
