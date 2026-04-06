// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import EditProfile from "./pages/EditProfile";
import Templates from "./pages/Templates"; 
import Preview from "./pages/Preview";     
import Editor from "./pages/Editor";       
import SavedPortfolios from "./pages/SavedPortfolios";   
import PublicPortfolio from "./pages/PublicPortfolio";   

// ✅ New admin components
import AdminDashboard from "./components/AdminDashboard";
import UserManagement from "./components/UserManagement";
import TemplateManagement from "./components/TemplateManagement";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* User routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/edit-profile" element={<EditProfile />} />

        {/* Template routes */}
        <Route path="/preview/:templateName" element={<Preview />} />   
        <Route path="/editor/:templateName" element={<Editor />} />          

        {/* Saved portfolios */}
        <Route path="/saved-portfolios" element={<SavedPortfolios />} />

        {/* Public portfolio view */}
        <Route path="/portfolio/:slug" element={<PublicPortfolio />} />

        {/* ✅ Admin routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/templates" element={<TemplateManagement />} />

        {/* Catch-all */}
        <Route
          path="*"
          element={<h2 style={{ textAlign: "center" }}>Page Not Found</h2>}
        />
      </Routes>
    </Router>
  );
}

export default App;