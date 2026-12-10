import { useState, useEffect } from 'react'
import { useParams } from 'react-router';
import { UserContext } from '../../contexts/UserContext';
import AddressDetails from '../../components/AddressDetails/AddressDetails';
import './UserDetails.css'

const UserDetails = () => {
  const [user, setUser] = useState({ address: {} });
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
    <UserContext.Provider value={user}>
      <div className="page">
        <h2 className="page-title">User Details</h2>
        <div className="user-details">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p className="address">
            <strong>Address:</strong> {user && <AddressDetails />}
          </p>
        </div>
      </div>
    </UserContext.Provider>
  )
}

export default UserDetails