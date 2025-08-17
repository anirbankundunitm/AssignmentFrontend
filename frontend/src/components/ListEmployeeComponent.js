import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(3);
  const [hasNext, setHasNext] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const [message, setMessage] = useState("");
  const [alertType, setAlertType] = useState(""); // "success" or "danger"

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Fetch employees whenever page or filter changes
  useEffect(() => {
    getAllEmployees();
  }, [page]);

  const getAllEmployees = () => {
    EmployeeService.getAllEmployees(page, limit, name, email, mobile)
      .then((response) => {
        const content = response.data.data.content || [];
        setEmployees(content);

        const total = response.data.data.totalElements;
        if (total !== undefined) {
          setHasNext((page + 1) * limit < total);
        } else {
          setHasNext(content.length === limit);
        }
      })
      .catch((err) => console.log(err));
  };

  const handleFilter = (e) => {
    e.preventDefault();

    // Check for spaces
    if (name.includes(" ") || email.includes(" ") || mobile.includes(" ")) {
      setMessage("Filter cannot contain spaces!");
      setAlertType("danger");
      return;
    }

    setPage(0); // triggers useEffect to fetch filtered data
    getAllEmployees();
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const deleteEmployee = () => {
    EmployeeService.deleteEmployee(deleteId)
      .then(() => {
        setMessage("Employee deleted successfully!");
        setAlertType("success");
        setShowDeleteModal(false);
        getAllEmployees();
      })
      .catch((err) => {
        console.log(err);
        setMessage("Failed to delete employee!");
        setAlertType("danger");
        setShowDeleteModal(false);
      });
  };

  return (
    <div className="container">
      <h2 className="text-center mb-3">Employee List</h2>
   

      {/* Alert Box */}
      {message && (
        <div className="row justify-content-center mb-3">
          <div className="col-md-6">
            <div className={`card border-${alertType}`}>
              <div className={`card-body text-center text-${alertType}`}>
                {message}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Form */}
      <form className="mb-3 d-flex" onSubmit={handleFilter}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-control mr-2"
        />
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control mr-2"
        />
        <input
          type="text"
          placeholder="Mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="form-control mr-2"
        />
        <button type="submit" className="btn btn-info">
          Search
        </button>
      </form>

      {/* Employee Table */}
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                No Employees Found
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.mobile}</td>
                <td>{emp.email}</td>
                <td>
                  <Link
                    to={`/edit-employee/${emp.id}`}
                    className="btn btn-info me-2"
                  >
                    Update
                  </Link>
                  <button
                    onClick={() => confirmDelete(emp.id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center mt-3">
        <button
          className="btn btn-secondary mr-2"
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          disabled={page === 0}
        >
          Previous
        </button>
        <span>
          Page <strong>{page + 1}</strong>
        </span>
        <button
          className="btn btn-secondary ml-2"
          onClick={() => hasNext && setPage((p) => p + 1)}
          disabled={!hasNext}
        >
          Next
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div
          className="modal show fade"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this employee?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}
                >
                  No
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={deleteEmployee}
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
          <Link to="/add-employee" className="btn btn-success mb-3">
        Add Employee
      </Link>

    </div>
    
  );
};

export default ListEmployeeComponent;
