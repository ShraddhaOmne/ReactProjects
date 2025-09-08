import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/Login.tsx";
import PlaceOrderPage from "./pages/PlaceOrder.tsx";
import OrderBookPage from "./pages/OrderBook.tsx";
import Navbar from "./pages/NavBar.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login page without Navbar */}
        <Route path="/" element={<LoginPage />} />

        {/* Pages with Navbar */}
        <Route
          path="/place-order"
          element={
            <>
              <Navbar />
              <PlaceOrderPage />
            </>
          }
        />
        <Route
          path="/order-book"
          element={
            <>
              <Navbar />
              <OrderBookPage />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
