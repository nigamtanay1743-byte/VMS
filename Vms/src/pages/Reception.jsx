import { useNavigate } from "react-router-dom";

function Reception() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Reception Dashboard</h2>

      <button onClick={() => navigate("/visitors")}>
        Manage Visitors
      </button>

      <br /><br />

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Reception;