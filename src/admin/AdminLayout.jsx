import React from "react";
import { Outlet } from "react-router-dom";

import Header from "./component/Header";
import Sidebar from "./component/Sidebar";

import "./admin.css";

function AdminLayout() {
  return (
    <div className="admin-layout">

      <Sidebar />

      <div className="admin-main">

        <Header />

        <div className="admin-content">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default AdminLayout;