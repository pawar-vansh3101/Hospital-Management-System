import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import BookAppointment from "./pages/BookAppointment";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Layout from "./components/Layout";

function App() {
  return (
    <Routes>
      {/* Open Login page first */}
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />

      {/* Authentication Pages */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Pages with Sidebar */}
      <Route element={<Layout />}>
        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/doctors"
          element={<Doctors />}
        />

        <Route
          path="/book"
          element={<BookAppointment />}
        />

        <Route
          path="/appointments"
          element={<Appointments />}
        />
      </Route>
    </Routes>
  );
}

export default App;