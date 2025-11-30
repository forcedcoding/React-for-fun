import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Topbar from "./assets/Topbar";
import Midbar from "./assets/Midbar";
import Bottombar from "./assets/Bottombar";
import Catalog from "./assets/Catalog";
import Home from "./assets/Home";
import Login from "./assets/Login";
import ProtectedRoute from "./assets/ProtectedRoute";

const AppContent = () => {
  const location = useLocation();

  return (
    <>
      {/* Hide Topbar on Login page */}
      {location.pathname !== "/login" && <Topbar />}

      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/catalog"
          element={
            <ProtectedRoute>
              <Catalog />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <Midbar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <Bottombar />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;