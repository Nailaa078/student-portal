import { useState } from "react";
import Button from './Button';
function RegisterForm({ onAuth }) {

  const [formData, setFormData] = useState({
    fullName: "",
    rollNo: "",
    department: "",
    email: "",
    password: "",
    semester: "",
    contact: ""
  });

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Data added successfully");
      
    onAuth({
    isAuthenticated: true,
    userData: { ...formData, name: formData.fullName }
  });
  
    setFormData({
      fullName: "",
      rollNo: "",
      department: "",
      email: "",
      password: "",
      semester: "",
      contact: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">

      <label>Enter Name</label>
      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        required
      />

      <label>Enter Contact No</label>
      <input
        type="text"
        name="contact"
        placeholder="Contact Number"
        value={formData.contact}
        onChange={handleChange}
        required
      />

      <label>Enter Roll No</label>
      <input
        type="text"
        name="rollNo"
        placeholder="Roll No"
        value={formData.rollNo}
        onChange={handleChange}
        required
      />

      <label>Enter Department</label>
      <input
        type="text"
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        required
      />

      <label>Enter Semester</label>
      <input
        type="text"
        name="semester"
        placeholder="Semester"
        value={formData.semester}
        onChange={handleChange}
        required
      />

      <label>Enter Email</label>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label>Enter Password</label>
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <Button type="submit">
        Register
      </Button>


    </form>
  );
}

export default RegisterForm;