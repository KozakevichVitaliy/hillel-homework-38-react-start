import { useState, useEffect } from 'react'
import { Link } from 'react-router';
import './Users.css'

const Users = () => {
  const [users, setUsers] = useState([]);

  /* Fetch users from the API when the component mounts */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };

    fetchUsers();
  }, []);
  
  return (
    <div className="page">
      <h2 className="page-title">Users List</h2>
      <ul className="users-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            <Link to={`${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users