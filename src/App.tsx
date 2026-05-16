import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import BakedGoods from './pages/BakedGoods';
import Preorder from './pages/Preorder';
import FindUs from './pages/FindUs';
import About from './pages/About';
import Layout from './components/Layout';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/baked-goods" element={<BakedGoods />} />
              <Route path="/preorder" element={<Preorder />} />
              <Route path="/find-us" element={<FindUs />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </Router>
    </CartProvider>
  );
}
