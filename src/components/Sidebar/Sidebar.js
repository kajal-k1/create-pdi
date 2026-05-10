import React from "react";
import "./Sidebar.css";
import { FaUserCircle } from "react-icons/fa";
import { MdOutlineViewSidebar } from "react-icons/md";

const Sidebar = () => {
  return (
    <div className="sidebar">

      {/* Top Header */}
      <div className="sidebar-header">
        <FaUserCircle className="menu-icon" />
        <MdOutlineViewSidebar className="collapse-icon" />
      </div>

      {/* Menu Items */}
      <div className="sidebar-menu">

        <div className="menu-item active">
          <span className="icon">👤</span>
          <span className="text">User Management</span>
        </div>

        <div className="menu-item">
          <span className="icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M22.7 19.3l-6.4-6.4c.5-1.4.2-3-1-4.2-1.3-1.3-3.2-1.5-4.7-.7l2.3 2.3-1.4 1.4-2.3-2.3c-.8 1.5-.6 3.4.7 4.7 1.2 1.2 2.8 1.5 4.2 1l6.4 6.4c.4.4 1 .4 1.4 0 .4-.4.4-1 0-1.4z"/>
            </svg>
          </span>
          <span className="text">PDI</span>
        </div>

      </div>
    </div>
  );
};

export default Sidebar;