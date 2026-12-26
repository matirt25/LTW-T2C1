# API — Quy ước API module Employees

**Trạng thái:** Đặc tả thiết kế đề xuất; chưa có endpoint nghiệp vụ nào được triển khai ngoài route mẫu `/modules/employees/examples`. Không suy diễn route thật từ tài liệu này.

## 1. Quy ước chung (đề xuất)

- Base web: `/modules/employees/...`; route phải qua middleware `auth`, `can:access Employees`, kiểm tra module active và policy theo bản ghi. API riêng chỉ thêm khi provider đăng ký route + middleware phù hợp.
- Response JSON thống nhất: `{ "data": ..., "meta": { "request_id": "...", "version": "..." } }`; lỗi dùng envelope tại `Docs/Architecture/CONTRACT.md` §4, bổ sung `fields` ở tầng module khi cần: `{ "error": { "code": "...", "message": "...", "fields": {}, "trace_id": "...", "retryable": false } }`.
- Phân trang bằng `page`, `per_page` có giới hạn; lọc/sắp xếp phải whitelist; không nhận `orderBy` thô từ client.
- Ghi dữ liệu nhận `Idempotency-Key` hoặc `request_id`; xung đột phiên bản trả `409`, thiếu quyền `403`, chưa đăng nhập `401`, validation `422`.
- Không trả về token, mật khẩu, dữ liệu nhạy cảm không cần thiết; che PII theo quyền.
- Tác vụ dài trả `202`/job id và endpoint trạng thái; không block request chờ AI/queue lâu.

## 2. Nhóm endpoint dự kiến

| Nhóm | Endpoint ví dụ | Quyền/chú ý |
|---|---|---|
| Nhân viên | `GET /modules/employees/employees`, `POST /employees`, `GET /employees/{id}`, `PATCH /employees/{id}` | HR theo đơn vị; nhân viên chỉ xem bản thân theo trường cho phép |
| Tổ chức | `GET/POST /departments`, `/positions` | Quản trị theo quyền; kiểm tra tham chiếu |
| Tiếp nhận | `GET/POST /onboardings`, `POST /onboardings/{id}/confirm` | Idempotency; giữ trạng thái chờ nếu thiếu hồ sơ |
| Điều chuyển | `GET/POST /transfers`, `POST /transfers/{id}/approve` | Kiểm tra chồng lấn, ngày hiệu lực, quyền duyệt |
| Hợp đồng | `GET/POST /contracts`, `POST /contracts/{id}/renew`, `/sign` | Không ghi đè tệp đã ký; upload/download theo quyền |
| Nghỉ phép | `GET/POST /leave-requests`, `POST /leave-requests/{id}/approve` | Kiểm tra số dư, trùng lịch, phiên bản; cập nhật khả dụng sau commit |
| Nghỉ việc | `GET/POST /offboardings`, `POST /offboardings/{id}/handover` | Thu hồi quyền theo mốc; retry idempotent |
| Kỹ năng/AI | `POST /ai/skill-suggestions`, `POST /ai/course-recommendations`, `GET /ai/runs/{id}` | Consent, quyền, model nội bộ; trả đề xuất chờ xác nhận |
| Danh mục | `GET /skills`, `/courses`, `/leave-types` | Chỉ đọc theo quyền; dữ liệu danh mục được seed/duyệt |

## 3. Chi tiết nghiệp vụ quan trọng

- `POST` nghiệp vụ phải kiểm tra khóa tự nhiên + idempotency; cùng key khác payload trả `409`.
- Không dùng `$request->all()` mass assignment; chỉ nhận trường whitelist qua Request/DTO.
- `GET /employees/{id}` phải kiểm tra policy theo đơn vị/quan hệ quản lý/trường nhạy cảm, kể cả khi đoán ID.
- Endpoint AI chỉ nhận mã tham chiếu nguồn và phạm vi consent do server xác minh; không nhận toàn bộ CV trong log hay query string.
- Schema máy đọc (OpenAPI/JSON Schema) sẽ được bổ sung khi chốt endpoint; xem `CONTRACT.md` cho contract giữa module.
