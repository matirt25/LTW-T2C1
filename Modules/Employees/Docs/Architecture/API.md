# API — Quy ước API module Employees

**Trạng thái:** Đã triển khai source theo quy ước v2.0.0 trong worktree feature/employees-fr01-fr04; kiểm chứng HTTP/runtime cần chạy trên môi trường cô lập trước khi coi là đạt. Không suy diễn thêm endpoint ngoài source hiện có.

## 1. Quy ước chung

- Base web: `/modules/employees/...`; route phải qua middleware `auth`, `can:access Employees`, kiểm tra module active và policy theo bản ghi. API riêng chỉ thêm khi provider đăng ký route + middleware phù hợp.
- Response JSON thống nhất: `{ "data": ..., "meta": { "request_id": "<UUID>", "version": "2.0.0" } }` — `meta.request_id` là UUID sinh cho từng response, `meta.version` là phiên bản contract của module (`2.0.0`).
- Lỗi dùng envelope tại [CONTRACT.md](CONTRACT.md) §4, đầy đủ bốn trường chuẩn: `{ "error": { "code": "...", "message": "...", "fields": {}, "trace_id": "<UUID>", "retryable": false } }`. `fields` là map lỗi theo trường (rỗng khi không có), `trace_id` dùng để đối soát log, `retryable` chỉ `true` cho lỗi tạm thời (429/503).
- Phân trang bằng `page`, `per_page` có giới hạn; lọc/sắp xếp phải whitelist; không nhận `orderBy` thô từ client.
- Ghi dữ liệu nhận khóa chống trùng theo **một trong hai** cách, không nhận cách khác: header `Idempotency-Key` **hoặc** trường `request_id` (UUID) do client gửi. **Không** nhận `key` hay `idempotency_key` trong body.
- Thao tác ghi khác (không thuộc nhóm đã có khóa chống trùng) giữ kiểm tra phiên bản: bắt buộc gửi `version` hiện tại của bản ghi; lệch phiên bản trả `409`.
- Mã HTTP: xung đột phiên bản/idempotency `409`, thiếu quyền `403`, chưa đăng nhập `401`, validation `422`.
- Không trả về token, mật khẩu, dữ liệu nhạy cảm không cần thiết; che PII theo quyền.
- Tác vụ dài trả `202`/job id và endpoint trạng thái; không block request chờ AI/queue lâu.

## 2. Nhóm endpoint dự kiến

| Nhóm | Endpoint ví dụ | Quyền/chú ý |
|---|---|---|
| Nhân viên | `GET /modules/employees/employees`, `POST /employees`, `GET /employees/{id}`, `PATCH /employees/{id}` | HR theo đơn vị; nhân viên chỉ xem bản thân theo trường cho phép |
| Tổ chức | `GET/POST /departments`, `/positions` | Quản trị theo quyền; kiểm tra tham chiếu |
| Tiếp nhận | `GET/POST /onboardings`, `POST /onboardings/{id}/confirm` | Idempotency; duyệt sớm giữ `pending_onboarding` + stage `approved`, chỉ kích hoạt đúng `start_date` (xem SPECIFICATION UC-01) |
| Điều chuyển | `GET/POST /transfers`, `POST /transfers/{id}/approve` | Kiểm tra chồng lấn, ngày hiệu lực, quyền duyệt; **không** áp dụng sớm trước `effective_date` |
| Hợp đồng | `GET/POST /contracts`, `POST /contracts/{id}/renew`, `/sign` | Không ghi đè tệp đã ký; upload/download theo quyền |
| Nghỉ phép | `GET/POST /leave-requests`, `POST /leave-requests/{id}/approve` | Kiểm tra số dư, trùng lịch, phiên bản; giữ `approver_id` gốc cho đơn chờ/hủy khi người đó còn quyền active cùng công ty; cập nhật khả dụng sau commit |
| Nghỉ việc | `GET/POST /offboardings`, `POST /offboardings/{id}/handover` | Thu hồi quyền theo mốc; retry idempotent |
| Kỹ năng/AI | `POST /ai/skill-suggestions`, `POST /ai/course-recommendations`, `GET /ai/runs/{id}` | Consent, quyền, model nội bộ; trả đề xuất chờ xác nhận |
| Danh mục | `GET /skills`, `/courses`, `/leave-types` | Chỉ đọc theo quyền; dữ liệu danh mục được seed/duyệt |

## 3. Chi tiết nghiệp vụ quan trọng

- `POST` nghiệp vụ phải kiểm tra khóa tự nhiên + idempotency; cùng khóa khác payload trả `409`. Khóa lấy từ header `Idempotency-Key` hoặc `request_id` (UUID); từ chối `422` nếu client gửi `key`/`idempotency_key` trong body.
- Không dùng `$request->all()` mass assignment; chỉ nhận trường whitelist qua Request/DTO.
- `GET /employees/{id}` phải kiểm tra policy theo đơn vị/quan hệ quản lý/trường nhạy cảm, kể cả khi đoán ID.
- Endpoint AI chỉ nhận mã tham chiếu nguồn và phạm vi consent do server xác minh; không nhận toàn bộ CV trong log hay query string.
- Ngày hiệu lực trong request/response dùng `YYYY-MM-DD`; thời điểm dùng ISO-8601 UTC. `employee_id` trong payload liên module là UUID.
- Schema máy đọc (OpenAPI/JSON Schema) sẽ được bổ sung khi chốt endpoint; xem `CONTRACT.md` cho contract giữa module.

## 4. Đối chiếu hiện trạng triển khai 2.0.0

Các thay đổi đã được đưa vào source trong worktree (chưa kiểm chứng runtime):

- `App/Http/WorkflowResponses.php` trả `meta.version = 2.0.0`; `meta.request_id` và `trace_id` là UUID sinh mỗi response.
- Các Request workflow chỉ nhận header `Idempotency-Key` hoặc body `request_id` (UUID); body `key`/`idempotency_key` bị từ chối.
- Onboarding/Movement API dùng middleware response chung; mã lỗi theo nghĩa không phụ thuộc status HTTP.
- `GET /api/modules/employees/reports/history` trả `{ data: [...bản ghi], meta: { request_id, version: "2.0.0", as_of_date } }`; consumer cần đọc `meta.as_of_date` thay vì trường `as_of_date` cũ ở cấp ngoài.
