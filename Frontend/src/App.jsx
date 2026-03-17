import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* Auth */
import Login from "./components/Login";
import Register from "./components/Register";

/* Public */
import Home from "./Pages/Home";

/* User */
import ComplaintForm from "./Pages/ComplaintForm";
import ComplaintList from "./Pages/ComplaintList";
import ComplaintDetails from "./Pages/ComplaintDetails";
import UpdateProfile from "./Pages/UpdateProfile";
import UserDashboard from "./Pages/UserDashboard";

/* Admin */
import AdminDashboard from "./Admin/AdminDashboard";

function App() {

  const role = localStorage.getItem("role");

  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER ROUTES */}
        <Route
          path="/user-dashboard"
          element={
            role === "ROLE_USER"
              ? <UserDashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/complaint/new"
          element={
            role === "ROLE_USER"
              ? <ComplaintForm />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/history"
          element={
            role === "ROLE_USER"
              ? <ComplaintList />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/complaint/:id"
          element={
            role === "ROLE_USER"
              ? <ComplaintDetails />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/profile"
          element={
            role === "ROLE_USER"
              ? <UpdateProfile />
              : <Navigate to="/login" />
          }
        />

        {/* ADMIN ROUTE */}
                <Route path="/admin-dashboard" element={<AdminDashboard/>} />


        {/* UNKNOWN ROUTE */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;