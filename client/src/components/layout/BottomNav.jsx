import { NavLink } from 'react-router-dom';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import useCartStore from '../../store/cartStore';
import { Badge } from 'react-bootstrap';

const BottomNav = () => {
  const { items, openCart } = useCartStore();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav className="bottom-nav d-md-none" aria-label="Mobile navigation">
      <NavLink to="/" className="bottom-nav-item" end>
        <Home size={22} />
        <span>Home</span>
      </NavLink>

      <NavLink to="/products" className="bottom-nav-item">
        <Search size={22} />
        <span>Browse</span>
      </NavLink>

      <button
        className="bottom-nav-item border-0 bg-transparent"
        onClick={openCart}
        aria-label={`Cart — ${itemCount} items`}
        style={{ position: 'relative' }}
      >
        <ShoppingBag size={22} />
        {itemCount > 0 && (
          <Badge
            bg="danger"
            pill
            style={{ position: 'absolute', top: 6, right: '20%', fontSize: '0.55rem' }}
          >
            {itemCount}
          </Badge>
        )}
        <span>Cart</span>
      </button>

      <NavLink to="/account" className="bottom-nav-item">
        <User size={22} />
        <span>Account</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
