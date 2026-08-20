import React, { useState } from 'react';
import menuData from './data';
import Menu from './Menu';
import './styles.css';

function App() {
  const [menuItems, setMenuItems] = useState(menuData);
  const [activeCategory, setActiveCategory] = useState('all');

  const filterItems = (category) => {
    setActiveCategory(category);
    if (category === 'all') {
      setMenuItems(menuData);
      return;
    }
    const newItems = menuData.filter((item) => item.category === category);
    setMenuItems(newItems);
  };

  return (
    <main id="main">
      <section className="menu section">
        <div className="title">
          <h2>Our Menu</h2>
          <div className="underline"></div>
        </div>
        
        <div className="btn-container">
          <button 
            type="button" 
            className="filter-btn" 
            onClick={() => filterItems('all')}
          >
            All
          </button>
          <button 
            type="button" 
            id="filter-btn-1" 
            className="filter-btn" 
            onClick={() => filterItems('breakfast')}
          >
            Breakfast
          </button>
          <button 
            type="button" 
            id="filter-btn-2" 
            className="filter-btn" 
            onClick={() => filterItems('lunch')}
          >
            Lunch
          </button>
          <button 
            type="button" 
            id="filter-btn-3" 
            className="filter-btn" 
            onClick={() => filterItems('shakes')}
          >
            Shakes
          </button>
        </div>

        <Menu items={menuItems} />
      </section>
    </main>
  );
}

export default App;