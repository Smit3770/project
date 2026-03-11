import { Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Nav from "./component/Nav";
import Footer from "./component/Footer";
import Home from "./component/Home";
import Category from "./component/Category";
import ProductDetail from "./component/ProductDetail";
import Cart from "./component/Cart";
import Login from "./component/Login";
import Signup from "./component/Signup";
import SearchResults from "./component/SearchResults";
import Checkout from "./component/Checkout";

function App() {
  return (
    <div>
      <Header />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/login" element={<Login />} /> 
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/search" element={<SearchResults />} /> 
        <Route path="/checkout" element={<Checkout />} /> 
        <Route path="/:category" element={<Category/>} /> 
        <Route path="/:category/:id" element={<ProductDetail/>} />
        <Route path='/cart' element={<Cart/>} /> 
      </Routes>
      <Footer />  
    </div>
  );
}

export default App;
