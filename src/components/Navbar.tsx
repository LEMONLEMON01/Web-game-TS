import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar font-nunito">
      <div className="header flex bg-[#94c1fd] h-16">
        <h1 className="logo">Web-game: Tamagotchi</h1>
        <div className="nav-links flex flex-row">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? "nav-link active" : "nav-link"
            }
            end
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/contacts" 
            className={({ isActive }) => 
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Contacts
          </NavLink>
          <NavLink 
            to="/authorization" 
            className={({ isActive }) => 
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Authorization
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;