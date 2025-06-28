import { useState } from "react";
import axios from "axios";
import '../css/Register.css'; // CSS from previous step

function Register() {
  const [form, setform] = useState({
    uname: "",
    email: "",
    psw: ""
  });

  const Change = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const Submit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:1234/register", form);
    console.log(res);
    alert(res.data);
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2 className="title">Welcome to Register Page</h2>

        <form className="register-form" onSubmit={Submit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              onChange={Change}
              type="text"
              name="uname"
              placeholder="Enter your name"
              value={form.uname}
              required
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              onChange={Change}
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              required
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input
              onChange={Change}
              type="password"
              name="psw"
              placeholder="Enter your password"
              value={form.psw}
              required
            />
          </div>

          <button type="submit">Register</button>
        </form>

        {/* 👇 Live Preview */}
        <div className="preview">
          <p><strong>Live Name:</strong> {form.uname}</p>
          <p><strong>Live Email:</strong> {form.email}</p>
          <p><strong>Live Password:</strong> {form.psw}</p>
        </div>
      </div>
    </div>
  );
}

export default Register;
