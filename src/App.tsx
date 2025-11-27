import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import InspectionDetail from './components/InspectionDetail';
import LiveInspection from './components/LiveInspection';
import ReportPreview from './components/ReportPreview';
import Success from './components/Success';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated');
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/inspection/:id"
          element={
            <PrivateRoute>
              <InspectionDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/inspection/:id/live"
          element={
            <PrivateRoute>
              <LiveInspection />
            </PrivateRoute>
          }
        />
        <Route
          path="/inspection/:id/report"
          element={
            <PrivateRoute>
              <ReportPreview />
            </PrivateRoute>
          }
        />
        <Route
          path="/inspection/:id/success"
          element={
            <PrivateRoute>
              <Success />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

