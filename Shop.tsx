
import React, { useState, useMemo } from 'react';
import type { Product } from '../types';

const initialProducts: Product[] = [
  { id: 1, name: 'Premium Air Filter', price: 25.00, image: 'https://picsum.photos/id/10/400/300' },
  { id: 2, name: 'Ceramic Brake Pads', price: 75.50, image: 'https://picsum.photos/id/20/400/300' },
  { id: 3, name: 'Synthetic Engine Oil', price: 45.00, image: 'https://picsum.photos/id/30/400/300' },
  { id: 4, name: 'Iridium Spark Plug', price: 15.25, image: 'https://picsum.photos/id/40/400/300' },
  { id: 5, name: 'All-Season Wiper Blade', price: 18.00, image: 'https://picsum.photos/id/50/400/300' },
  { id: 6, name: 'Car Battery (70Ah)', price: 120.00, image: 'https://picsum.photos/id/60/400/300' },
  { id: 7, name: 'Headlight Bulb', price: 12.00, image: 'https://picsum.photos/id/70/400/300' },
  { id: 8, name: 'Tire Pressure Gauge', price: 9.99, image: 'https://picsum.photos/id/80/400/300' },
];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity" />
        <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
            <p className="text-2xl font-semibold text-amber-600">${product.price.toFixed(2)}</p>
        </div>
         <button className="w-full bg-gray-800 text-white font-bold py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Add to Cart
        </button>
    </div>
);


const Shop: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return initialProducts;
    return initialProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <section id="shop" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900">Shop Auto Parts & Accessories</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Find high-quality parts to keep your vehicle in top condition.
          </p>
        </div>
        <div className="mb-8 max-w-lg mx-auto">
          <input
            type="text"
            id="searchBar"
            placeholder="Search for parts like 'brake pads' or 'engine oil'..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3 text-lg border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 && (
            <p className="text-center text-gray-500 text-xl mt-8">No products found matching your search.</p>
        )}
      </div>
    </section>
  );
};

export default Shop;
