// src/components/AdminRoute.jsx
import { Navigate } from "react-router-dom";
//
// function AdminRoute({ children }) {
//   const adminToken = localStorage.getItem("adminToken");
//
//   if (!adminToken) {
//     return <Navigate to="/admin/login" replace />;
//   }
//
//   return children;
// }
//
//  export default AdminRoute;

function AdminRoute({ children }) {
  const adminToken = localStorage.getItem("adminToken");

  if (!adminToken) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}


 export default AdminRoute;
