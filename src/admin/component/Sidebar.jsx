import React from "react";
import { NavLink } from "react-router-dom";

import {
  FaTachometerAlt,
  FaBuilding,
  FaUserGraduate,
  FaBriefcase,
  FaCalendarAlt,
  FaBookOpen,
  FaUserCheck,
  FaCog
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="admin-sidebar">

      <div className="sidebar-logo">
        <FaUserGraduate />
        <h3>CampusHire</h3>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <NavLink to="/admin" end>
        <FaTachometerAlt /> Dashboard
      </NavLink>

      <NavLink to="/admin/companies">
        <FaBuilding /> Companies
      </NavLink>

      <NavLink to="/admin/students">
        <FaUserGraduate /> Students
      </NavLink>

      <NavLink to="/admin/jobs">
        <FaBriefcase /> Available Jobs
      </NavLink>

      <NavLink to="/admin/events">
        <FaCalendarAlt /> Upcoming Events
      </NavLink>

      <NavLink to="/admin/preparation">
        <FaBookOpen /> Interview Preparation
      </NavLink>

      <NavLink to="/admin/placements">
        <FaUserCheck /> Placed Students
      </NavLink>

      <NavLink to="/admin/settings">
        <FaCog /> Settings
      </NavLink>

    </div>
  );
}

export default Sidebar;