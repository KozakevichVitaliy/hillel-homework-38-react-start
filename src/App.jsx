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
import ContactUs from './pages/ContactUs/ContactUS';

function App() {

  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/users/:id" element={<UserDetails />} />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
