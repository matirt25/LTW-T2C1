# DESIGN — Quy định thiết kế UI/UX module Employees

**Trạng thái:** Định hướng thiết kế; chưa có giao diện nghiệp vụ hoàn chỉnh (chỉ có route/ví dụ mẫu hiện có). Không có screenshot/figma đã duyệt trong tài liệu này.

## 1. Nguyên tắc chung

- Giao diện theo phong cách ERP hiện đại, ưu tiên rõ ràng nghiệp vụ hơn trang trí; giữ nhất quán với layout ERP.Core nếu có.
- Sidebar/topbar có module name, tìm kiếm, thông báo, tài khoản; trạng thái module tắt phải hiển thị rõ và không cho thao tác.
- Hiển thị trạng thái `loading`, rỗng, lỗi, thành công, chờ duyệt; thông báo lỗi nêu hành động tiếp theo, không lộ chi tiết hệ thống.
- Dữ liệu nhạy cảm ẩn theo quyền trường; không hiển thị token, mật khẩu, toàn bộ CV/giấy tờ ở màn hình không cần thiết.
- Mọi hành động ghi phải có xác nhận khi không thể hoàn tác; hiển thị phiên bản/xung đột khi có cập nhật đồng thời.

## 2. Bản đồ màn hình theo Use Case

| Nhóm | Màn hình dự kiến | Nội dung chính |
|---|---|---|
| Dashboard | Tổng quan nhân sự | Chỉ số theo quyền, việc chờ duyệt, cảnh báo hợp đồng |
| Nhân viên | Danh sách, thẻ, chi tiết, tạo/sửa | Tabs tổng quan, công việc, hợp đồng, nghỉ phép, tài liệu, kỹ năng, lịch sử |
| Tổ chức | Phòng ban, chức danh | Danh mục, quan hệ quản lý |
| Tiếp nhận (UC-01) | Onboarding list/detail | Checklist giấy tờ, trạng thái chờ, xác nhận |
| Điều chuyển (UC-02) | Transfer list/form | So sánh trước/sau, ngày hiệu lực, duyệt/từ chối |
| Hợp đồng (UC-03) | Contract list/detail | Phiên bản, trạng thái ký, gia hạn, tải file theo quyền |
| Nghỉ phép (UC-04) | Đơn nghỉ, lịch, số dư | Kiểm tra trùng lịch, trạng thái duyệt, cảnh báo giao ca |
| Nghỉ việc (UC-05) | Offboarding detail | Bàn giao công việc/tài sản, thu hồi quyền, mốc kết thúc |
| Kỹ năng/AI (UC-06) | Skill profile, suggestion review | Nguồn trích đoạn, độ tin cậy, chấp nhận/từ chối/sửa |
| Đào tạo/AI (UC-07) | Career goals, recommendations | Top-5 khóa, lý do, điều kiện tiên quyết, phản hồi |
| Hành chính | Phê duyệt, báo cáo, cấu hình | Trung tâm yêu cầu, báo cáo theo quyền |

## 3. Quy tắc UX cho từng trạng thái

- **Form dài:** chia bước theo Use Case nhưng server vẫn kiểm tra toàn bộ; không mất dữ liệu khi lỗi validation.
- **Bảng danh sách:** phân trang, lọc theo đơn vị/trạng thái/ngày, hiển thị rõ đơn vị thời gian và timezone.
- **Phê duyệt:** hiển thị người yêu cầu, căn cứ, bản trước/sau, lý do; nút duyệt/từ chối chỉ hiện khi có quyền.
- **AI:** luôn ghi rõ là đề xuất, kèm nguồn/độ tin cậy; không tự động điền thành dữ liệu chính thức; có nút từ chối và trạng thái abstain.
- **Lỗi quyền/phiên bản:** hiển thị thông điệp an toàn, không tiết lộ bản ghi khác; hướng dẫn tải lại/liên hệ quản lý.

## 4. Accessibility và responsive

- Đủ contrast, label cho input, thao tác bàn phím cho menu/form, thông báo lỗi liên kết trường.
- Hỗ trợ màn hình nhỏ ở mức cần thiết (danh sách và form chính); không che dữ liệu quan trọng khi responsive.
- Chuẩn chi tiết sẽ được chốt cùng đội frontend khi triển khai; tài liệu này không khẳng định đã đạt WCAG hay đã kiểm thử trình duyệt.
