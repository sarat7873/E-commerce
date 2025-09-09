import React, { useState } from 'react';
import "./Description.css";

const Description = () => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div
          className={`descriptionbox-nav-box ${activeTab === "description" ? "" : "fade"}`}
          onClick={() => setActiveTab("description")}
        >
          Description
        </div>
        <div
          className={`descriptionbox-nav-box ${activeTab === "review" ? "" : "fade"}`}
          onClick={() => setActiveTab("review")}
        >
          Review (13,500)
        </div>
      </div>

      <div className="descriptionbox-description">
        {activeTab === "description" ? (
          <>
            <p>
              Discover the perfect blend of style, comfort, and innovation with our latest product.
              Crafted with precision and attention to detail, this item is designed to elevate your
              everyday experience. Whether you're at work, at play, or on the go, it delivers
              unmatched performance and timeless elegance.
            </p>
            <p>
              ✅ Made from high-quality, durable materials<br />
              ✅ Sleek, modern design that turns heads<br />
              ✅ Lightweight and built for long-lasting use<br />
              ✅ Available in multiple sizes/colors to suit your unique style
            </p>
            <p>
              Join thousands of happy customers who trust us for quality and reliability.
              This isn't just a product — it's a lifestyle upgrade.
              <strong> Get yours now and experience the difference!</strong>
            </p>
          </>
        ) : (
          <p>
            ★★★★☆ Loved by over 13,500+ happy customers!<br />
            "Absolutely amazing quality and super fast delivery!"<br />
            "Stylish, comfortable, and worth every rupee. Highly recommended!"<br />
            "Perfect fit and premium feel. I’ll be ordering more!"
          </p>
        )}
      </div>
    </div>
  );
};

export default Description;
