import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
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
    // Clear form after successful registration
    setform({
      uname: "",
      email: "",
      psw: ""
    });
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2 className="title">Welcome to Register Page</h2>

        <form className="register-form" onSubmit={Submit} autoComplete="off">
          <div className="form-group">
            <label>Name:</label>
            <input
              onChange={Change}
              type="text"
              name="uname"
              placeholder="Enter your name"
              value={form.uname}
              autoComplete="new-name"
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
              autoComplete="new-email"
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
              autoComplete="new-password"
              minLength="6"
              required
            />
          </div>

          <button type="submit">Register</button>
        </form>
        
        <div className="redirect-link">
          <p>Already have an account? <Link to="/log">Sign In</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;
