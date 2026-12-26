# NON_FUNCTION_REQUIREMENTS — Yêu cầu phi chức năng module Employees

**Trạng thái:** Đang hiệu lực (yêu cầu/đề xuất, chưa phải kết quả đo) — yêu cầu phi chức năng module Employees.

**Nguồn chính:** `REQUIREMENTS.md` mục 8 và 13, `AI_REQUIREMENTS_STANDARD.md`. Các ngưỡng dưới đây là yêu cầu/đề xuất, chưa phải kết quả đo hay SLA đã cam kết.

## 1. Bảo mật và riêng tư

- Kiểm tra quyền server-side cho màn hình, URL trực tiếp, tải file, xuất báo cáo và job nền; kiểm tra module active.
- Dữ liệu nhân sự nhạy cảm có quyền trường riêng; quản lý trực tiếp không mặc nhiên xem toàn bộ hồ sơ.
- Không đưa mật khẩu, token, khóa tích hợp, CV thật, dữ liệu định danh hoặc checkpoint vào giao diện, log, prompt, báo cáo hay Git.
- AI: chỉ xử lý dữ liệu có consent, đúng mục đích; kiểm tra lại quyền/consent/phiên bản trước khi công bố; không gọi API bên thứ ba thay mô hình nội bộ.
- Secrets quản lý qua cấu hình môi trường, không hardcode trong code/tài liệu; xem `SECURITY.md`.

## 2. Hiệu năng và khả dụng

- Mục tiêu tham khảo từ yêu cầu gốc: ít nhất 90% API thông thường hoàn tất trong 5 giây với 100 người dùng đồng thời trên cấu hình và bộ dữ liệu được chốt; **chưa có phép đo xác nhận**.
- Tác vụ dài (nhập/xuất hàng loạt, báo cáo, AI) chạy nền khi vượt thời gian phản hồi thông thường; UI theo dõi được chờ/đang chạy/hoàn tất/thất bại/hết hiệu lực và mã tác vụ.
- Không tiết lộ dữ liệu khi phụ thuộc lỗi; trả trạng thái cần đối soát thay vì báo thành công giả.

## 3. Toàn vẹn và tin cậy

- Gửi lại cùng mã yêu cầu/sự kiện không tạo hiệu ứng nghiệp vụ lần hai; cùng mã khác nội dung bị từ chối.
- Kiểm tra phiên bản khi duyệt/cập nhật; khóa hoặc optimistic concurrency khi có hai người thao tác.
- Lưu vết người thao tác, thời điểm, trạng thái trước/sau, lý do với hành động nhạy cảm; không hard-delete lịch sử.
- Dữ liệu lịch sử phải tra cứu đúng thời điểm hiệu lực (ví dụ báo cáo cơ cấu ngày quá khứ).

## 4. Khả chuyển và vận hành

- Nghiệp vụ/lược đồ không phụ thuộc kiểu ENUM hoặc SQL riêng một DB; phải có kế hoạch kiểm tra tương thích MySQL/PostgreSQL/SQL Server theo đặc tả lõi, không tuyên bố đã đạt khi chưa test.
- Có migration trong module, backup/restore và retention theo chính sách chủ dữ liệu; thao tác phá hủy cần duyệt riêng.
- Có log/audit theo `LOGGING.md`, xử lý lỗi theo `ERROR_HANDLING.md`, test theo `TESTING.md`.

## 5. Yêu cầu riêng cho AI (tóm tắt cổng)

- Dữ liệu có manifest nguồn/cutoff/quyền, split chống rò rỉ, đủ quy mô sàn; không dựng test để đối phó.
- HR-AI-01: Extraction; HR-AI-02: Ranking/semantic search; có baseline mạnh nhất, ít nhất 2 ablation, 30 ca tích hợp, ≥20 lỗi phân tích; các ngưỡng theo `AI_REQUIREMENTS_STANDARD.md`.
- Mô hình tự huấn luyện/fine-tune thật, có checkpoint/checksum/version và khả năng tái lập; không dùng API ngoài thay phần học.
- Phải qua G0–G4, có trạng thái abstain và demo chấp nhận/từ chối/mất quyền/model down.
