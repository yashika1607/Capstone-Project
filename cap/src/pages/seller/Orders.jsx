import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-hot-toast";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const { axios } = useContext(AppContext);

  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [paidFilter, setPaidFilter] = useState("All");
  const [sortBy, setSortBy] = useState("latest");

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/seller");

      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const uniqueStatuses = useMemo(() => {
    const set = new Set();
    orders.forEach((o) => set.add(o.status || "Order Placed"));
    return Array.from(set);
  }, [orders]);

  const filteredOrders = useMemo(() => {
    let list = [...orders];

    if (statusFilter !== "All") {
      list = list.filter((o) => (o.status || "Order Placed") === statusFilter);
    }

    if (paymentFilter !== "All") {
      list = list.filter((o) => o.paymentType === paymentFilter);
    }

    if (paidFilter === "Paid") {
      list = list.filter((o) => o.isPaid);
    } else if (paidFilter === "Pending") {
      list = list.filter((o) => !o.isPaid);
    }

    if (sortBy === "latest") {
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
    } else if (sortBy === "oldest") {
      list.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime()
      );
    } else if (sortBy === "amount_high") {
      list.sort((a, b) => (b.amount || 0) - (a.amount || 0));
    } else if (sortBy === "amount_low") {
      list.sort((a, b) => (a.amount || 0) - (b.amount || 0));
    }

    return list;
  }, [orders, statusFilter, paymentFilter, paidFilter, sortBy]);

  return (
    <div className="orders-container">
      <div className="orders-header-row">
        <h2 className="orders-title">Orders List</h2>

        <div className="orders-filters">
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
            <option value="All">All methods</option>
            <option value="COD">COD</option>
            <option value="Online">Online</option>
          </select>

          <select
            value={paidFilter}
            onChange={(e) => setPaidFilter(e.target.value)}
          >
            <option value="All">All payments</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="amount_high">Amount high to low</option>
            <option value="amount_low">Amount low to high</option>
          </select>
        </div>
      </div>

      {filteredOrders.map((order, index) => (
        <div key={index} className="order-card">
          <div className="order-products">
            <img
              className="product-img"
              src={`http://localhost:5000/images/${order.items[0].product.image[0]}`}
              alt="product"
            />

            <>
              {order.items.map((item, index) => (
                <div key={index} className="product-details">
                  <p className="product-name">
                    {item.product.name}

                    {item.quantity >= 2 && (
                      <span className="product-qty">
                        {" "}x {item.quantity}
                      </span>
                    )}
                  </p>
                </div>
              ))}
            </>
          </div>

          <div className="order-address">
            <p className="address-name">
              {order.address.firstName} {order.address.lastName}
            </p>

            <p>
              {order.address.street}, {order.address.city},{" "}
              {order.address.state}, {order.address.zipcode},{" "}
              {order.address.country}
            </p>
          </div>

          <p className="order-amount">
            Rs. {order.amount}
          </p>

          <div className="order-info">
            <p>Method: {order.paymentType}</p>

            <p>
              Date:{" "}
              {order.createdAt
                ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "N/A"}
            </p>

            <p>
              Payment: {order.isPaid ? "Paid" : "Pending"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;