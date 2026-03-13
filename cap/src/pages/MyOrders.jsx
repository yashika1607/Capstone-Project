import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import "./MyOrders.css";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const { axios, user } = useContext(AppContext);

  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [sortBy, setSortBy] = useState("latest");

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/user");

      if (data.success) {
        setMyOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  // Get unique order statuses
  const uniqueStatuses = useMemo(() => {
    const set = new Set();
    myOrders.forEach((o) => set.add(o.status || "Order Placed"));
    return Array.from(set);
  }, [myOrders]);

  // Filtering logic
  const filteredOrders = useMemo(() => {
    let list = [...myOrders];

    if (statusFilter !== "All") {
      list = list.filter((o) => (o.status || "Order Placed") === statusFilter);
    }

    if (paymentFilter !== "All") {
      list = list.filter((o) => o.paymentType === paymentFilter);
    }

    if (sortBy === "latest") {
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
    }

    if (sortBy === "oldest") {
      list.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime()
      );
    }

    return list;
  }, [myOrders, statusFilter, paymentFilter, sortBy]);

  // Order statistics
  const totals = useMemo(() => {
    const totalOrders = myOrders.length;

    const totalAmount = myOrders.reduce(
      (sum, o) => sum + (o.amount || 0),
      0
    );

    const pendingCod = myOrders
      .filter((o) => o.paymentType === "COD" && !o.isPaid)
      .reduce((sum, o) => sum + (o.amount || 0), 0);

    return { totalOrders, totalAmount, pendingCod };
  }, [myOrders]);

  return (
    <div className="myorders-wrapper">

      <div className="myorders-header-row">

        <div>
          <p className="myorders-heading">My Orders</p>
          <p className="myorders-subtitle">
            Track your fertilizer and input deliveries in one place.
          </p>
        </div>

        <div className="myorders-filters">

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All statuses</option>

            {uniqueStatuses.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
          >
            <option value="All">All payments</option>
            <option value="COD">Cash on Delivery</option>
            <option value="Online">Online Payment</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
          </select>

        </div>
      </div>

      {/* Statistics */}
      <div className="myorders-stats">

        <div className="myorders-stat-card">
          <span className="stat-label">Total orders</span>
          <strong className="stat-value">{totals.totalOrders}</strong>
        </div>

        <div className="myorders-stat-card">
          <span className="stat-label">Total spent</span>
          <strong className="stat-value">₹{totals.totalAmount}</strong>
        </div>

        <div className="myorders-stat-card">
          <span className="stat-label">Pending COD</span>
          <strong className="stat-value">₹{totals.pendingCod}</strong>
        </div>

      </div>

      {filteredOrders.map((order, index) => (

        <div key={index} className="order-container">

          <p className="order-header">

            <span>Order ID: {order._id}</span>

            <span>
              Payment: 
              <strong>
                {order.paymentType === "Online"
                  ? " Online Payment"
                  : " Cash On Delivery"}
              </strong>
            </span>

            <span>Total Amount: Rs.{order.amount}</span>

          </p>

          {order.items.map((item, index) => (

            <div
              key={index}
              className={`order-item ${
                order.items.length !== index + 1 ? "border-bottom" : ""
              }`}
            >

              <div className="order-product">

                <div className="order-image-container">
                  <img
                    src={`http://localhost:5000/images/${item.product.image[0]}`}
                    alt={item.product.name}
                    className="order-image"
                  />
                </div>

                <div className="order-product-details">
                  <h2 className="product-title">
                    {item.product.name}
                  </h2>

                  <p>{item.product.category}</p>

                  <p>Weight: {item.product.quantity || "N/A"}</p>

                </div>

              </div>

              <div className="order-info">

                <p>Quantity: {item.quantity || "1"}</p>

                <p>Status: {order.status || "Order Placed"}</p>

                <p>
                  Date: {new Date(order.createdAt).toLocaleString()}
                </p>

              </div>

              <p className="order-amount">
                Amount: Rs.
                {item.product.offerPrice * item.quantity}
              </p>

            </div>

          ))}

        </div>

      ))}

    </div>
  );
};

export default MyOrders;
