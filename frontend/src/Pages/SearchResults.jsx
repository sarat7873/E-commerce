import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import all_product from '../assets/all_product';
import './SearchResults.css';

const SearchResults = () => {
  const { search } = useLocation();
  const query = new URLSearchParams(search).get('query')?.toLowerCase() || "";

  const filteredProducts = all_product.filter(product =>
    product.name.toLowerCase().includes(query)
  );

  return (
    <div style={{ padding: "20px" }}>
      {filteredProducts.length > 0 ? (
        <div className="search-products-grid">
          {filteredProducts.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="item-link">
              <div className="item">
                <img src={product.image} alt={product.name} />
                <p>{product.name}</p>
                <div className="item-prices">
                  <div className="item-price-new">₹{product.new_price}</div>
                  <div className="item-price-old">₹{product.old_price}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className='no'>No products found.</p>
      )}
    </div>
  );
};

export default SearchResults;
