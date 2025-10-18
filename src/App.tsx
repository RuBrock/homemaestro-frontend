import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './presentation/components';
import { AuthProvider, useAuth } from './presentation/hooks/useAuth';
import { ThemeProvider } from './presentation/hooks/useTheme';
import { AuthPage } from './presentation/pages/Auth/AuthPage';
import { DashboardPage } from './presentation/pages/Dashboard/DashboardPage';
import { DevicesPage } from './presentation/pages/Devices/DevicesPage';
import { AutomationPage } from './presentation/pages/Automations/AutomationPage';
import { AutomationFormPage } from './presentation/pages/Automations/Form/AutomationFormPage';
import { RoomsPage } from './presentation/pages/Rooms/RoomsPage';
import { ActivityPage } from './presentation/pages/Activity/ActivityPage';
import { ProfilePage } from './presentation/pages/ProfilePage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
          <Route
            path="/auth"
            element={
              <PublicRoute>
                <AuthPage />
              </PublicRoute>
            }
          />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/devices"
            element={
              <ProtectedRoute>
                <Layout>
                  <DevicesPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/automation"
            element={
              <ProtectedRoute>
                <Layout>
                  <AutomationPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/automation/new"
            element={
              <ProtectedRoute>
                <Layout>
                  <AutomationFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/automation/edit/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <AutomationFormPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/rooms"
            element={
              <ProtectedRoute>
                <Layout>
                  <RoomsPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/activity"
            element={
              <ProtectedRoute>
                <Layout>
                  <ActivityPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Layout>
                  <ProfilePage />
                </Layout>
              </ProtectedRoute>
            }
          />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
