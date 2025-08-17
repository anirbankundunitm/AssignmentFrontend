import React, { useState, useEffect } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";
import { useFormik } from "formik";
import * as Yup from "yup";

const AddEmployeeComponent = () => {
  const [message, setMessage] = useState("");
  const [alertType, setAlertType] = useState(""); 
  const [showModal, setShowModal] = useState(false);
  const [submitAction, setSubmitAction] = useState(null);

  const history = useHistory();
  const { id } = useParams();

  // Yup Schema
  const validationSchema = Yup.object({
    employeeId: Yup.string().required("Employee ID is required"),
    name: Yup.string().required("Name is required"),
    mobile: Yup.string()
      .matches(/^[0-9]{11}$/, "Mobile must be 11 digits")
      .required("Mobile number is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    nid: Yup.string().required("NID is required"),
    dateOfBirth: Yup.date().required("Date of Birth is required"),
    presentAddress: Yup.string().required("Present Address is required"),
    permanentAddress: Yup.string().required("Permanent Address is required"),
    gender: Yup.string().required("Gender is required"),
    skills: Yup.string().required("Skills are required"),
    highestEducation: Yup.string().required("Highest Education is required"),
    // profileImage: Yup.mixed().required("Profile Image is required"),
  });

  const formik = useFormik({
    initialValues: {
      employeeId: "",
      name: "",
      mobile: "",
      email: "",
      nid: "",
      dateOfBirth: "",
      presentAddress: "",
      permanentAddress: "",
      gender: "",
      skills: "",
      highestEducation: "",
      profileImage: null,
    },
    validationSchema,
    onSubmit: () => {
      setSubmitAction(() => saveOrUpdateEmployee);
      setShowModal(true);
    },
    enableReinitialize: true,
  });

  // Load employee if editing
  useEffect(() => {
    if (id) {
      EmployeeService.getEmployeeById(id)
        .then((response) => {
          const emp = response.data.data;
          formik.setValues({
            employeeId: emp.employeeId || "",
            name: emp.name || "",
            mobile: emp.mobile || "",
            email: emp.email || "",
            nid: emp.nid || "",
            dateOfBirth: emp.dateOfBirth ? emp.dateOfBirth.split("T")[0] : "",
            presentAddress: emp.presentAddress || "",
            permanentAddress: emp.permanentAddress || "",
            gender: emp.gender || "",
            skills: emp.skills || "",
            highestEducation: emp.highestEducation || "",
            profileImage: null,
          });
        })
        .catch((error) => console.log(error));
    }
  }, [id]);

  // Save or Update Employee
  const saveOrUpdateEmployee = () => {
    const formData = new FormData();
    const { profileImage, ...otherValues } = formik.values;
    formData.append("employee", new Blob([JSON.stringify(otherValues)], { type: "application/json" }));
    if (profileImage) formData.append("profileImage", profileImage);

    const request = id
      ? EmployeeService.updateEmployee(id, otherValues, profileImage)
      : EmployeeService.createEmployee(otherValues, profileImage);

    request
      .then(() => {
        setMessage(id ? "Employee updated successfully!" : "Employee created successfully!");
        setAlertType("success");
        setShowModal(false);
        setTimeout(() => history.push("/employees"), 1500);
      })
      .catch(() => {
        setMessage(id ? "Failed to update employee!" : "Failed to create employee!");
        setAlertType("danger");
        setShowModal(false);
      });
  };

  const title = () => (id ? "Update Employee" : "Add Employee");

  return (
    <div className="container">
      <div className="row">
        <div className="card col-md-10 offset-md-1 mt-4 p-4">
          <h2 className="text-center mb-4">{title()}</h2>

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

          {/* Form */}
          <div className="card-body">
            <form onSubmit={formik.handleSubmit}>
              {/* Row 1 */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label>Employee ID</label>
                  <input
                    type="text"
                    name="employeeId"
                    className="form-control"
                    value={formik.values.employeeId}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.employeeId && formik.errors.employeeId && (
                    <div className="text-danger">{formik.errors.employeeId}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.name && formik.errors.name && (
                    <div className="text-danger">{formik.errors.name}</div>
                  )}
                </div>
              </div>

              {/* Row 2 */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label>Mobile</label>
                  <input
                    type="text"
                    name="mobile"
                    className="form-control"
                    value={formik.values.mobile}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.mobile && formik.errors.mobile && (
                    <div className="text-danger">{formik.errors.mobile}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.email && formik.errors.email && (
                    <div className="text-danger">{formik.errors.email}</div>
                  )}
                </div>
              </div>

              {/* Row 3 */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label>NID</label>
                  <input
                    type="text"
                    name="nid"
                    className="form-control"
                    value={formik.values.nid}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.nid && formik.errors.nid && (
                    <div className="text-danger">{formik.errors.nid}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    className="form-control"
                    value={formik.values.dateOfBirth}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.dateOfBirth && formik.errors.dateOfBirth && (
                    <div className="text-danger">{formik.errors.dateOfBirth}</div>
                  )}
                </div>
              </div>

              {/* Row 4 */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label>Present Address</label>
                  <input
                    type="text"
                    name="presentAddress"
                    className="form-control"
                    value={formik.values.presentAddress}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.presentAddress && formik.errors.presentAddress && (
                    <div className="text-danger">{formik.errors.presentAddress}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label>Permanent Address</label>
                  <input
                    type="text"
                    name="permanentAddress"
                    className="form-control"
                    value={formik.values.permanentAddress}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.permanentAddress && formik.errors.permanentAddress && (
                    <div className="text-danger">{formik.errors.permanentAddress}</div>
                  )}
                </div>
              </div>

              {/* Row 5 */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label>Gender</label>
                  <select
                    name="gender"
                    className="form-control"
                    value={formik.values.gender}
                    onChange={formik.handleChange}
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {formik.touched.gender && formik.errors.gender && (
                    <div className="text-danger">{formik.errors.gender}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label>Skills</label>
                  <input
                    type="text"
                    name="skills"
                    className="form-control"
                    value={formik.values.skills}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.skills && formik.errors.skills && (
                    <div className="text-danger">{formik.errors.skills}</div>
                  )}
                </div>
              </div>

              {/* Row 6 */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label>Highest Education</label>
                  <input
                    type="text"
                    name="highestEducation"
                    className="form-control"
                    value={formik.values.highestEducation}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.highestEducation && formik.errors.highestEducation && (
                    <div className="text-danger">{formik.errors.highestEducation}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <label>Profile Image</label>
                  <input
                    type="file"
                    name="profileImage"
                    className="form-control"
                    onChange={(event) =>
                      formik.setFieldValue("profileImage", event.currentTarget.files[0])
                    }
                  />
                  {formik.values.profileImage && (
                    <div className="mt-2">
                      <img
                        src={URL.createObjectURL(formik.values.profileImage)}
                        alt="Preview"
                        width="100"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="text-center">
                <button className="btn btn-success me-2" type="submit">
                  Submit
                </button>
                <Link to="/employees" className="btn btn-danger">
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="modal show fade" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Action</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to {id ? "update" : "add"} this employee?</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>No</button>
                <button type="button" className="btn btn-primary" onClick={() => submitAction()}>Yes</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Back Button */}
      <div className="d-flex justify-content-center mb-3">
        <Link to="/employees" className="btn btn-primary">
          Back To List
        </Link>
      </div>
    </div>
  );
};

export default AddEmployeeComponent;
