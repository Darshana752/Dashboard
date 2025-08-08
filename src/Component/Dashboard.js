import React, { useEffect, useState } from 'react'

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8090/api/users")
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);
  return (
    <div style={{ padding: "20px" }}><h2>User Dashboard</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
  )
}
