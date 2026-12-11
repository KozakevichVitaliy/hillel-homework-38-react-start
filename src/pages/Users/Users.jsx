import { Link } from 'react-router';
import './Users.css'
import useFetch from '../../hooks/useFetch';

const Users = () => {
  /* Fetch users from the API when the component mounts */
  const [{ data, loading, error }, fetchData] = useFetch('https://jsonplaceholder.typicode.com/users');
  
  return (
    <div className="page">
      <h2 className="page-title">Users List</h2>
      <button onClick={fetchData}>Refresh</button>
      {loading && <p>Loading users...</p>}
      {error && <p className="error">Error: {error}</p>}
      <ul className="users-list">
        {data.map((user) => (
          <li key={user.id} className="user-item">
            <Link to={`${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users