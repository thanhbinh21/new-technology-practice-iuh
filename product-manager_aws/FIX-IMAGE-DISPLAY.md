# Sửa lỗi không hiển thị ảnh

## Vấn đề
Ảnh đã upload lên S3 nhưng không hiển thị trên giao diện web.

## Nguyên nhân
S3 bucket chưa cho phép public access để đọc ảnh.

## Giải pháp (làm theo thứ tự)

### BƯỚC 1: Tắt Block Public Access

1. Mở **AWS Console** → **S3**
2. Click vào bucket: `lab05-product-manager-images`
3. Tab **Permissions**
4. Phần **Block public access** → Click **Edit**
5. **BỎ CHỌN** "Block all public access"
6. Click **Save changes** → Gõ `confirm`

### BƯỚC 2: Thêm Bucket Policy

1. Vẫn ở tab **Permissions**
2. Phần **Bucket policy** → Click **Edit**
3. Copy và paste policy này:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::lab05-product-manager-images/*"
        }
    ]
}
```

4. **QUAN TRỌNG:** Thay `lab05-product-manager-images` bằng tên bucket của bạn!
5. Click **Save changes**

### BƯỚC 3: Kiểm tra

1. Restart server: `Ctrl+C` rồi `npm start`
2. Thêm sản phẩm mới với ảnh
3. Ảnh sẽ hiển thị ngay!

## Nếu vẫn không hiển thị

Nhấn **F12** trong trình duyệt → Tab **Console** để xem lỗi chi tiết.

Hoặc copy URL của ảnh từ DynamoDB và mở trực tiếp trong trình duyệt:
- Nếu hiển thị → Bucket đã OK, có thể là lỗi code
- Nếu "Access Denied" → Kiểm tra lại Bucket Policy
