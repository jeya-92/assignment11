import React from "react";
import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Jeya", email: "jeya@gmail.com" },
  { id: 2, name: "Lakshmi", email: "lakshmi@gmail.com" },
  { id: 3, name: "Anu", email: "anu@gmail.com" },
  { id: 4, name: "Priya", email: "priya@gmail.com" },
  { id: 5, name: "Karthik", email: "karthik@gmail.com" },
];

const Users = () => {
  return (
    <div className="page users-page">
      <h1>Users List</h1>
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>
                <Link to={`/users/${user.id}`}>{user.name}</Link>
              </td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
