import axios from "axios";

const EMPLOYEE_BASE_SAVE_REST_API_URL = "http://localhost:8080/api/employees/save";
const EMPLOYEE_BASE_EDIT_REST_API_URL = "http://localhost:8080/api/employees/get/edit";
const EMPLOYEE_BASE_DELETE_REST_API_URL = "http://localhost:8080/api/employees/delete";
const EMPLOYEE_BASE_UPDATE_REST_API_URL = "http://localhost:8080/api/employees/update";
const EMPLOYEE_BASE_LIST_INFO_REST_API_URL = "http://localhost:8080/api/employees/info/list";

class EmployeeService {
  getAllEmployees(page = 0, limit = 3, name = "", email = "", mobile = "") {
    const body = { page, limit };
    if (name) body.name = name;
    if (email) body.email = email;
    if (mobile) body.mobile = mobile;
    return axios.post(EMPLOYEE_BASE_LIST_INFO_REST_API_URL, body, {
      headers: { "Content-Type": "application/json" },
    });
  }

  // createEmployee(formData) {
  //   return axios.post(EMPLOYEE_BASE_SAVE_REST_API_URL, formData, {
  //     headers: { "Content-Type": "multipart/form-data" },
  //   });
  // }

  createEmployee = (employeeData, file) => {
  const formData = new FormData();
  formData.append(
    "employee",
    new Blob([JSON.stringify(employeeData)], { type: "application/json" })
  );
  if (file) formData.append("profileImage", file);

  return axios.post(EMPLOYEE_BASE_SAVE_REST_API_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
  
  getEmployeeById(employeeId) {
    return axios.get(`${EMPLOYEE_BASE_EDIT_REST_API_URL}/${employeeId}`);
  }

updateEmployee(employeeId, employeeData, file) {
  const formData = new FormData();
  formData.append(
    "employee",
    new Blob([JSON.stringify(employeeData)], { type: "application/json" })
  );

  if (file) formData.append("profileImage", file);

  return axios.put(`${EMPLOYEE_BASE_UPDATE_REST_API_URL}/${employeeId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}


  deleteEmployee(employeeId) {
    return axios.delete(`${EMPLOYEE_BASE_DELETE_REST_API_URL}/${employeeId}`);
  }
}

export default new EmployeeService();
