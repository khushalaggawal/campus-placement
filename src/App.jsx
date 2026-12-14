import React from "react";
import Companies from "./admin/pages/Companies";
import Students from "./admin/pages/Students";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";

import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Navigate to="/admin" replace />}
        />

        <Route path="/admin" element={<AdminLayout />}>

          <Route index element={<Dashboard />} />

          <Route path="companies" element={<Companies />} />

          <Route path="students" element={<Students />} />

          <Route path="jobs" element={<h2>Available Jobs</h2>} />

          <Route path="events" element={<h2>Upcoming Events</h2>} />

          <Route path="preparation" element={<h2>Interview Preparation</h2>} />

          <Route path="placements" element={<h2>Placed Students</h2>} />

          <Route path="settings" element={<h2>Settings</h2>} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;