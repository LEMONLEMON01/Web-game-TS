import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar font-nunito">
      <div className="header flex bg-[url('./src/assets/footer_pic.png')] h-16 bg-[length:1600px_auto] bg-no-repeat bg-right">
        <div className="pl-4">
          <img src="./src/assets/Title.png" width={320}></img>
        </div>
        
        <div className="nav-links flex flex-row gap-10 items-center ml-auto justify-end pr-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `px-4 py-2 transition-colors ${isActive ? 'text-[#4C8DE4] font-bold bg-[#EEF4F8] rounded-xl shadow-md' : 'text-[#4C4AA0] hover:text-white'}`  
            }
            end
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `px-4 py-2 transition-colors ${isActive ? 'text-[#4C8DE4] font-bold bg-[#EEF4F8] rounded-xl shadow-md' : 'text-[#4C4AA0] hover:text-white '}`
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/contacts" 
            className={({ isActive }) => 
              `px-4 py-2 transition-colors  ${isActive ? 'text-[#4C8DE4] font-bold bg-[#EEF4F8] rounded-xl shadow-md' : 'text-[#4C4AA0] hover:text-white'}`
            }
          >
            Contacts
          </NavLink>
          <NavLink 
            to="/authorization" 
            className={({ isActive }) => 
              `px-4 py-2 transition-colors ${isActive ? 'text-[#4C8DE4] font-bold bg-[#EEF4F8] rounded-xl shadow-md' : 'text-[#4C4AA0] hover:text-white'}`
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