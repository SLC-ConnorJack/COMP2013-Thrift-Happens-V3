import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./Components/HomePage";
import BrowsePage from "./Components/BrowsePage";
import LoginPage from "./Components/LoginPage";
import RegisterPage from "./Components/RegisterPage";
import CustomerPage from "./Components/CustomerPage";
import AdminPage from "./Components/AdminPage";
import NotAuthorizedPage from "./Components/NotAuthorizedPage";
import PageNotFound from "./Components/PageNotFound";
import PrivateRoute from "./Components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<PrivateRoute requiredRole="customer" />}>
          <Route path="/shop" element={<CustomerPage />} />
        </Route>
        <Route element={<PrivateRoute requiredRole="admin" />}>
          <Route path="/admin" element={<AdminPage />} />
        </Route>
        <Route path="/not-authorized" element={<NotAuthorizedPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  );
}

export default App;