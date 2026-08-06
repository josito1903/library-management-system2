import React from "react";

const AdminBorrows = () => {
  return (
    <div className="container">

      <h1>📋 Borrow Records</h1>

      <table className="table">

        <thead>

          <tr>

            <th>Student</th>

            <th>Book</th>

            <th>Borrow Date</th>

            <th>Return Date</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          <tr>

            <td>No Borrow Records</td>

          </tr>

        </tbody>

      </table>

    </div>
  );
};

export default AdminBorrows;