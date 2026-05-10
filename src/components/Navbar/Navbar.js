import React, { useState, useEffect } from "react";
import { FiBell, FiChevronDown } from "react-icons/fi";
import logo from "../../assets/LOGO.jpeg";
import "./Navbar.css";

const Navbar = ({ title = "Pre Delivery Inspection" }) => {

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("token"); // 🔑 token yaha se aa raha hai

    fetch("http://localhost:5000/api/user/profile", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` // 🔐 token attached
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
      })
      .catch((err) => console.log(err));

  }, []);

  const unreadNotifications = 3;

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  return (
    <header className="navbar">

      <div className="navbar-left">

        
        <img
          className="logo"
          src={logo}
          alt="Company Logo"
        />

        <div className="title-section">
          <h1>{title}</h1>
        </div>
      </div>

      <div className="navbar-right">

        <button className="notification-btn">
          <FiBell />

          {unreadNotifications > 0 && (
            <span className="notification-badge">
              {unreadNotifications}
            </span>
          )}
        </button>

        <div className="profile-wrapper">

          <button
            className="profile-btn"
            onClick={toggleProfileMenu}
          >

            <img
              src={user?.profilePic || "https://placehold.co/40x40"}
              alt={user?.name || "User"}
            />

            <div className="user-info">
              <h4>{user?.name}</h4>
              <p>{user?.role}</p>
            </div>

            <FiChevronDown className="dropdown-icon" />

          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <button>My Profile</button>
              <button>Settings</button>
              <button className="logout-btn">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default React.memo(Navbar);

