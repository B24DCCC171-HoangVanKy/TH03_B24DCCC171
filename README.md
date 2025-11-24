# Ứng dụng Quản lý Sản phẩm

Ứng dụng quản lý danh sách sản phẩm với đầy đủ các tính năng CRUD, tìm kiếm, lọc và phân trang.

## Tính năng

- ✅ CRUD đầy đủ (Create, Read, Update, Delete)
- ✅ Tìm kiếm theo tên sản phẩm (real-time)
- ✅ Lọc theo danh mục
- ✅ Lọc theo khoảng giá
- ✅ Phân trang (6 sản phẩm/trang)
- ✅ State Management với useContext và useReducer
- ✅ Form validation đầy đủ
- ✅ React Router để điều hướng

## Cài đặt

```bash
npm install
```

## Chạy ứng dụng

```bash
npm run dev
```

## Cấu trúc dự án

```
src/
├── components/       # Các component tái sử dụng
├── context/          # ProductContext với useReducer
├── pages/            # Các trang của ứng dụng
├── types/            # TypeScript types
├── data/             # Dữ liệu mẫu
├── App.tsx           # Component chính
└── main.tsx          # Entry point
```

## Công nghệ sử dụng

- React 18
- TypeScript
- React Router v6
- Vite
- CSS3

