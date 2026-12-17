import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        { name: 'Snake Plant', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400', description: 'Produces oxygen at night.', cost: '$15' },
        { name: 'Spider Plant', image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400', description: 'Filters indoor air.', cost: '$12' },
        { name: 'Peace Lily', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400', description: 'Removes indoor toxins.', cost: '$18' },
        { name: 'Boston Fern', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400', description: 'Adds natural humidity.', cost: '$20' },
        { name: 'Rubber Plant', image: 'https://images.unsplash.com/photo-1587334274328-64186a80a94f?w=400', description: 'Glossy leaves for low light.', cost: '$22' },
        { name: 'ZZ Plant', image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400', description: 'Thrives with minimal care.', cost: '$19' }
      ]
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        { name: 'Lavender', image: 'https://images.unsplash.com/photo-1528756568787-3a14875e4d4f?w=400', description: 'Calming floral fragrance.', cost: '$14' },
        { name: 'Jasmine', image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?w=400', description: 'Sweet aromatic scent.', cost: '$16' },
        { name: 'Rosemary', image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=400', description: 'Fresh herbal aroma.', cost: '$11' },
        { name: 'Mint', image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400', description: 'Refreshing scent and leaves.', cost: '$9' },
        { name: 'Lemon Balm', image: 'https://images.unsplash.com/photo-1600431521340-491eca880813?w=400', description: 'Light citrus fragrance.', cost: '$10' },
        { name: 'Gardenia', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=400', description: 'Rich sweet perfume.', cost: '$24' }
      ]
    },
    {
      category: 'Succulent Plants',
      plants: [
        { name: 'Aloe Vera', image: 'https://images.unsplash.com/photo-1509423350716-9f293607e231?w=400', description: 'Soothing gel and low water.', cost: '$13' },
        { name: 'Echeveria', image: 'https://images.unsplash.com/photo-1520302555278-431032074dc8?w=400', description: 'Compact rosette succulent.', cost: '$8' },
        { name: 'Haworthia Zebra', image: 'https://images.unsplash.com/photo-1509587584826-9183a93616b7?w=400', description: 'Striped low-maintenance plant.', cost: '$10' },
        { name: 'Jade Plant', image: 'https://images.unsplash.com/photo-1530968033775-2c92736b131e?w=400', description: 'Thick stems and leaves.', cost: '$15' },
        { name: 'Burro Tail', image: 'https://images.unsplash.com/photo-1567331711402-509c12c95938?w=400', description: 'Trailing succulent stems.', cost: '$17' },
        { name: 'Panda Plant', image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400', description: 'Soft velvety leaves.', cost: '$12' }
      ]
    }
  ];

  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prev) => ({ ...prev, [product.name]: true }));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onHomeClick) onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div className="tag_home_link">
          <a href="#home" onClick={handleHomeClick}>
            <h3>Paradise Nursery</h3>
            <span>Where Green Meets Serenity</span>
          </a>
        </div>
        <div className="nav-links">
          <a href="#plants" onClick={handlePlantsClick}>Plants</a>
          <a href="#cart" onClick={handleCartClick}>
            Cart <span className="cart_quantity_count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} className="category-section">
              <h1>{categoryObj.category}</h1>
              <div className="product-list">
                {categoryObj.plants.map((plant) => (
                  <div key={plant.name} className="product-card">
                    <img src={plant.image} alt={plant.name} className="product-image" />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p className="product-price">{plant.cost}</p>
                    <button
                      className="product-button"
                      disabled={!!addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
