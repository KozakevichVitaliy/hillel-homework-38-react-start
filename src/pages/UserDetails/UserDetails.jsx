import { useState, useEffect } from 'react'
import { useParams } from 'react-router';
import './UserDetails.css'


const UserDetails = () => {
  const [user, setUser] = useState({});
  const { id } = useParams();

  /* Fetch user details when the component mounts */
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
          const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
          const data = await response.json();
          setUser(data);
        } catch (error) {
          console.error('Error fetching users:', error);
        }
      };
  
      fetchUserDetails();
    }, [id]);

  return (
    <div className="page">
      <h2>User Details</h2>
      <div className="user-details">
        <p><span>Name:</span> {user.name}</p>
        <p><span>Email:</span> {user.email}</p>
        <p><span>Phone:</span> {user.phone}</p>
      </div>
    </div>
  )
}

export default UserDetails