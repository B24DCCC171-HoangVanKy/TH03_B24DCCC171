import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import { Category } from '../types/product';
import ProductList from '../components/ProductList';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 6;

const Home: React.FC = () => {
  const { state } = useProduct();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Tất cả'>('Tất cả');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let filtered = state.products;

    // Tìm kiếm theo tên
    if (searchTerm.trim()) {
      filtered = filtered.filter(product =>
        product.ten.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Lọc theo danh mục
    if (selectedCategory !== 'Tất cả') {
      filtered = filtered.filter(product => product.danhMuc === selectedCategory);
    }

    // Lọc theo khoảng giá
    if (minPrice > 0) {
      filtered = filtered.filter(product => product.gia >= minPrice);
    }
    if (maxPrice > 0) {
      filtered = filtered.filter(product => product.gia <= maxPrice);
    }

    return filtered;
  }, [state.products, searchTerm, selectedCategory, minPrice, maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // Reset về trang 1 khi filter thay đổi
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, minPrice, maxPrice]);

  return (
    <div className="home">
      <div className="home-header">
        <h1 className="home-title">Quản lý Sản phẩm</h1>
        <button className="btn-add" onClick={() => navigate('/add')}>
          + Thêm sản phẩm
        </button>
      </div>

      <div className="home-filters">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <Filter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
        />
      </div>

      <ProductList products={paginatedProducts} />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredProducts.length}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default Home;

