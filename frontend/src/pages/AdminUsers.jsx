import React from "react";

const AdminUsers = () => {
  return (
    <div className="container">
      <h1>👥 Users Management</h1>

      <p>Manage all registered users.</p>

      <div className="card">
        <h3>Total Users</h3>
        <p>0</p>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>No users found</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;