import React from "react";
import { useParams, Link } from "react-router-dom";


const users = [
  { id: 1, name: "Jeya", email: "jeya@gmail.com" },
  { id: 2, name: "Lakshmi", email: "lakshmi@gmail.com" },
  { id: 3, name: "Anu", email: "anu@gmail.com" },
];

const UserDetail = () => {
  const { id } = useParams();
  const user = users.find((u) => u.id === parseInt(id));

  if (!user) return <p>User not found!</p>;

  return (
    <div className="page">
      <h2>User Details</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <Link to="/users">
        <button>Go Back</button>
      </Link>
    </div>
  );
};

export default UserDetail;
