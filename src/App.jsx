import { lazy, Suspense } from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import Analytics from "./components/Analytics";
import HomePage from "./pages/HomePage";
import GuestRoute from "./components/GuestRoute";
import ProtectedRoute from "./components/ProtectedRoute";

// Keep the homepage bundle lean. Account and client-portal screens are loaded
// only when a visitor navigates to those routes.
const RepairServices = lazy(() => import("./pages/RepairServices"));
const ComputerRepair = lazy(() => import("./pages/ComputerRepair"));
const MobilePhoneRepair = lazy(() => import("./pages/MobilePhoneRepair"));
const ServicePolicy = lazy(() => import("./pages/ServicePolicy"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ClientLayout = lazy(() => import("./pages/client/ClientLayout"));
const ClientDashboard = lazy(() => import("./pages/client/ClientDashboard"));
const ClientProfile = lazy(() => import("./pages/client/ClientProfile"));
const ClientProjects = lazy(() => import("./pages/client/ClientProjects"));
const ClientProjectDetail = lazy(() => import("./pages/client/ClientProjectDetail"));
const ClientTickets = lazy(() => import("./pages/client/ClientTickets"));
const ClientTicketNew = lazy(() => import("./pages/client/ClientTicketNew"));
const ClientTicketDetail = lazy(() => import("./pages/client/ClientTicketDetail"));
const ClientNotifications = lazy(() => import("./pages/client/ClientNotifications"));
const ClientFiles = lazy(() => import("./pages/client/ClientFiles"));
const ClientMessages = lazy(() => import("./pages/client/ClientMessages"));

function RouteLoading() {
  return (
    <div className="grid min-h-[45vh] place-items-center bg-[#05020a] px-5 text-sm text-cyan-100" role="status" aria-live="polite">
      Loading CypherTech…
    </div>
  );
}

export default function App() {
  return (
    <>
      <Analytics />
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/repair" element={<RepairServices />} />
          <Route path="/services/computer-repair" element={<ComputerRepair />} />
          <Route path="/services/mobile-phone-repair" element={<MobilePhoneRepair />} />
          <Route path="/service-policy" element={<ServicePolicy />} />
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
          <Route path="/client" element={<ProtectedRoute><ClientLayout /></ProtectedRoute>}>
            <Route index element={<ClientDashboard />} />
            <Route path="projects" element={<ClientProjects />} />
            <Route path="projects/:projectId" element={<ClientProjectDetail />} />
            <Route path="tickets" element={<ClientTickets />} />
            <Route path="tickets/new" element={<ClientTicketNew />} />
            <Route path="tickets/:ticketId" element={<ClientTicketDetail />} />
            <Route path="messages" element={<ClientMessages />} />
            <Route path="notifications" element={<ClientNotifications />} />
            <Route path="files" element={<ClientFiles />} />
            <Route path="profile" element={<ClientProfile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
