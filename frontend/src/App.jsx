import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, LogOut, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Admin from './pages/Admin';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?keyword=${searchQuery}`);
    } else {
      navigate('/');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-dark">
              DRIP<span className="text-primary-500">IFY</span>
            </Link>
            <Link to="/" className="text-gray-600 hover:text-dark font-medium transition-colors hidden sm:block">
              Products
            </Link>
          </div>
          
          <div className="flex-1 max-w-lg mx-8 hidden md:block">
            <form onSubmit={handleSearch} className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-colors duration-200"
                placeholder="Search for fashion..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          <div className="flex items-center space-x-6">
            {token ? (
              <>
                {localStorage.getItem('role') === 'admin' && (
                  <Link to="/admin" className="flex items-center space-x-1 text-gray-500 hover:text-dark transition-colors">
                    <Settings className="h-5 w-5" />
                    <span className="font-medium hidden sm:block">Admin</span>
                  </Link>
                )}
                <Link to="/wishlist" className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors">
                  <Heart className="h-5 w-5" />
                  <span className="font-medium hidden sm:block">Wishlist</span>
                </Link>
                <Link to="/cart" className="flex items-center space-x-1 text-gray-500 hover:text-dark transition-colors">
                  <ShoppingBag className="h-5 w-5" />
                  <span className="font-medium hidden sm:block">Cart</span>
                </Link>
                <button onClick={handleLogout} className="flex items-center space-x-1 text-gray-500 hover:text-dark transition-colors">
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium hidden sm:block">Logout</span>
                </button>
              </>
            ) : (
              <Link to="/login" className="flex items-center space-x-1 text-gray-500 hover:text-dark transition-colors">
                <User className="h-6 w-6" />
                <span className="font-medium hidden sm:block">Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
            <Route path="/admin" element={
              <ProtectedRoute>
                {localStorage.getItem('role') === 'admin' ? <Admin /> : <div className="text-center py-20 text-2xl font-bold text-red-500">Access Denied: Admins Only</div>}
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        <footer className="bg-white border-t border-gray-200 mt-12 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Dripify. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
