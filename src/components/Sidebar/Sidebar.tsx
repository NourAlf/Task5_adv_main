import { Nav } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { FaBox, FaSignOutAlt } from "react-icons/fa";
import { BsBookmark } from "react-icons/bs";
import axios from "axios";
import type { SidebarProps } from "../../Interfaces/Interfaces"; 
import "./Sidebar.css"; 

export default function Sidebar({ user }: SidebarProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    const token = localStorage.getItem("token");
    axios.post("https://dashboard-i552.onrender.com/api/logout", {}, {
        headers: { Authorization: `Bearer ${token}` }
    }).then(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    }).catch(err => console.log(err));
  };

  return (
    <div className="sidebar p-4 d-flex flex-column align-items-center text-center">
      
      <div className="mb-4 logo-container">
        <div className="logo-bar"></div>
        <img 
          src="/assets/images/logo (1).png" 
          alt="Logo" 
          style={{ width: "80px", objectFit: "contain" }} 
        className="logo-focal"
        />
      </div>
      
    
      <div className="mb-4 d-flex flex-column align-items-center">
        <img 
          src={user.profile_image_url || "/assets/images/icon-7797704_640.png"} 
          alt="Profile" 
          className="rounded-circle mb-2 profile-image" 
          style={{ width: "128px", height: "128px", objectFit: "cover", transition: "all 0.3s" }}
        />
       
        <h6 className="fw-bold mt-2 text-dark sidebar-text">
          {user.first_name} {user.last_name}
        </h6>
      </div>

      <Nav className="flex-column w-100 flex-grow-1 gap-2 ">
        <NavLink 
          to="/dashboard" 
          end 
          className={({ isActive }) => `nav-link-custom ${isActive ? "active" : ""}`}
        >
          <FaBox className="me-2 icon" /> 
          <span className="sidebar-text">Products</span>
        </NavLink>
        
        <NavLink 
          to="/dashboard/favorites" 
          className={({ isActive }) => `nav-link-custom ${isActive ? "active" : ""}`}
        >
           <BsBookmark  className="me-2 icon" /> 
           <span className="sidebar-text">Favorites</span>
        </NavLink>
        
        <NavLink 
          to="/dashboard/orders" 
          className={({ isActive }) => `nav-link-custom ${isActive ? "active" : ""}`}
        >
           <BsBookmark  className="me-2 icon" /> 
           <span className="sidebar-text">Order list</span>
        </NavLink>
      </Nav>

      <div className="w-100 mt-4">
        <div className="nav-link-custom" style={{cursor: 'pointer'}} onClick={handleLogout}>
            <span className="sidebar-text">Logout</span>
             <FaSignOutAlt className="mx-2 icon" /> 
        </div>
      </div>
    </div>
  );
}