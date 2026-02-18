import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <nav className="header__nav">
        <NavLink to="/" className="header__logo">
          <img src="/logo-kasa.png" alt="Kasa" />
  
        </NavLink>
        
        <ul className="header__links">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              Accueil
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/apropos" 
              className={({ isActive }) => 
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              A Propos
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
