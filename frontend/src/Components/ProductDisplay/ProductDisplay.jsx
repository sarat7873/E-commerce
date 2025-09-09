import React, { useContext, useState } from 'react';
import './ProductDisplay.css';
import star_icon from '../../assets/star_icon.png';
import star_dull_icon from '../../assets/star_dull_icon.png';
import { ShopContext } from '../../Context/ShopContext';
import RelatedProducts from '../RelatedProducts/RelatedProducts';
import BuyNowFlow from '../BuyNowFlow/BuyNowFlow';

const ProductDisplay = ({ product }) => {
  const { addTocart } = useContext(ShopContext);
  const [mainImage, setMainImage] = useState(product?.image);
  const [selectedSize, setSelectedSize] = useState("");
  const [error, setError] = useState("");
  const [alertMsg, setAlertMsg] = useState("");
  const [showBuyNow, setShowBuyNow] = useState(false);

  if (!product) return <div>Loading product details...</div>;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError("Please select a size before adding to cart.");
      return;
    }
    setError("");
    addTocart(product.id);
    setAlertMsg(`✅ Added "${product.name}" (Size: ${selectedSize}) to cart.`);
    setTimeout(() => setAlertMsg(""), 3000);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setError("Please select a size before buying.");
      return;
    }
    setError("");
    addTocart(product.id); // Optional: add to cart
    setShowBuyNow(true);
  };

  const getCategory = () => {
    const name = product.name?.toLowerCase() || "";
    if (name.includes("men")) return "men";
    if (name.includes("women")) return "women";
    if (name.includes("girl") || name.includes("boy") || name.includes("kid")) return "kids";
    if (name.includes("unisex")) return "unisex";
    return "uncategorized";
  };

  const getTags = () => {
    const name = product.name?.toLowerCase() || "";
    const tags = [];

    const tagMap = [
      { keyword: "shirt", tag: "Shirt" },
      { keyword: "t-shirt", tag: "T-Shirt" },
      { keyword: "tshirt", tag: "T-Shirt" },
      { keyword: "jeans", tag: "Jeans" },
      { keyword: "casual", tag: "Casual" },
      { keyword: "formal", tag: "Formal" },
      { keyword: "top", tag: "Top" },
      { keyword: "crop", tag: "Crop Top" },
      { keyword: "jacket", tag: "Jacket" },
      { keyword: "hoodie", tag: "Hoodie" },
      { keyword: "sweater", tag: "Sweater" },
      { keyword: "kurti", tag: "Kurti" },
      { keyword: "trousers", tag: "Trousers" },
      { keyword: "shorts", tag: "Shorts" },
      { keyword: "skirt", tag: "Skirt" },
      { keyword: "blazer", tag: "Blazer" },
      { keyword: "leggings", tag: "Leggings" },
      { keyword: "ethnic", tag: "Ethnic" },
    ];

    tagMap.forEach(({ keyword, tag }) => {
      if (name.includes(keyword)) {
        tags.push(tag);
      }
    });

    return tags.length > 0 ? tags : ["Trending", "New"];
  };

  const category = product.category || getCategory();
  const tags = product.tags || getTags();

  return (
    <>
      {/* Custom Alert Message */}
      {alertMsg && (
        <div className="custom-alert">
          {alertMsg}
        </div>
      )}

      <div className='productdisplay'>
        {/* LEFT */}
        <div className='productdisplay-left'>
          <div className='productdisplay-img-list'>
            <img onClick={() => setMainImage(product.image)} src={product.image} alt={product.name} height="150px" />
            <img onClick={() => setMainImage(product.image)} src={product.image} alt={product.name} height="150px" />
            <img onClick={() => setMainImage(product.image)} src={product.image} alt={product.name} height="150px" />
          </div>
          <div className='productdisplay-img'>
            <img className='productdisplay-main-img' src={mainImage} alt={product.name} height="300px" />
          </div>
        </div>

        {/* RIGHT */}
        <div className='productdisplay-right'>
          <h1>{product.name}</h1>

          <div className='productdisplay-right-star'>
            {[...Array(4)].map((_, i) => (
              <img key={i} src={star_icon} alt="star" height="20px" />
            ))}
            <img src={star_dull_icon} alt="star" height="20px" />
            <p>(13,000)</p>
          </div>

          <div className='productdisplay-right-prices'>
            <div className='productdisplay-right-price-old'>₹{product.old_price}</div>
            <div className='productdisplay-right-price-new'>₹{product.new_price}</div>
          </div>

          <div className='productdisplay-right-description'>
            A perfect blend of style, comfort, and elegance. Made with premium materials.
          </div>

          <div className='productdisplay-right-size'>
            <h1>Select Size</h1>
            <div className='productdisplay-right-sizes'>
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <div
                  key={size}
                  className={selectedSize === size ? "selected-size" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </div>
              ))}
            </div>
          </div>

          {error && <p style={{ color: 'red', marginTop: '5px' }}>{error}</p>}

          <button onClick={handleAddToCart}>ADD TO CART</button>
          <button onClick={handleBuyNow}>BUY NOW</button>

          <div className='productdisplay-right-category'>
            <strong>Category:</strong>{" "}
            <span>{category}</span>
          </div>
          <div className='productdisplay-right-category'>
            <strong>Tags:</strong>{" "}
            <span>{tags.join(", ")}</span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProducts category={category} />

      {showBuyNow && (
        <BuyNowFlow
          product={product}
          selectedSize={selectedSize}
          onClose={() => setShowBuyNow(false)}
        />
      )}
    </>
  );
};

export default ProductDisplay;
