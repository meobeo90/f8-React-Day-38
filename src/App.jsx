import { BrowserRouter as Router, Routes, Route } from "react-router";
import Counter from "@/pages/Counter";
import CountDown from "@/pages/CountDown";
import ShoppingCart from "@/pages/ShoppingCart";
import "@/App.css"
import { CartProvider } from "./contexts/CartContext";
import Header from "./components/Header";
import MainLayout from "./components/MainLayout";

export default function App() {
  return (
    <Router basename="/f8-React-Day-38">  
      <MainLayout>
        <Routes>
          <Route path="/counter" element={<Counter />} />
          <Route path="/countdown" element={<CountDown />} />
          <Route
          path="/shopping-cart"
          element={
            <CartProvider>
              <Header/>
              <ShoppingCart/>
            </CartProvider>
          }
        />
        </Routes>
      </MainLayout>
    </Router>
  );
}
