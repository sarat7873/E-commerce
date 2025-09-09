import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from './Pages/Shop';
import './App.css'
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Signup from './Pages/Signup';
import Login from "./Pages/Login";
import OfferProducts from "./Pages/OfferProducts";
import Footer from './Components/Footer/Footer';
import men_banner from "./assets/menbanner.png"
import women_banner from "./assets/womenb1.png";
import kids_banner from "./assets/kidsbanner.png";
import About from './Page/About'; 
import Products from './Page/Products';
import Offices from './Page/Offices';
import Company from './Page/Company';
import Contact from './Page/Contact';
import SearchResults from './Pages/SearchResults';
import OrderSummary from './order/OrderSummary';


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
         <Routes>
        <Route path="/" element={<Shop/>}/>
        <Route path="/mens" element={<ShopCategory banner={men_banner} category="men"/> }/>
        <Route path="/womens" element={<ShopCategory banner={women_banner}category="women"/>}/>
        <Route path="/kids" element={<ShopCategory banner={kids_banner}category="kid"/>}/>
        <Route path="/product" element={<Product/>}/>
        <Route path="/product/:productId" element={<Product/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/offers" element={<OfferProducts />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/offices" element={<Offices />} />
        <Route path="/company" element={<Company />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/order-summary" element={<OrderSummary />} />
        <Route path="/search" element={<SearchResults />} />
      </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
