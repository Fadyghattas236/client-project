/* eslint-disable no-unused-vars */
// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Home from "./pages/Home/Home";
import Kitchens from "./pages/Kitchens/Kitchens";
import Menu from "./pages/Menu/Menu";
import Contact from "./pages/Contact/Contact";
import Product from "./pages/Product/Product";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import OrderTracking from "./pages/OrderTracking/OrderTracking";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import DashboardAdmin from "./pages/DashboardAdmin/DashboardAdmin";
import DashboardChef from "./pages/DashboardChef/DashboardChef";
import DashboardUser from "./pages/DashboardUser/DashboardUser";
import Profile from "./pages/Profile/Profile";
import Orders from "./pages/Orders/Orders";
import Meals from './pages/Meals/Meals';
import Offers from './pages/Offers/Offers';
import About from './pages/About/About';
import Join from './pages/Join/Join';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-primary-cream">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/kitchens" element={<Kitchens />} />
                <Route path="/menu/:id" element={<Menu />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/menu/:kitchenId/product/:productId" element={<Product />} />
                <Route path="/tracking/:orderId?" element={<OrderTracking />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/admin" element={<DashboardAdmin />} />
                <Route path="/chef" element={<DashboardChef />} />
                <Route path="/user" element={<DashboardUser />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/user/orders" element={<Orders />} />
                <Route path="/meals" element={<Meals />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/about" element={<About />} />
                <Route path="/join" element={<Join />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;