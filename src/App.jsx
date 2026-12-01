// import { useState, useEffect } from 'react'
// import { Button } from './components/Button/Button';
// import { UsersList } from './components/UserList/UsersList';
// import { UserDetails } from './components/UserDetails/UserDetails';
import { Routes, Route } from 'react-router';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Users from './pages/Users/Users';
import UserDetails from './pages/UserDetails/UserDetails';
import './css/App.css';

function App() {
  // const [user, setUser] = useState(null);
  // const [users, setUsers] = useState([]);
  // const [isUsersVisible, setUsersIsVisible] = useState(false);

  // /* Show user details when a user is selected */
  // const showUserDetails = (userId) => {
  //   const user = users.find((user) => user.id === parseInt(userId));
  //   setUser(user ?? null);
  // }

  // /* Toggle the visibility of the users list */ 
  // const handleUsersShow = () => setUsersIsVisible((prevState) => {
  //   if (prevState) {
  //     setUser(null);
  //   }
  //   return !prevState;
  // });

  // return (
  //   <div className="users-container">
  //     <Button 
  //       text={isUsersVisible ? "Hide Users" : "Show Users"} 
  //       onClick={handleUsersShow}  
  //       type="button" 
  //     />
  //     <UsersList 
  //       users={users} 
  //       showUserDetails={showUserDetails} 
  //       isUsersVisible={isUsersVisible} 
  //     />
  //       {user && <UserDetails user={user} />}
  //   </div>
  // )

  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetails />} />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
