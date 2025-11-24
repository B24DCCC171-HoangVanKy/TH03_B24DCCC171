import React from 'react';
import { Category } from '../types/product';

interface FilterProps {
  selectedCategory: Category | 'Tất cả';
  onCategoryChange: (category: Category | 'Tất cả') => void;
  minPrice: number;
  maxPrice: number;
  onMinPriceChange: (price: number) => void;
  onMaxPriceChange: (price: number) => void;
}

const categories: (Category | 'Tất cả')[] = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const Filter: React.FC<FilterProps> = ({
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange
}) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('vi-VN').format(price);
  };

  return (
    <div className="filter">
      <div className="filter-section">
        <label className="filter-label">Danh mục:</label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value as Category | 'Tất cả')}
          className="filter-select"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-section">
        <label className="filter-label">Khoảng giá:</label>
        <div className="price-range">
          <input
            type="number"
            placeholder="Giá tối thiểu"
            value={minPrice || ''}
            onChange={(e) => onMinPriceChange(Number(e.target.value) || 0)}
            className="price-input"
            min="0"
          />
          <span className="price-separator">-</span>
          <input
            type="number"
            placeholder="Giá tối đa"
            value={maxPrice || ''}
            onChange={(e) => onMaxPriceChange(Number(e.target.value) || 0)}
            className="price-input"
            min="0"
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;

