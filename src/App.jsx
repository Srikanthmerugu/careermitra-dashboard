import { Routes, Route } from 'react-router-dom';
import { AuthProvider, ProtectedRoute } from './components/Auth/AuthContext';
import LoginPage from './pages/Auth/LoginPage';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css';
import AllJobSources from './pages/DashboardPages/AllJobSources';
// import JobPosts from './pages/DashboardPages/AllJobPosts';
import CreateJobSource from './pages/DashboardPages/CreateJobSource';
import DashboardHome from './pages/DashboardPages/DashboardHome';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import UserData from './pages/DashboardPages/UserData';
import ScrollToTop from './ScrollToTop';
import ApplicationCout from './pages/DashboardPages/ApplicationCout';
import JobPosts from './pages/DashboardPages/AllJobPosts/AllJobPosts';

function App() {
  return (
    <AuthProvider>
      {/* Toast container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        className="mt-3"
      />
{/* Scroll to top listener should be outside of Routes */}
      <ScrollToTop />

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        {/* Main dashboard route with nested routes */}
        <Route path="/*" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }>
          {/* Nested routes that will render in the Dashboard's Outlet */}
          <Route path="all-job-sources" element={<AllJobSources />} />
          <Route path="all-job-posts" element={<JobPosts />} />
          <Route path="create-job-source" element={<CreateJobSource />} />
          <Route path="user-data" element={<UserData />} />
          <Route path="application-cout" element={<ApplicationCout />} />
          
          {/* Default dashboard route */}
<Route index element={<DashboardHome />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;