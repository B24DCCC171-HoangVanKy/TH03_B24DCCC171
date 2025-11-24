export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
  id: number;
  ten: string;
  danhMuc: Category;
  gia: number;
  soLuong: number;
  moTa: string;
}

export interface ProductFormData {
  ten: string;
  danhMuc: Category;
  gia: number;
  soLuong: number;
  moTa: string;
}

export interface ProductFormErrors {
  ten?: string;
  danhMuc?: string;
  gia?: string;
  soLuong?: string;
  moTa?: string;
}

