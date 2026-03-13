import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import "./SellerLayout.css";

const SellerLayout = () => {
  const { setIsSeller, axios, navigate, products } = useAppContext();
  const location = useLocation();

  // Dashboard only when exactly /seller (no query params)
  const isDashboard =
    location.pathname === "/seller" && location.search === "";

  const [stats, setStats] = useState({
    totalProducts: 0,
    inStock: 0,
    totalOrders: 0,
    revenue: 0,
  });

  const sidebarLinks = [
    {
      name: "Add Product",
      path: "/seller/add-product", // FIXED
      icon: assets.add_icon,
    },
    {
      name: "Product List",
      path: "/seller/product-list",
      icon: assets.product_list_icon,
    },
    {
      name: "Orders",
      path: "/seller/orders",
      icon: assets.order_icon,
    },
  ];

  useEffect(() => {
    const computeProductStats = () => {
      const totalProducts = products.length;
      const inStock = products.filter((p) => p.inStock).length;
      setStats((prev) => ({ ...prev, totalProducts, inStock }));
    };

    const fetchOrderStats = async () => {
      try {
        const { data } = await axios.get("/api/order/seller");
        if (data.success) {
          const totalOrders = data.orders.length;
          const revenue = data.orders.reduce(
            (sum, order) => sum + (order.amount || 0),
            0
          );
          setStats((prev) => ({ ...prev, totalOrders, revenue }));
        }
      } catch (error) {
        toast.error("Failed to load order stats");
      }
    };

    computeProductStats();
    fetchOrderStats();
  }, [products, axios]);

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/seller/logout");
      if (data.success) {
        setIsSeller(false);
        toast.success("Logged out successfully");
        navigate("/");
      }
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="seller-container">
      {/* ================= HEADER ================= */}
      <header className="seller-header">
        <Link to="/" className="seller-logo">
          🌱 <span>Maatisakha</span>
        </Link>

        <div className="seller-header-right">
          <span className="admin-badge">Admin Panel</span>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      {/* ================= BODY ================= */}
      <div className="seller-body">
        {/* Show Sidebar ONLY when not dashboard */}
        {!isDashboard && (
          <aside className="seller-sidebar">
            <div className="sidebar-title">Menu</div>

            {sidebarLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-item ${isActive ? "active" : ""}`
                }
              >
                <img src={item.icon} alt="" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </aside>
        )}

        {/* ================= MAIN ================= */}
        <main className="seller-main">
          {isDashboard ? (
            <div className="dashboard">
              {/* Banner */}
              <div className="dashboard-banner">
                <h1>Welcome Back 👋</h1>
                <p>Manage your products and orders efficiently.</p>
              </div>

              {/* Stats row */}
              <div className="dashboard-stats">
                <div className="dashboard-stat-card">
                  <span className="stat-label">Products</span>
                  <strong className="stat-value">
                    {stats.totalProducts}
                  </strong>
                  <span className="stat-sub">
                    {stats.inStock} in stock
                  </span>
                </div>
                <div className="dashboard-stat-card">
                  <span className="stat-label">Orders</span>
                  <strong className="stat-value">
                    {stats.totalOrders}
                  </strong>
                  <span className="stat-sub">Total received</span>
                </div>
                <div className="dashboard-stat-card">
                  <span className="stat-label">Revenue</span>
                  <strong className="stat-value">
                    ₹{stats.revenue}
                  </strong>
                  <span className="stat-sub">All time</span>
                </div>
              </div>

              {/* Vertical Cards */}
              <div className="dashboard-cards">
                {sidebarLinks.map((item) => (
                  <div
                    key={item.name}
                    className="dashboard-card"
                    onClick={() => navigate(item.path)}
                  >
                    <img src={item.icon} alt="" />
                    <div>
                      <h3>{item.name}</h3>
                      <p>Manage {item.name.toLowerCase()} section</p>
                    </div>
                    <span className="arrow">→</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
