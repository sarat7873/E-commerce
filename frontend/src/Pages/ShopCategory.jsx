
// import React, { useContext, useState } from 'react';
// import "../CSS/ShopCategory.css";
// import { ShopContext } from '../Context/ShopContext';
// import dropdown_icon from "../assets/dropdown_icon.png";
// import Item from '../Components/Item/Item';

// const ShopCategory = (props) => {
//   const { all_product } = useContext(ShopContext);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [sortType, setSortType] = useState("relevance");

//   let filteredProducts = all_product.filter(item => item.category === props.category);

//   switch (sortType) {
//     case "lowToHigh":
//       filteredProducts.sort((a, b) => a.new_price - b.new_price);
//       break;
//     case "highToLow":
//       filteredProducts.sort((a, b) => b.new_price - a.new_price);
//       break;
//     case "popularity":
//       filteredProducts.sort((a, b) => b.old_price - a.old_price); 
//       break;
//     case "newest":
//       filteredProducts.sort((a, b) => b.id - a.id); 
//       break;
//     case "relevance":
//     default:
//       filteredProducts = [...filteredProducts]; 
//       break;
//   }

//   return (
//     <div className='shop-category'>
//       <img className='shopcategory-banner' src={props.banner} alt="" />

//       <div className='shopcategory-indexSort'>
//         <p>
//           <span>Showing 1-{filteredProducts.length}</span> out of {filteredProducts.length} products
//         </p>
//         <div className='shopcategory-sort' onClick={() => setShowDropdown(!showDropdown)}>
//           Sort by <img src={dropdown_icon} alt="" height="20px" />
//           {showDropdown && (
//             <div className='shopcategory-dropdown'>
//               <button onClick={(e) => { e.preventDefault(); setSortType("relevance"); setShowDropdown(false); }}>Relevance</button>
//               <button onClick={(e) => { e.preventDefault(); setSortType("popularity"); setShowDropdown(false); }}>Popularity</button>
//               <button onClick={(e) => { e.preventDefault(); setSortType("newest"); setShowDropdown(false); }}>Newest First</button>
//               <button onClick={(e) => { e.preventDefault(); setSortType("lowToHigh"); setShowDropdown(false); }}>Price: Low to High</button>
//               <button onClick={(e) => { e.preventDefault(); setSortType("highToLow"); setShowDropdown(false); }}>Price: High to Low</button>
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="shopcategory-products">
//         {filteredProducts.map((item, i) => (
//           <Item
//             key={i}
//             id={item.id}
//             name={item.name}
//             image={item.image}
//             new_price={item.new_price}
//             old_price={item.old_price}
//           />
//         ))}
//       </div>

//       <div className="shopcategory-loadmore">Explore More</div>
//     </div>
//   );
// };

// export default ShopCategory;


import React, { useContext, useState } from 'react';
import "../CSS/ShopCategory.css";
import { ShopContext } from '../Context/ShopContext';
import dropdown_icon from "../assets/dropdown_icon.png";
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [sortType, setSortType] = useState("relevance");
  const [visibleCount, setVisibleCount] = useState(8); // Show 8 items initially

  let filteredProducts = all_product.filter(item => item.category === props.category);

  switch (sortType) {
    case "lowToHigh":
      filteredProducts.sort((a, b) => a.new_price - b.new_price);
      break;
    case "highToLow":
      filteredProducts.sort((a, b) => b.new_price - a.new_price);
      break;
    case "popularity":
      filteredProducts.sort((a, b) => b.old_price - a.old_price); // assuming old_price implies popularity
      break;
    case "newest":
      filteredProducts.sort((a, b) => b.id - a.id); // assuming higher ID = newer
      break;
    case "relevance":
    default:
      filteredProducts = [...filteredProducts]; // default order
      break;
  }

  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={props.banner} alt="" />

      <div className='shopcategory-indexSort'>
        <p>
          <span>Showing 1-{Math.min(visibleCount, filteredProducts.length)}</span> out of {filteredProducts.length} products
        </p>
        <div className='shopcategory-sort' onClick={() => setShowDropdown(!showDropdown)}>
          Sort by <img src={dropdown_icon} alt="" height="20px" />
          {showDropdown && (
            <div className='shopcategory-dropdown'>
              <button onClick={(e) => { e.preventDefault(); setSortType("relevance"); setShowDropdown(false); }}>Relevance</button>
              <button onClick={(e) => { e.preventDefault(); setSortType("popularity"); setShowDropdown(false); }}>Popularity</button>
              <button onClick={(e) => { e.preventDefault(); setSortType("newest"); setShowDropdown(false); }}>Newest First</button>
              <button onClick={(e) => { e.preventDefault(); setSortType("lowToHigh"); setShowDropdown(false); }}>Price: Low to High</button>
              <button onClick={(e) => { e.preventDefault(); setSortType("highToLow"); setShowDropdown(false); }}>Price: High to Low</button>
            </div>
          )}
        </div>
      </div>

      <div className="shopcategory-products">
        {filteredProducts.slice(0, visibleCount).map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>

      {visibleCount < filteredProducts.length && (
        <div
          className="shopcategory-loadmore"
          onClick={() => setVisibleCount((prev) => prev + 4)} 
        >
          Explore More
        </div>
      )}
    </div>
  );
};

export default ShopCategory;
