import { useEffect, useState } from "react";
import { getData, removeData } from "../http";
import "./ViewUsers.css";

async function deleteUser(email) {
  try {
    await removeData(email);
    fetchUsers();
  } catch (err) {
    console.log("Error deleting user:", err);
  }
}

export default function ViewUsers() {
  const [users, setUsers] = useState([]);

  async function fetchUsers() {
    try {
      const users = await getData();
      setUsers(users);
    } catch (err) {
      console.log("Error fetching users:", err);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <h2>Users Data</h2>
      <div className="table-container">
        <table className="user-table">
          <thead className="thead">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Contact</th>
              <th>Amount Paid</th>
              <th>Admin</th>
            </tr>
          </thead>
          <tbody className="table-body">
            {users.map((user) => (
              <tr key={user.email}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>{user.contact}</td>
                <td>{user.amount}</td>
                <td>{user.admin ? "Yes" : "No"}</td>
                <td>
                  {!user.admin && (
                    <button
                      className="delete-btn"
                      onClick={() => deleteUser(user.email)}
                    >
                      Delete{" "}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
