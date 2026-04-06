import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({});

  const fetchStats = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/stats");
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <h3>Total Users: {stats.total_users}</h3>
      <h3>Total Visitors: {stats.total_visitors}</h3>

      <br />

      <button onClick={() => navigate("/users")}>
        Manage Users
      </button>

      <br /><br />

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Admin;