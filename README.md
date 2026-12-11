# Ví Tháng – bản chính thức (PWA)

App quản lý tài chính cá nhân hàng tháng. Chạy trên cả iPhone và Android: bạn đưa lên mạng một lần, gửi link, mỗi người mở link rồi thêm vào màn hình chính là dùng như app thường.

## Trong gói này
- `index.html`: toàn bộ app (giao diện, tính toán). Muốn sửa hoặc thêm tính năng thì sửa file này.
- `manifest.webmanifest`, `sw.js`, các file `icon-*.png`: để app cài được lên điện thoại và chạy khi không có mạng.
- `functions/api/gold.js`: hàm lấy giá vàng Kim Gia Bảo 24K (cột Mua vào) từ Bảo Tín Mạnh Hải cho nút "Cập nhật giá vàng".

## Cách 1: đưa lên mạng nhanh nhất (chưa có tự động giá vàng)
1. Vào netlify.com/drop (hoặc dùng Cloudflare Pages), tạo tài khoản miễn phí.
2. Kéo thả cả thư mục `vi-thang-app` vào trang.
3. Nhận được một đường link https, gửi link này cho bạn bè.
Cách này app chạy đầy đủ, nhưng nút "Cập nhật giá vàng" sẽ báo chưa lấy được giá và dùng giá cũ.

## Cách 2: có tự động cập nhật giá vàng (Cloudflare Pages)
1. Đưa thư mục `vi-thang-app` lên một kho GitHub (miễn phí).
2. Cloudflare Pages: Create project, Connect to Git, chọn kho đó. Build command để trống, output directory để trống hoặc `/`.
3. Cloudflare tự nhận thư mục `functions` và tạo địa chỉ `/api/gold`. App sẽ tự cập nhật giá mỗi ngày khi mở, và khi bấm nút.
Lưu ý: hàm này chưa được thử với trang thật của Bảo Tín Mạnh Hải. Nếu trang đổi cách hiển thị bảng giá, hàm có thể đọc sai và cần chỉnh lại. Khi lỗi, app giữ giá cũ và báo trên màn hình.

## Cài lên điện thoại
- iPhone: mở link bằng Safari, bấm nút Chia sẻ, chọn "Thêm vào MH chính".
- Android: mở link bằng Chrome, bấm dấu ba chấm, chọn "Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính".

## Dữ liệu
- Dữ liệu lưu ngay trên máy từng người, không đồng bộ giữa các máy và bạn không xem được dữ liệu của người khác.
- Dùng mục "Sao lưu dữ liệu" ở tab Tổng quan để xuất file và khôi phục khi đổi máy.
- Trước khi dùng, vào tab Thu/Chi tuần để đặt hạn mức mỗi tuần.

## Cập nhật app sau này
1. Sửa `index.html` (hoặc nhờ Claude sửa).
2. Trong `sw.js`, đổi `vi-thang-v1` thành `vi-thang-v2` (rồi v3...).
3. Tải lại thư mục lên chỗ đang đặt app. Điện thoại tự nhận bản mới khi mở app.

## Bước tiếp theo nếu muốn bán
Đưa lên App Store và Google Play cần tài khoản nhà phát triển (Apple khoảng 99 USD/năm, Google khoảng 25 USD một lần), máy chủ có tài khoản đăng nhập, và xin phép dùng dữ liệu giá vàng. Có thể đóng gói PWA này vào app store, hoặc viết lại bằng Flutter/React Native khi cần.
