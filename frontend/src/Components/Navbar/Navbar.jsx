
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import { AuthContext } from "../../Context/AuthContext"; // ✅ add this
import logo from "../../assets/logo1.png";
import cart_icon from "../../assets/cart_icon.png";
import profile_icon from "../../assets/profileicon.png"; 
import "./Navbar.css";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const { cartItems } = useContext(ShopContext);
  const { user, logout } = useContext(AuthContext); // ✅ using context

  const totalItems = Object.values(cartItems).reduce((sum, item) => sum + item, 0);

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Logo" height="50px" />
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("home")}><Link to="/">Home</Link>{menu === "home" && <hr />}</li>
        <li onClick={() => setMenu("mens")}><Link to="/mens">Men</Link>{menu === "mens" && <hr />}</li>
        <li onClick={() => setMenu("womens")}><Link to="/womens">Women</Link>{menu === "womens" && <hr />}</li>
        <li onClick={() => setMenu("kids")}><Link to="/kids">Kids</Link>{menu === "kids" && <hr />}</li>
      </ul>

      <input
        className="nav-search-bar"
        type="text"
        placeholder="Search Products"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={handleSearch}
      />

      <div className="nav-login-cart">
        {user ? (
          <>
            <Link to="/profile">
              <img
                src={profile_icon}
                alt="Profile"
                height="40px"
                style={{ borderRadius: "50%", marginRight: "10px" }}
              />
            </Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login"><button>Login</button></Link>
        )}
       <Link to="/cart" style={{ position: "relative" }}>
       <img src={cart_icon} alt="Cart" height="40px" />
        </Link>
        <div className="nav-cart-count">{totalItems}</div>
      </div>
    </div>
  );
};

export default Navbar;
