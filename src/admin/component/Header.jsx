import React from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

function Header() {
  return (
    <header className="admin-header">

      <h5>Campus Placement Management System</h5>

      <div className="header-right">

        <FaBell />

        <FaUserCircle size={30} />

        <span>Admin</span>

      </div>

    </header>
  );
}

export default Header;