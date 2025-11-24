import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleClick}>
      <div className="product-card-header">
        <h3 className="product-card-title">{product.ten}</h3>
        <span className="product-card-category">{product.danhMuc}</span>
      </div>
      <div className="product-card-body">
        <p className="product-card-price">{formatPrice(product.gia)}</p>
        <p className="product-card-quantity">Số lượng: {product.soLuong}</p>
        <p className="product-card-description">{product.moTa}</p>
      </div>
    </div>
  );
};

export default ProductCard;

