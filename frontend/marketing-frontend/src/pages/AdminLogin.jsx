import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const [admin, setAdmin] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const login = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8081/api/auth/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(admin)
    });

    if (!res.ok) {
      alert("Invalid admin credentials");
      return;
    }

    // ✅ No token, no localStorage
    navigate("/admin/dashboard");
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>Admin Login</h2>

        <form onSubmit={login}>
          <input
            name="username"
            placeholder="Admin Username"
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
      </div>
    </div>
  );
}

export default AdminLogin;



// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
//
// function AdminLogin() {
//
//   const [admin, setAdmin] = useState({
//     username: "",
//     password: ""
//   });
//
//   const navigate = useNavigate();
//
//   const handleChange = (e) => {
//     setAdmin({ ...admin, [e.target.name]: e.target.value });
//   };
//
//   const login = async (e) => {
//     e.preventDefault();
//
//     const res = await fetch("http://localhost:8081/api/auth/admin/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(admin)
//     });
//
//     if (!res.ok) {
//       alert("Invalid admin credentials");
//       return;
//     }
//
//     const token = await res.text();
//
//     // 🔥 store ADMIN token
//     localStorage.setItem("adminToken", token);
//
//     navigate("/admin/dashboard");
//   };
//
//   return (
//     <form onSubmit={login}>
//       <h2>Admin Login</h2>
//
//       <input
//         name="username"
//         placeholder="Admin Username"
//         onChange={handleChange}
//         required
//       />
//
//       <input
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={handleChange}
//         required
//       />
//
//       <button type="submit">Login</button>
//     </form>
//   );
// }
//
// export default AdminLogin;

