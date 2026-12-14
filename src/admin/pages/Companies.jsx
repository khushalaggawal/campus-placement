import React from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function Companies() {
  return (
    <div className="management-page">

      <div className="page-heading">
        <div>
          <h2>Manage Companies</h2>
          <p>Manage campus placement recruiters</p>
        </div>
      </div>

      <details className="add-form">

        <summary className="btn btn-primary">
          <FaPlus /> Add Company
        </summary>

        <div className="form-box">

          <h4>Add New Company</h4>

          <form className="row g-3">

            <div className="col-md-6">
              <label>Company Name</label>
              <input type="text" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Company Email</label>
              <input type="email" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Location</label>
              <input type="text" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Company Website</label>
              <input type="url" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Contact Number</label>
              <input type="tel" className="form-control" />
            </div>

            <div className="col-md-6">
              <label>Available Jobs</label>
              <input type="number" className="form-control" />
            </div>

            <div className="col-12">
              <label>Company Description</label>
              <textarea className="form-control" rows="3" />
            </div>

            <div>
              <button type="button" className="btn btn-success">
                Save Company
              </button>
            </div>

          </form>
        </div>
      </details>

      <div className="management-table">

        <input
          type="search"
          className="form-control search-input"
          placeholder="Search company..."
        />

        <div className="table-responsive">

          <table className="table table-hover">

            <thead>
              <tr>
                <th>ID</th>
                <th>Company Name</th>
                <th>Location</th>
                <th>Available Jobs</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>1</td>
                <td>TCS</td>
                <td>Chandigarh</td>
                <td>12</td>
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
                <td>2</td>
                <td>Infosys</td>
                <td>Mohali</td>
                <td>8</td>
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

export default Companies;