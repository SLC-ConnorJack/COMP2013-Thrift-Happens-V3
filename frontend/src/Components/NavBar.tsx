import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import logo from "../assets/images/logo.png";

export default function NavBar() {
  const { currentUser, isAuthenticated, handleLogout } = useAuth();
  return (
    <div className="NavBar">
      <Link to="/"><img src={logo} alt="Thrift Happens" width="150" /></Link>
      <Link to="/browse">Browse Inventory</Link>
      {!isAuthenticated && (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
      {currentUser?.role === "customer" && <Link to="/shop">Shop</Link>}
      {currentUser?.role === "admin" && <Link to="/admin">Inventory</Link>}
      {isAuthenticated && (
        <>
          <span>Welcome {currentUser?.username}</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
}