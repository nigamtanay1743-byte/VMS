import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
      alert("Error fetching users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const addUser = async () => {
    if (!username || !role) {
      alert("Enter username and role");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          role,
          password: "123"
        })
      });

      if (res.ok) {
        setUsername("");
        setRole("");
        fetchUsers();
      } else {
        alert("Error adding user");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  // ✅ FIXED: function OUTSIDE return
  const deleteUser = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/users/${id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        fetchUsers();
      } else {
        alert("Error deleting user");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Users</h2>

      {/* Add User */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role (Admin/Receptionist)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button onClick={addUser}>Add User</button>
      </div>

      {/* Users List */}
      {users.map((user) => (
        <div key={user.id} style={{ marginBottom: "10px" }}>
          <strong>{user.username}</strong> - {user.role}

          <button
            onClick={() => deleteUser(user.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Users;