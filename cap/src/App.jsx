import { Routes, Route, useLocation } from "react-router-dom";
import Products from "./pages/Products";
import SingleProduct from "./pages/SingleProduct";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import { useAppContext } from "./context/AppContext";
import Auth from "./modals/Auth";
import ProductCategory from "./pages/ProductCategory";
import Address from "./pages/Address";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";
import AboutUs from "./pages/AboutUs";
import Weather from "./components/weather";
import AnimatedBanner from "./components/AnimatedBanner";
import Blogs from "./pages/Blogs";
import AddBlog from "./componentsBlogs/AddBlog";
import BlogDetail from "./componentsBlogs/BlogDetail";

const App = () => {
  const location = useLocation();
  const { showUserLogin, isSeller } = useAppContext();

  const isSellerPath = location.pathname.includes("seller");
  const isBlogPath = location.pathname.startsWith("/blogs");

  return (
    <div className="app-container">
      {!isSellerPath && <Navbar />}
      {showUserLogin && <Auth />}
      <Toaster />

      <div
        className={
          isSellerPath || isBlogPath
            ? "full-width-layout"
            : "default-layout"
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/product/:category/:id" element={<SingleProduct />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-address" element={<Address />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/animatedbanner" element={<AnimatedBanner />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/add-blog" element={<AddBlog />} />

          <Route
            path="/seller"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route path="add-product" element={<AddProduct />} />
            <Route path="product-list" element={<ProductList />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </div>

      {!isSellerPath && <Footer />}
    </div>
  );
};

export default App;