import React, { useState, useEffect } from 'react';
import { Product, ProductFormData, ProductFormErrors, Category } from '../types/product';

interface ProductFormProps {
  product?: Product;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
}

const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const ProductForm: React.FC<ProductFormProps> = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<ProductFormData>({
    ten: '',
    danhMuc: 'Điện tử',
    gia: 0,
    soLuong: 0,
    moTa: ''
  });

  const [errors, setErrors] = useState<ProductFormErrors>({});

  useEffect(() => {
    if (product) {
      setFormData({
        ten: product.ten,
        danhMuc: product.danhMuc,
        gia: product.gia,
        soLuong: product.soLuong,
        moTa: product.moTa
      });
    }
  }, [product]);

  const validate = (): boolean => {
    const newErrors: ProductFormErrors = {};

    if (!formData.ten.trim()) {
      newErrors.ten = 'Tên sản phẩm là bắt buộc';
    } else if (formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

    if (!formData.gia || formData.gia <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (!formData.soLuong || formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof ProductFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{product ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>

      <div className="form-group">
        <label className="form-label">
          Tên sản phẩm <span className="required">*</span>
        </label>
        <input
          type="text"
          className={`form-input ${errors.ten ? 'error' : ''}`}
          value={formData.ten}
          onChange={(e) => handleChange('ten', e.target.value)}
          placeholder="Nhập tên sản phẩm"
        />
        {errors.ten && <span className="error-message">{errors.ten}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">
          Danh mục <span className="required">*</span>
        </label>
        <select
          className={`form-input ${errors.danhMuc ? 'error' : ''}`}
          value={formData.danhMuc}
          onChange={(e) => handleChange('danhMuc', e.target.value as Category)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.danhMuc && <span className="error-message">{errors.danhMuc}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">
            Giá (VND) <span className="required">*</span>
          </label>
          <input
            type="number"
            className={`form-input ${errors.gia ? 'error' : ''}`}
            value={formData.gia || ''}
            onChange={(e) => handleChange('gia', Number(e.target.value))}
            placeholder="Nhập giá"
            min="0"
            step="1000"
          />
          {errors.gia && <span className="error-message">{errors.gia}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            Số lượng <span className="required">*</span>
          </label>
          <input
            type="number"
            className={`form-input ${errors.soLuong ? 'error' : ''}`}
            value={formData.soLuong || ''}
            onChange={(e) => handleChange('soLuong', Number(e.target.value))}
            placeholder="Nhập số lượng"
            min="0"
            step="1"
          />
          {errors.soLuong && <span className="error-message">{errors.soLuong}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Mô tả</label>
        <textarea
          className="form-input form-textarea"
          value={formData.moTa}
          onChange={(e) => handleChange('moTa', e.target.value)}
          placeholder="Nhập mô tả sản phẩm"
          rows={4}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-cancel" onClick={onCancel}>
          Hủy
        </button>
        <button type="submit" className="btn btn-submit">
          {product ? 'Cập nhật' : 'Thêm mới'}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;

