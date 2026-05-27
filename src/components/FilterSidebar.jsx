import { useState } from 'react';

const CATEGORIES = ['All', 'Clothing', 'Shoes', 'Accessories', 'Electronics'];

export default function FilterSidebar({ onCategoryChange, onPriceChange }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // price range state — UI built but not wired to product grid yet
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    onCategoryChange(category);
  };

  return (
    <aside className="filter-sidebar">
      <h2 className="filter-sidebar__title">Filters</h2>

      {/* Category filter - fully working */}
      <div className="filter-sidebar__section">
        <h3 className="filter-sidebar__section-title">Category</h3>
        <ul className="filter-sidebar__category-list">
          {CATEGORIES.map(category => (
            <li key={category}>
              <button
                className={`filter-sidebar__category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price range filter - UI done, onPriceChange not called yet */}
      <div className="filter-sidebar__section">
        <h3 className="filter-sidebar__section-title">Price Range</h3>
        <div className="filter-sidebar__price-range">
          <div className="filter-sidebar__price-inputs">
            <input
              type="number"
              value={priceRange.min}
              onChange={e => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
              placeholder="Min"
              className="filter-sidebar__price-input"
            />
            <span>to</span>
            <input
              type="number"
              value={priceRange.max}
              onChange={e => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
              placeholder="Max"
              className="filter-sidebar__price-input"
            />
          </div>
          {/* TODO: call onPriceChange(priceRange) on apply */}
          <button className="filter-sidebar__apply-btn">Apply</button>
        </div>
      </div>
    </aside>
  );
}
