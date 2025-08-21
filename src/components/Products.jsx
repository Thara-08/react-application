import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Products = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Products</h2>
      <div className="row"></div>
{items.map(product => (
          <div key={product.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img src={product.image} alt={product.title} className="card-img-top p-4" style={{ height: '250px', objectFit: 'contain' }} />
              <div className="card-body">
                <h5>{product.title}</h5>
                <p className="text-truncate">{product.description}</p>
                <p className="fw-bold">${product.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
  );
};

export default Products;
