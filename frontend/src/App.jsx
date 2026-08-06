import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import BookForm from "./pages/BookForm";
import MyBorrows from "./pages/MyBorrows";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";

import AdminPanel from "./pages/AdminPanel";
import AdminUsers from "./pages/AdminUsers";
import AdminBooks from "./pages/AdminBooks";
import AdminBorrows from "./pages/AdminBorrows";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/books" element={<Books />} />

          <Route path="/books/:id" element={<BookDetail />} />

          <Route path="/books/add" element={<BookForm />} />

          <Route path="/books/edit/:id" element={<BookForm />} />

          <Route path="/my-borrows" element={<MyBorrows />} />

          <Route path="/notifications" element={<Notifications />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/admin" element={<AdminPanel />} />

          <Route path="/admin/users" element={<AdminUsers />} />

          <Route path="/admin/books" element={<AdminBooks />} />

          <Route path="/admin/borrows" element={<AdminBorrows />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;