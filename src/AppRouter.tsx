
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Analyze from './pages/Analyze.jsx';
import History from './pages/History.jsx';
import Report from './pages/Report.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Footer from './components/Footer.jsx';


const HideOnRoutes = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const hide = location.pathname === '/login' || location.pathname === '/register';
  return hide ? null : children;
};


const AppRouter = () => (
  <Router>
    <AuthProvider>
      <HideOnRoutes>
        <Navbar />
      </HideOnRoutes>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        {/* L'analyse n'est accessible que via le dashboard, pas directement dans la navbar */}
        <Route path="/analyze" element={<ProtectedRoute><Analyze /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
        <Route path="/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
      <HideOnRoutes>
        <Footer />
      </HideOnRoutes>
    </AuthProvider>
  </Router>
);

export default AppRouter;
