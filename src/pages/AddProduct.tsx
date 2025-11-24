import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import { ProductFormData } from '../types/product';
import ProductForm from '../components/ProductForm';

const AddProduct: React.FC = () => {
  const { state, addProduct } = useProduct();
  const navigate = useNavigate();

  const handleSubmit = (data: ProductFormData) => {
    const newId = state.products.length > 0
      ? Math.max(...state.products.map(p => p.id)) + 1
      : 1;

    addProduct({
      id: newId,
      ...data
    });

    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="add-product">
      <ProductForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
};

export default AddProduct;

