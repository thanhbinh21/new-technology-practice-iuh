# Product Manager AWS

Ứng dụng quản lý sản phẩm sử dụng Node.js + Express + EJS + DynamoDB + S3

## Tính năng

### Chức năng cơ bản
-  Hiển thị danh sách sản phẩm
-  Thêm sản phẩm mới (với upload ảnh lên S3)
-  Sửa sản phẩm (giữ ảnh cũ hoặc upload ảnh mới)
-  Xóa sản phẩm (có xác nhận)
-  Tìm kiếm sản phẩm theo tên

### Chức năng nâng cao
-  Phân trang danh sách sản phẩm (10 items/page)
-  Tìm kiếm gần đúng (fuzzy search)
-  Xóa ảnh cũ trên S3 khi cập nhật ảnh mới
-  Hiển thị ảnh mặc định nếu sản phẩm chưa có ảnh
-  Validation dữ liệu đầy đủ
-  Xử lý lỗi và thông báo

## Cấu trúc dự án

```
product-manager_aws/
├── app.js                      # Entry point, khởi động server
├── package.json                # Dependencies và scripts
├── .env                        # Cấu hình môi trường
├── .env.example                # Mẫu file environment
├── .gitignore                  # Git ignore rules
├── config/
│   └── aws.js                  # Cấu hình AWS SDK
├── controllers/
│   └── productController.js    # Xử lý logic nghiệp vụ
├── models/
│   └── productModel.js         # Thao tác với DynamoDB
├── routes/
│   └── productRoutes.js        # Định nghĩa routes
├── helpers/
│   ├── imageHelper.js          # Helper xử lý ảnh và S3
│   └── searchHelper.js         # Helper tìm kiếm và phân trang
├── views/
│   └── products/
│       ├── index.ejs           # Danh sách + phân trang
│       ├── add.ejs             # Form thêm
│       └── edit.ejs            # Form sửa
├── public/                     # Static files
└── README.md                   # Tài liệu
```

## Yêu cầu hệ thống

- Node.js >= 14.x
- npm hoặc yarn
- AWS Account với quyền truy cập:
  - DynamoDB (đã tạo bảng Products)
  - S3 (đã tạo bucket cho lưu ảnh)
  - IAM User với Access Key

## Cài đặt

### 1. Clone dự án hoặc tải về

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình AWS

Tạo file `.env` trong thư mục gốc với nội dung:

```env
AWS_REGION=ap-southeast-1
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key

S3_BUCKET=your-bucket-name
DYNAMO_TABLE=Products
PORT=3000
```

### 4. Tạo bảng DynamoDB

Trong AWS Console, tạo bảng DynamoDB với cấu hình:

- **Table name**: Products
- **Partition key**: ID (String)

### 5. Tạo S3 Bucket

Trong AWS Console, tạo S3 bucket:

- Đặt tên bucket (ví dụ: `lab05-product-manager-images`)
- Cấu hình quyền truy cập public cho object (hoặc sử dụng ACL)
- Cấu hình CORS nếu cần thiết

## Chạy ứng dụng

### Development mode

```bash
npm start
```

### Với nodemon (auto-reload)

```bash
npm run dev
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

## Cấu trúc DynamoDB

### Bảng Products

| Thuộc tính | Kiểu dữ liệu | Mô tả |
|------------|--------------|-------|
| ID         | String       | Khóa chính, mã sản phẩm |
| name       | String       | Tên sản phẩm |
| image      | String       | URL ảnh trên S3 |
| price      | Number       | Giá sản phẩm (double) |
| quantity   | Number       | Số lượng (integer) |

## API Routes

| Method | Path           | Mô tả |
|--------|----------------|-------|
| GET    | /              | Hiển thị danh sách sản phẩm |
| GET    | /?keyword=...  | Tìm kiếm sản phẩm |
| GET    | /add           | Form thêm sản phẩm |
| POST   | /add           | Xử lý thêm sản phẩm |
| GET    | /edit/:id      | Form sửa sản phẩm |
| POST   | /edit          | Xử lý cập nhật sản phẩm |
| GET    | /delete/:id    | Xóa sản phẩm |

## Validation Rules

- **ID**: Bắt buộc, không được để trống
- **Name**: Bắt buộc, không được để trống
- **Price**: Bắt buộc, phải > 0
- **Quantity**: Bắt buộc, phải >= 0
- **Image**: Tùy chọn, chỉ chấp nhận file ảnh (JPG, PNG, GIF)

## Xử lý lỗi

Ứng dụng xử lý các lỗi:

- Upload ảnh thất bại
- Thêm/sửa/xóa dữ liệu thất bại
- Không tìm thấy sản phẩm
- Validation dữ liệu không hợp lệ

## Dependencies chính

- **express**: Web framework
- **ejs**: Template engine
- **aws-sdk**: AWS SDK for JavaScript
- **multer**: Xử lý upload file
- **dotenv**: Quản lý biến môi trường
- **body-parser**: Parse request body

## Các tính năng kỹ thuật

### 1. Image Management
- Upload ảnh lên S3 với unique key
- Hiển thị ảnh mặc định (SVG placeholder) nếu chưa có ảnh
- Tự động xóa ảnh cũ trên S3 khi cập nhật hoặc xóa sản phẩm
- Validation file type (chỉ chấp nhận image/*)

### 2. Search & Pagination
- Fuzzy search: tìm kiếm gần đúng theo tên
- Pagination: 10 sản phẩm/trang
- Giữ keyword khi chuyển trang

### 3. Optimization
- Code ngắn gọn, dễ đọc
- Helper functions tách riêng
- Error handling đầy đủ
- Environment variables cho config

## Lưu ý bảo mật

- Không commit file `.env` lên Git
- Không chia sẻ AWS credentials
- Cấu hình IAM User với quyền tối thiểu cần thiết
- Cấu hình S3 bucket policy phù hợp

## Test thủ công

1. **Thêm sản phẩm**: Truy cập `/add`, điền form và upload ảnh
2. **Xem danh sách**: Truy cập `/`, kiểm tra sản phẩm hiển thị
3. **Tìm kiếm**: Nhập từ khóa vào ô search
4. **Sửa sản phẩm**: Click "Edit", thay đổi thông tin hoặc ảnh
5. **Xóa sản phẩm**: Click "Delete", xác nhận xóa

## Troubleshooting

### Lỗi kết nối AWS

- Kiểm tra AWS credentials trong file `.env`
- Kiểm tra region đúng chưa
- Kiểm tra IAM User có quyền truy cập DynamoDB và S3

### Lỗi upload ảnh

- Kiểm tra S3 bucket name đúng chưa
- Kiểm tra S3 bucket policy cho phép PutObject
- Kiểm tra ACL configuration

### Lỗi không hiển thị ảnh

- Kiểm tra S3 bucket có public access
- Kiểm tra URL ảnh trong DynamoDB
- Kiểm tra CORS configuration trên S3

## Tác giả

Lab 05 - NGUYỄN THANH BÌNH - 22660171

