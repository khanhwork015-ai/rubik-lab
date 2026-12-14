# Rubik Lab

Ứng dụng học Rubik 3×3 bằng tiếng Việt, chạy trên Vite và JavaScript. Be Vietnam Pro nằm trong `public/fonts` cùng giấy phép OFL.

## Chạy và kiểm tra

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Mở địa chỉ Vite hiển thị trong terminal. Bản tĩnh trong thư mục dist dùng đường dẫn từ gốc website.

## Sử dụng

- Chọn một trong ba lộ trình. Xem mẫu, tua từng bước hoặc tự xoay. Nút Đánh dấu đã học lưu tiến độ trên trình duyệt.
- Mở Ký hiệu để xoay tự do hoặc nhập chuỗi như R U R' U'. Trình phát dựng thế ban đầu bằng chuỗi đảo.
- Thư viện gồm 41 thế F2L, 57 OLL và 21 PLL. Số F2L theo thứ tự luyện riêng. Bộ lọc tay thuận dựa trên số lần dùng R và L, một tay dựa trên nhóm RU hoặc LU.
- Giữ Space hoặc chạm giữ đồng hồ ít nhất 350 ms, thả để bắt đầu và nhấn lại để dừng. Lịch sử được lưu trên thiết bị. Mã tráo dùng cho luyện tập, chưa theo chuẩn random-state WCA.
