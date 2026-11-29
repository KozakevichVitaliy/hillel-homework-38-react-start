import { useState, useEffect } from 'react'
import { Button } from './components/Button/Button';
import { UsersList } from './components/UserList/UsersList';
import { UserDetails } from './components/UserDetails/UserDetails';
import './css/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [isUsersVisible, setUsersIsVisible] = useState(false);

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

  /* Show user details when a user is selected */
  const showUserDetails = (userId) => {
    const user = users.find((user) => user.id === parseInt(userId));
    setUser(user ?? null);
  }

  /* Toggle the visibility of the users list */ 
  const handleUsersShow = () => setUsersIsVisible((prevState) => {
    if (prevState) {
      setUser(null);
    }
    return !prevState;
  });

  return (
    <div className="users-container">
      <Button text={isUsersVisible ? "Hide Users" : "Show Users"} onClick={handleUsersShow} type="button" />
      <UsersList users={users} showUserDetails={showUserDetails} isUsersVisible={isUsersVisible} />
        {user && <UserDetails user={user} />}
    </div>
  )
}

export default App
