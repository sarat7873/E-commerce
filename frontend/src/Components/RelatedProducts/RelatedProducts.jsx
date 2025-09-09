
import React from 'react';
import './RealatedProducts.css';
import Item from '../Item/Item';
import data_product from '../../assets/Related.js';

const RelatedProducts = ({ category }) => {
  // Filter products that belong to the same category (men, women, kids)
  const filteredProducts = data_product.filter(
    (item) => item.category?.toLowerCase() === category?.toLowerCase()
  );

  return (
    <div className='relatedproducts'>
      <h1>Related Products</h1>
      <hr />
      <div className='relatedproducts-item'>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item, i) => (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p>No related products found for {category}.</p>
        )}
      </div>
    </div>
  );
};

export default RelatedProducts;
