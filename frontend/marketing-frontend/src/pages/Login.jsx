import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const login = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8081/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });

    if (!res.ok) {
      alert("Invalid credentials");
      return;
    }

    navigate("/");
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>User Login</h2>

        <form onSubmit={login}>
          <input
            name="email"
            type="email"
            placeholder="Email"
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

          <button type="submit">Login</button>
        </form>

        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
//
// function Login() {
//
//   const [user, setUser] = useState({
//     email: "",
//     password: ""
//   });
//
//   const navigate = useNavigate();
//
//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };
//
//   const login = async (e) => {
//     e.preventDefault();
//
//     try {
//       const res = await fetch("http://localhost:8081/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(user)
//       });
//
//       if (!res.ok) {
//         alert("Invalid credentials");
//         return;
//       }
//
//       const token = await res.text();
// //       localStorage.setItem("token", token);
//
//       navigate("/"); // redirect after login
//     } catch (err) {
//       console.error(err);
//       alert("Login failed");
//     }
//   };
//
//
//   return (
//     <section className="contact">
//       <h2>User Login</h2>
//
//       <form onSubmit={login}>
//         <input
//           name="email"
//           type="email"
//           placeholder="Email"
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
//         <button className="btn">Login</button>
//       </form>
//
//       <p style={{ marginTop: "15px" }}>
//         Don’t have an account? <Link to="/signup">Sign up</Link>
//       </p>
//     </section>
//   );
// }
//
// export default Login;
