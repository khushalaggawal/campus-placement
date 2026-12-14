import React from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function Students() {
  return (
    <div className="management-page">

      <div className="page-heading">
        <h2>Manage Students</h2>
        <p>Manage registered placement students</p>
      </div>

      <details className="add-form">

        <summary className="btn btn-primary">
          <FaPlus /> Add Student
        </summary>

        <div className="form-box">

          <h4>Add New Student</h4>

          <form className="row g-3">

            <div className="col-md-6">
              <label>Student Name</label>
              <input type="text" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Roll Number</label>
              <input type="text" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Email Address</label>
              <input type="email" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Phone Number</label>
              <input type="tel" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Course</label>

              <select className="form-select">
                <option>Select Course</option>
                <option>BCA</option>
                <option>MCA</option>
                <option>B.Tech</option>
                <option>MBA</option>
                <option>BBA</option>
              </select>

            </div>

            <div className="col-md-6">
              <label>Passing Year</label>
              <input type="number" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>CGPA</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <label>Placement Status</label>

              <select className="form-select">
                <option>Not Placed</option>
                <option>Placed</option>
              </select>
            </div>

            <div className="col-md-6">
              <label>Upload Resume</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="form-control"
              />
            </div>

            <div className="col-md-6">
              <label>Password</label>
              <input type="password" className="form-control" />
            </div>

            <div>
              <button type="button" className="btn btn-success">
                Save Student
              </button>
            </div>

          </form>
        </div>
      </details>

      <div className="management-table">

        <div className="row g-3 mb-3">

          <div className="col-md-8">
            <input
              type="search"
              className="form-control"
              placeholder="Search student..."
            />
          </div>

          <div className="col-md-4">
            <select className="form-select">
              <option>All Courses</option>
              <option>BCA</option>
              <option>MCA</option>
              <option>B.Tech</option>
            </select>
          </div>

        </div>

        <div className="table-responsive">

          <table className="table table-hover">

            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Course</th>
                <th>CGPA</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>101</td>
                <td>Rahul Sharma</td>
                <td>MCA</td>
                <td>8.2</td>
                <td>
                  <span className="badge bg-success">
                    Placed
                  </span>
                </td>

                <td>
                  <button className="btn btn-primary btn-sm me-2">
                    <FaEdit />
                  </button>

                  <button className="btn btn-danger btn-sm">
                    <FaTrash />
                  </button>
                </td>
              </tr>

              <tr>
                <td>102</td>
                <td>Priya Verma</td>
                <td>BCA</td>
                <td>7.8</td>
                <td>
                  <span className="badge bg-warning text-dark">
                    Not Placed
                  </span>
                </td>

                <td>
                  <button className="btn btn-primary btn-sm me-2">
                    <FaEdit />
                  </button>

                  <button className="btn btn-danger btn-sm">
                    <FaTrash />
                  </button>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Students;