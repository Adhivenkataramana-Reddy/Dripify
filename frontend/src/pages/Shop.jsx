import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import api from '../services/api';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const searchParams = new URLSearchParams(location.search);
        const keyword = searchParams.get('keyword') || '';
        const res = await api.get(`/products?keyword=${keyword}`);
        if (res.data.success) {
          setProducts(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch products', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [location.search]);

  const addToCart = async (productId) => {
    try {
      await api.post('/cart', { productId, quantity: 1 });
      alert('Added to cart!');
    } catch (err) {
      if (err.response?.status === 401) {
        alert('Please login to add to cart');
      } else {
        alert('Error adding to cart');
      }
    }
  };

  const addToWishlist = async (productId) => {
    try {
      await api.post('/wishlist', { productId });
      alert('Added to wishlist!');
    } catch (err) {
      if (err.response?.status === 401) {
        alert('Please login to add to wishlist');
      } else {
        alert('Error adding to wishlist');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">New Arrivals</h1>
          <p className="mt-2 text-sm text-gray-500">Discover the latest trends in modern fashion.</p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-lg">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 xl:gap-x-8">
          {products.map((product) => (
            <div key={product._id} className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 animate-slide-up">
              <div className="w-full h-80 bg-gray-200 aspect-w-1 aspect-h-1 rounded-t-2xl overflow-hidden relative">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-center object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=No+Image' }}
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <button 
                    onClick={() => addToCart(product._id)}
                    className="p-3 bg-white text-dark rounded-full hover:bg-primary-500 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-lg"
                    title="Add to Cart"
                  >
                    <ShoppingBag size={20} />
                  </button>
                  <button 
                    onClick={() => addToWishlist(product._id)}
                    className="p-3 bg-white text-dark rounded-full hover:bg-red-500 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 shadow-lg"
                    title="Add to Wishlist"
                  >
                    <Heart size={20} />
                  </button>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-primary-600 mb-1">{product.category}</p>
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                  </div>
                  <p className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
