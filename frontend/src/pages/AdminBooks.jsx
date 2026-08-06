import React from "react";

const AdminBooks = () => {
  return (
    <div className="container">
      <h1>📚 Books Management</h1>

      <button>Add Book</button>

      <table className="table">

        <thead>

          <tr>
            <th>Book</th>
            <th>Author</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          <tr>

            <td>No Books</td>

          </tr>

        </tbody>

      </table>
    </div>
  );
};

export default AdminBooks;