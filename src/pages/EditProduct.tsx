import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import { ProductFormData } from '../types/product';
import ProductForm from '../components/ProductForm';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, updateProduct } = useProduct();
  const navigate = useNavigate();

  const product = state.products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="edit-product">
        <div className="edit-product-not-found">
          <h2>Sản phẩm không tồn tại</h2>
          <button className="btn-back" onClick={() => navigate('/')}>
            Quay lại trang chủ
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (data: ProductFormData) => {
    updateProduct({
      id: product.id,
      ...data
    });

    navigate(`/products/${product.id}`);
  };

  const handleCancel = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="edit-product">
      <ProductForm product={product} onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
};

export default EditProduct;

