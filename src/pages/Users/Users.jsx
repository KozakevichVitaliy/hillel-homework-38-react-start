import { Link } from 'react-router';
import './Users.css'
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../../app/slices/usersSlice';
import { useEffect } from 'react';


const Users = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.list);
  const loading = useSelector((state) => state.users.loading);
  const error = useSelector((state) => state.users.error);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);
  
  return (
    <div className="page">
      <h2 className="page-title">Users List</h2>
      <button onClick={() => dispatch(fetchUsers())}>Refresh</button>
      {loading && <p>Loading users...</p>}
      {error && <p className="error">Error: {error}</p>}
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