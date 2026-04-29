import React, { useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Cart from "../components/Cart";
import SearchFilter from "../components/SearchFilter";

const productsData = [
  {
    id: 1,
    name: "Nike Shoes",
    price: 1200,
    category: "fashion",
    image: "https://th.bing.com/th/id/OIP.j5_0fpG6ZM41TGAmWPZ1IQHaFk?w=247&h=185&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 2,
    name: "Casual T-Shirt",
    price: 800,
    category: "fashion",
    image: "https://th.bing.com/th/id/OIP.BxO58vHSXjnIJ2Lh9S21tQHaHa?w=183&h=183&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    category: "electronics",
    image: "https://th.bing.com/th/id/OIP.V82g-PHcRaqk1WKF3_M7ewHaHZ?w=201&h=200&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 1500,
    category: "electronics",
    image: "https://th.bing.com/th/id/OIP.UnYJE0J_sKrZNrTtV8rn7AHaI3?w=185&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 5,
    name: "Jeans",
    price: 1800,
    category: "fashion",
    image: "https://th.bing.com/th/id/OIP.UBIVYtqW3JdeTMZ1itDojAHaKs?w=193&h=278&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 2200,
    category: "electronics",
    image: "https://m.media-amazon.com/images/I/71TRvRXN+NL._AC_SL1500_.jpg",
  },
  {
    id: 7,
    name: "Sneakers",
    price: 1400,
    category: "fashion",
    image: "https://th.bing.com/th/id/OIP.Sh0WsmdjmzbfI1JmykWstgHaE7?w=233&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 8,
    name: "Laptop Bag",
    price: 900,
    category: "fashion",
    image: "https://th.bing.com/th/id/OIP.SihfffTUOK4DKQZVIRO5LwHaHj?w=188&h=192&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=38",
  },
  {
    id: 9,
    name: "Gaming Mouse",
    price: 1300,
    category: "electronics",
    image: "https://th.bing.com/th/id/OIP.swc9RYtmLPuRcXE5vceKZgHaHa?w=270&h=203&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 10,
    name: "Keyboard",
    price: 1700,
    category: "electronics",
    image: "https://th.bing.com/th/id/OIP.LRH99psHaJwNpL251Ke9bAHaD_?w=230&h=180&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 11,
    name: "Jacket",
    price: 2500,
    category: "fashion",
    image: "https://th.bing.com/th/id/OIP.E9amcZtu5_7KzliKiGNWxgHaJ4?w=160&h=213&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
  {
    id: 12,
    name: "Power Bank",
    price: 1100,
    category: "electronics",
    image: "https://th.bing.com/th/id/OIP.Hlcr1wJqV-Q5afpUCvwQ5wHaHa?w=219&h=219&c=7&r=0&o=7&dpr=1.6&pid=1.7&rm=3",
  },
];

const ProductPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredProducts = productsData.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || p.category === category)
    );
  });

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (id) =>
    setCart(cart.filter((item) => item.id !== id));

  return (
    <>
      <Navbar
        cartCount={cart.length}
        toggleCart={() => setShowCart(!showCart)}
      />

      <SearchFilter
        search={search}
        setSearch={setSearch}
        setCategory={setCategory}
      />

      <div className="products">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-popup" onClick={(e) => e.stopPropagation()}>
            <Cart cart={cart} removeFromCart={removeFromCart} />
          </div>
        </div>
      )}
    </>
  );
};

export default ProductPage;