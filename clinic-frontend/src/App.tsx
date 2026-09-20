import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Sidebar } from "./components/Sidebar";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/patient/Dashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import History from "./pages/patient/History";
import Profile from "./pages/patient/Profile";
import DoctorDashboard from "./pages/doctor/Dashboard";
import DoctorSchedule from "./pages/doctor/Schedule";
import DoctorPatients from "./pages/doctor/Patients";
import ReceptionistBookAppointment from "./pages/receptionist/BookAppointment";
import ReceptionistBilling from './pages/receptionist/Billing';
import PatientBilling from './pages/patient/Billing';
import AdminDashboard from './pages/admin/Dashboard';
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Layout wrapper for authenticated pages
function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <DashboardLayout>
                    <AdminDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Patient Routes */}
            <Route
              path="/patient"
              element={
                <ProtectedRoute allowedRoles={['Patient']}>
                  <DashboardLayout>
                    <PatientDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/book"
              element={
                <ProtectedRoute allowedRoles={['Patient']}>
                  <DashboardLayout>
                    <BookAppointment />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/history"
              element={
                <ProtectedRoute allowedRoles={['Patient']}>
                  <DashboardLayout>
                    <History />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/patient/profile"
              element={
                <ProtectedRoute allowedRoles={['Patient']}>
                  <DashboardLayout>
                    <Profile />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Doctor Routes */}
            <Route
              path="/doctor"
              element={
                <ProtectedRoute allowedRoles={['Doctor', 'Receptionist', 'Admin']}>
                  <DashboardLayout>
                    <DoctorDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/schedule"
              element={
                <ProtectedRoute allowedRoles={['Doctor', 'Receptionist', 'Admin']}>
                  <DashboardLayout>
                    <DoctorSchedule />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctor/patients"
              element={
                <ProtectedRoute allowedRoles={['Doctor', 'Receptionist', 'Admin']}>
                  <DashboardLayout>
                    <DoctorPatients />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Receptionist Routes */}
            <Route
              path="/receptionist/book"
              element={
                <ProtectedRoute allowedRoles={['Receptionist', 'Admin']}>
                  <DashboardLayout>
                    <ReceptionistBookAppointment />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
            <Route path="/receptionist/billing" element={<ProtectedRoute allowedRoles={['Receptionist', 'Admin']}><DashboardLayout><ReceptionistBilling /></DashboardLayout></ProtectedRoute>} />
            <Route path="/patient/billing" element={<ProtectedRoute allowedRoles={['Patient']}><DashboardLayout><PatientBilling /></DashboardLayout></ProtectedRoute>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
