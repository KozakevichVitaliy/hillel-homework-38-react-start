import { NavLink } from 'react-router'
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <span className="header-logo"><NavLink to="/">User Management App</NavLink></span>
      <nav className="header-nav">
        <ul className="header-nav-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/users">Users</NavLink></li>
          {/* <li><NavLink to="/users/:userId">User Details</NavLink></li> */}
        </ul>
      </nav>
    </header>
  )
}

export default Header