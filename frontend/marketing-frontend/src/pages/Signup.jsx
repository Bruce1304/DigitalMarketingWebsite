import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {

  const [user, setUser] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const signup = async (e) => {
    e.preventDefault();

    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const res = await fetch("http://localhost:8081/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: user.username,
        email: user.email,
        phone: user.phone,
        password: user.password
      })
    });

    if (!res.ok) {
      alert("Signup failed");
      return;
    }

    navigate("/login");
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>Create Account</h2>

        <form onSubmit={signup}>
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Sign Up</button>
        </form>

        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
//
// function Signup() {
//   const [user, setUser] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: ""
//   });
//
//   const navigate = useNavigate();
//
//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };
//
//   const signup = async (e) => {
//     e.preventDefault();
//
//     if (user.password !== user.confirmPassword) {
//       alert("Passwords do not match");
//       return;
//     }
//
//     console.log("🚀 SIGNUP REQUEST", user);
//
//     try {
//       const res = await fetch("http://localhost:8081/api/auth/signup", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           username: user.username,
//           email: user.email,
//           phone: user.phone,
//           password: user.password
//         })
//       });
//
//       const text = await res.text();
//       console.log("✅ BACKEND RESPONSE:", text);
//
//       if (res.ok) {
//         alert("Signup successful");
//         navigate("/login");
//       } else {
//         alert(text);
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Signup failed");
//     }
//   };
//
//   return (
//     <section className="contact">
//       <h2>User Sign Up</h2>
//
//       <form onSubmit={signup}>
//         <input
//           name="username"
//           placeholder="Username"
//           onChange={handleChange}
//           required
//         />
//
//         <input
//           name="email"
//           type="email"
//           placeholder="Email"
//           onChange={handleChange}
//           required
//         />
//
//         <input
//           name="phone"
//           placeholder="Phone"
//           onChange={handleChange}
//           required
//         />
//
//         <input
//           name="password"
//           type="password"
//           placeholder="Password"
//           onChange={handleChange}
//           required
//         />
//
//         <input
//           name="confirmPassword"
//           type="password"
//           placeholder="Confirm Password"
//           onChange={handleChange}
//           required
//         />
//
//         <button type="submit" className="btn">
//           Create Account
//         </button>
//       </form>
//
//       <p style={{ marginTop: "15px" }}>
//         Already have an account? <Link to="/login">Login</Link>
//       </p>
//     </section>
//   );
// }
//
// export default Signup;
