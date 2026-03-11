import React from "react";
import { Link } from "react-router-dom";
import "./css/Nav.css";

export default function Nav() {
  return (
    <div className="menu-bar border-top">
      <ul className="menu-list">
        <li><Link to="/">Top Offers</Link></li>
        <li><Link to="/">New</Link></li>
        <li><Link to="/">Gifts Shop</Link></li>
        <li><Link to="/">Body Care</Link></li>
        <li><Link to="/">Hand Soaps & Cleansers</Link></li>
        <li><Link to="/">Candles</Link></li>
        <li><Link to="/">Wallflowers & Air Fresheners</Link></li>
        <li><Link to="/">Men's Collection</Link></li>
        <li><Link to="/">Shop By Fragrance</Link></li>
        <li><Link to="/">Get Inspired</Link></li>
      </ul>
    </div>
  );
}
