import React from "react";

import {
  FaUserGraduate,
  FaBuilding,
  FaBriefcase,
  FaUserCheck
} from "react-icons/fa";

function Dashboard() {

  return (
    <div className="dashboard">

      <h2>Dashboard</h2>
      <p className="text-muted">
        Welcome back, Admin!
      </p>

      <div className="row g-4">

        <div className="col-lg-3 col-md-6">
          <div className="stat-card blue">
            <FaUserGraduate size={35} />
            <h2>450</h2>
            <p>Total Students</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="stat-card purple">
            <FaBuilding size={35} />
            <h2>35</h2>
            <p>Total Companies</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="stat-card orange">
            <FaBriefcase size={35} />
            <h2>62</h2>
            <p>Available Jobs</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6">
          <div className="stat-card green">
            <FaUserCheck size={35} />
            <h2>280</h2>
            <p>Placed Students</p>
          </div>
        </div>

      </div>

      <div className="dashboard-table">

        <h4>Upcoming Placement Events</h4>

        <div className="table-responsive">

          <table className="table table-hover">

            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Company</th>
                <th>Event</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>1</td>
                <td>TCS</td>
                <td>Placement Drive</td>
                <td>15 Dec 2026</td>
                <td>
                  <span className="badge bg-success">
                    Upcoming
                  </span>
                </td>
              </tr>

              <tr>
                <td>2</td>
                <td>Infosys</td>
                <td>Technical Interview</td>
                <td>18 Dec 2026</td>
                <td>
                  <span className="badge bg-success">
                    Upcoming
                  </span>
                </td>
              </tr>

              <tr>
                <td>3</td>
                <td>Wipro</td>
                <td>Aptitude Test</td>
                <td>22 Dec 2026</td>
                <td>
                  <span className="badge bg-success">
                    Upcoming
                  </span>
                </td>
              </tr>
            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;