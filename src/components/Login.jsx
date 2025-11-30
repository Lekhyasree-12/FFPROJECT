import { useState, useContext } from "react";
import { LoanContext } from "../LoanContext.jsx";
import { useNavigate } from "react-router-dom";   // ✅ Added navigate
import "./Login.css";

export default function Login({ isRegisterMode = false, hideSwitch = false }) {
  const { users, setUsers, setCurrentUser } = useContext(LoanContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Borrower");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(isRegisterMode);


  const navigate = useNavigate(); // ✅ Create navigate function

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (isRegister) {
      // 🧾 Empty fields check
      if (!trimmedName || !trimmedEmail || !trimmedPassword) {
        alert("Name, email and password cannot be empty for registration!");
        return;
      }

      // 📧 Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        alert("Please enter a valid email address!");
        return;
      }

      // 🧾 Check if user already exists (by name or email)
      const nameExists = users.some(
        (u) => u.name.toLowerCase() === trimmedName.toLowerCase()
      );
      const emailExists = users.some(
        (u) => u.email && u.email.toLowerCase() === trimmedEmail.toLowerCase()
      );
      
      if (nameExists) {
        alert("A user with this name already exists. Please choose a different name.");
        return;
      }
      
      if (emailExists) {
        alert("A user with this email already exists. Please use a different email.");
        return;
      }

      // 🧾 Register new user
      const newUser = { 
        name: trimmedName, 
        email: trimmedEmail, 
        role, 
        password: trimmedPassword 
      };
      setUsers([...users, newUser]);
      setCurrentUser(newUser);
      alert(`User "${trimmedName}" registered successfully as a ${role}!`);

      setName("");
      setEmail("");
      setPassword("");

      // ⭐ Redirect based on role
      navigate(
        role === "Borrower"
          ? "/borrower"
          : role === "Lender"
          ? "/lender"
          : role === "Admin"
          ? "/admin"
          : "/analyst"
      );
    } 
    
    else {
      // ✅ LOGIN LOGIC
      const user = users.find(
        (u) =>
          u.name.toLowerCase() === trimmedName.toLowerCase() &&
          u.password === trimmedPassword
      );

      if (user) {
        setCurrentUser(user);
        alert(`Welcome ${user.name} (${user.role})!`);
        setName("");
        setPassword("");

        // ⭐ Redirect based on role
        navigate(
          user.role === "Borrower"
            ? "/borrower"
            : user.role === "Lender"
            ? "/lender"
            : user.role === "Admin"
            ? "/admin"
            : "/analyst"
        );
      } else {
        alert("User not found or wrong credentials (Name and Password mismatch).");
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">{isRegister ? "Register" : "Login"}</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              className="login-input"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {isRegister && (
            <div className="form-group">
              <input
                className="login-input"
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <input
              className="login-input"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            {isRegister ? (
              // Role selection for registration
              <select
                className="login-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Borrower">Borrower</option>
                <option value="Lender">Lender</option>
                <option value="Admin">Admin</option>
                <option value="Analyst">Analyst</option>
              </select>
            ) : (
              <p className="login-info-text">
                Logging in will determine your role automatically.
              </p>
            )}
          </div>

          <button type="submit" className="login-button">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {!hideSwitch && (
  <button
    type="button"
    className="switch-button"
    onClick={() => setIsRegister(!isRegister)}
  >
    {isRegister
      ? "Already have an account? Login"
      : "No account? Register"}
  </button>
)}

      </div>
    </div>
  );
}
