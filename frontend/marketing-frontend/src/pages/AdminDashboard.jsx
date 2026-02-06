import { useEffect, useState } from "react";

function AdminDashboard() {

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");

    // 🔒 extra safety
    if (!adminToken) {
      window.location.href = "/admin/login";
      return;
    }

    fetch("http://localhost:8081/api/admin/leads", {
      headers: {
        Authorization: "Bearer " + adminToken
      }
    })
      .then(res => {
        if (res.status === 401 || res.status === 403) {
          window.location.href = "/admin/login";
          return;
        }
        return res.json();
      })
      .then(data => {
        setLeads(data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <h2 style={{ padding: "40px" }}>Loading leads...</h2>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>
      <p>Total Leads: {leads.length}</p>

      <table style={{ width: "100%", marginTop: "30px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {leads.map(lead => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.message}</td>
              <td>{lead.createdAt?.split("T")[0]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
