import { Routes, Route } from 'react-router-dom';
import AppNavbar from './components/layout/Navbar';
import BottomNav from './components/layout/BottomNav';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Account Pages & Protected Route
import ProtectedRoute from './components/ui/ProtectedRoute';
import AdminRoute from './components/ui/AdminRoute';
import AccountPage from './pages/account/AccountPage';
import OrderHistoryPage from './pages/account/OrderHistoryPage';
import WishlistPage from './pages/account/WishlistPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/success" element={<OrderSuccessPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected Account Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/account" element={<AccountPage />}>
              <Route index element={<OrderHistoryPage />} />
              <Route path="orders" element={<OrderHistoryPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
            </Route>
          </Route>

          {/* Admin Route */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Routes>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}

export default App;
