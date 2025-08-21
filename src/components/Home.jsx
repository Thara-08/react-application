import React from 'react'
import { Link } from 'react-router-dom';


function Home() {
  return ( 
    <div className="container text-center mt-5">
    <h1>Welcome to ShopEase</h1>
    <p className="lead">Your one-stop shop for amazing products</p>
    <Link to="/products" className="btn btn-primary">Browse Products</Link>
  </div>
  )
}

export default Home
