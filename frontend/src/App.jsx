import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import TenantDashboard from "./pages/TenantDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import RoomListingsPage from "./pages/RoomListingsPage";
import RoomDetailsPage from "./pages/RoomDetailsPage";
import TenantProfilePage from "./pages/TenantProfilePage";
import OwnerListingFormPage from "./pages/OwnerListingFormPage";
import ChatPage from "./pages/ChatPage";
import AdminDashboard from "./pages/AdminDashboard";
import { getStoredUserRole } from "./services/api";

function DashboardRoute({ role, element }) {
  const userRole = getStoredUserRole();

  if (!userRole) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== role) {
    return <Navigate to={userRole === "owner" ? "/owner/dashboard" : "/tenant/dashboard"} replace />;
  }

  return element;
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="rooms" element={<RoomListingsPage />} />
        <Route path="rooms/:roomId" element={<RoomDetailsPage />} />
        <Route path="tenant/dashboard" element={<DashboardRoute role="tenant" element={<TenantDashboard />} />} />
        <Route path="owner/dashboard" element={<DashboardRoute role="owner" element={<OwnerDashboard />} />} />
        <Route path="tenant/profile" element={<TenantProfilePage />} />
        <Route path="owner/listing" element={<OwnerListingFormPage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="admin" element={<AdminDashboard />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;