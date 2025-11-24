import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, deleteProduct } = useProduct();
  const navigate = useNavigate();

  const product = state.products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="product-detail">
        <div className="product-detail-not-found">
          <h2>Sản phẩm không tồn tại</h2>
          <button className="btn-back" onClick={() => navigate('/')}>
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      deleteProduct(product.id);
      navigate('/');
    }
  };

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        <button className="btn-back" onClick={() => navigate('/')}>
          ← Trở về trang chủ
        </button>

        <div className="product-detail-content">
          <div className="product-detail-header">
            <h1 className="product-detail-title">{product.ten}</h1>
            <span className="product-detail-category">{product.danhMuc}</span>
          </div>

          <div className="product-detail-info">
            <div className="product-detail-item">
              <span className="product-detail-label">Giá:</span>
              <span className="product-detail-value product-detail-price">
                {formatPrice(product.gia)}
              </span>
            </div>

            <div className="product-detail-item">
              <span className="product-detail-label">Số lượng:</span>
              <span className="product-detail-value">{product.soLuong}</span>
            </div>

            <div className="product-detail-item">
              <span className="product-detail-label">Danh mục:</span>
              <span className="product-detail-value">{product.danhMuc}</span>
            </div>
          </div>

          <div className="product-detail-description">
            <h3 className="product-detail-description-title">Mô tả:</h3>
            <p className="product-detail-description-text">{product.moTa}</p>
          </div>

          <div className="product-detail-actions">
            <button
              className="btn btn-edit"
              onClick={() => navigate(`/edit/${product.id}`)}
            >
              Chỉnh sửa
            </button>
            <button className="btn btn-delete" onClick={handleDelete}>
              Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

