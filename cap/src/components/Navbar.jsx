import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    searchQuery,
    setSearchQuery,
    cartCount,
    axios,
  } = useAppContext();

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        setUser(null);
        navigate("/");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery, navigate]);

  return (
    <header className="nav-wrapper">
      <nav className="nav-inner">
        {/* Brand */}
        <Link to="/" className="nav-logo">
          🌾 Maatisakha
        </Link>

        {/* Desktop Menu */}
        <div className="nav-links desktop-only">
          {/* DROPDOWN */}
          <select
            className="nav-dropdown"
            value={location.pathname.startsWith("/seller") ? "seller" : "home"}
            onChange={(e) => {
              if (e.target.value === "home") navigate("/");
              if (e.target.value === "seller") navigate("/seller");
            }}
          >
            <option value="home">Home</option>
            <option value="seller">Seller Panel</option>
          </select>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            Products
          </NavLink>
          <NavLink
            to="/AboutUs"
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/weather"
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            Weather
          </NavLink>
          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            Blogs
          </NavLink>

          {/* Search */}
          <div className="nav-search">
            <input
              type="text"
              placeholder="Search fertilizers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="nav-search-clear"
                onClick={() => setSearchQuery("")}
              >
                ×
              </button>
            )}
            <span>🔍</span>
          </div>

          {/* Cart */}
          <div className="nav-cart" onClick={() => navigate("/cart")}>
            🛒
            <span>{cartCount()}</span>
          </div>

          {/* Profile */}
          {user ? (
            <div className="nav-profile">
              <img src={assets.profile_icon} alt="profile" />
              <ul>
                <li onClick={() => navigate("/my-orders")}>My Orders</li>
                <li onClick={logout}>Logout</li>
              </ul>
            </div>
          ) : (
            <button
              className="nav-login"
              onClick={() => {
                setOpen(false);
                setShowUserLogin(true);
              }}
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="mobile-only nav-mobile-icons">
          <div className="nav-cart" onClick={() => navigate("/cart")}>
            🛒
            <span>{cartCount()}</span>
          </div>
          <button className="menu-btn" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </nav>

        {/* Mobile Menu */}
        <div className={`nav-mobile-menu ${open ? "show" : ""}`}>
          {/* DROPDOWN MOBILE */}
          <select
            className="nav-dropdown"
            value={location.pathname.startsWith("/seller") ? "seller" : "home"}
            onChange={(e) => {
              setOpen(false);
              if (e.target.value === "home") navigate("/");
              if (e.target.value === "seller") navigate("/seller");
            }}
          >
            <option value="home">Home</option>
            <option value="seller">Seller Page</option>
          </select>

          <NavLink
            onClick={() => setOpen(false)}
            to="/products"
            className={({ isActive }) =>
              `nav-mobile-link ${isActive ? "nav-mobile-link-active" : ""}`
            }
          >
            Products
          </NavLink>
          <NavLink
            onClick={() => setOpen(false)}
            to="/AboutUs"
            className={({ isActive }) =>
              `nav-mobile-link ${isActive ? "nav-mobile-link-active" : ""}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            onClick={() => setOpen(false)}
            to="/blogs"
            className={({ isActive }) =>
              `nav-mobile-link ${isActive ? "nav-mobile-link-active" : ""}`
            }
          >
            Blogs
          </NavLink>
          <NavLink
            onClick={() => setOpen(false)}
            to="/weather"
            className={({ isActive }) =>
              `nav-mobile-link ${isActive ? "nav-mobile-link-active" : ""}`
            }
          >
            Weather
          </NavLink>

        {user ? (
          <>
            <span onClick={() => navigate("/my-orders")}>My Orders</span>
            <span onClick={logout}>Logout</span>
          </>
        ) : (
          <button
            className="nav-login"
            onClick={() => {
              setOpen(false);
              setShowUserLogin(true);
            }}
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
