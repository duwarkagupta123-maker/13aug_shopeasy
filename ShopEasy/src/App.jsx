import heroImg from './assets/hero.png'
import React from 'react'
import './App.css'
import { Navbar } from './navbar'
import  ProductCard  from './products'

const products = [
  { category: "Electronics", name: "Product 1", price: 10 },
  { category: "Home", name: "Product 2", price: 20 },
  { category: "Garden", name: "Product 3", price: 30 },
  { category: "Sports", name: "Product 4", price: 40 },
];
const App = () => {
  return (
    <>
    <section id="navbar">
        <Navbar />
      </section>

    <section id="center">
        <div>
          <h1>Find products you love</h1>
          <p>Discover our latest products at amazing prices!</p>
          <button>Shop Now</button>
        </div>
        <div className="hero">
          <img src={heroImg} className="base" width="270" height="260" alt="" />
        </div>
      </section>

      <section id="next-steps">
        {products.map((p, i) => (
        <ProductCard
          key={i}
          category={p.category}
          name={p.name}
          price={p.price}
        />
      ))}
      </section>

      </>      
  )
}

export default App