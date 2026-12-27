# DATA_SCHEMA — Cấu trúc dữ liệu và quy tắc validation

**Trạng thái:** Schema logic đã được triển khai theo contract 2.0.0 trong source/worktree cho HR-FR-01…HR-FR-04; migration và dữ liệu cũ cần kiểm chứng trên DB cô lập. Tên bảng/vật lý xem [DATABASE.md](DATABASE.md).

## 1. Quy tắc chung

- ID nghiệp vụ dùng chuỗi ổn định (`EMP-00001` hoặc UUID) và không tái sử dụng; khóa nội bộ dùng ID kỹ thuật. Trong dữ liệu trao đổi liên module, `employee_id` là **UUID** của `emp_employees.id`, không dùng `employee_code`.
- Mọi dữ liệu nhạy cảm (liên hệ, giấy tờ, CV, hợp đồng) có phân quyền trường; không trả về client nếu không cần.
- **Kiểu thời gian:** trường ngày hiệu lực (`start_date`, `effective_date`, `effective_from`, `effective_to` khi tính theo ngày) lưu và trao đổi dạng `YYYY-MM-DD`; trường thời điểm (`occurred_at`, `starts_at`, `ends_at`, `approved_at`, `activated_at`) dùng ISO-8601 UTC (`...Z`). Không lưu thời gian hiệu lực dạng chuỗi tự do, không trộn ngày và thời điểm trong cùng một trường.
- `source_version` là số nguyên (integer), tăng theo phiên bản bản ghi nguồn; dùng cho chống trùng và kiểm tra phiên bản.
- Validation ở server là bắt buộc; client chỉ hỗ trợ nhập liệu.
- Trạng thái lưu dạng chuỗi chuẩn trong code (Enum), không dùng ENUM DB đặc thù.

## 2. Thực thể chính

### 2.1. Employee / Assignment

| Trường logic | Kiểu | Bắt buộc | Quy tắc |
|---|---|---|---|
| `employee_code` | string | Có | Duy nhất; không rỗng; không đổi tùy tiện sau khi cấp |
| `full_name` | string | Có | Chuẩn hóa khoảng trắng; không log toàn bộ ở mức thấp |
| `contact` | object | Có một phần | Email/điện thoại hợp lệ; phân quyền hiển thị |
| `department_id`, `position_id`, `manager_id` | ref | Có khi kích hoạt | Phải thuộc đơn vị/quyền hợp lệ |
| `start_date` | date | Có | Ngày bắt đầu làm việc; kiểm tra mốc hiệu lực |
| `status` | enum | Có | `pending_onboarding`, `active`, `suspended`, `offboarded` |
| `version` | integer | Có | Tăng khi cập nhật; dùng kiểm tra xung đột |

`hr_assignments` lưu lịch sử `department_id`, `position_id`, `manager_id`, `effective_from`, `effective_to`, `reason`, `approval_id`, `source_version`. Không ghi đè quá khứ; kiểm tra chồng lấn theo chính sách.

### 2.2. Onboarding

`hr_onboardings`: `employee_ref`, `status` (`draft`, `waiting_documents`, `pending_approval`, `active`, `rejected`), `start_date`, `request_id` (idempotency), `approved_by`, `approved_at`, `version`.

`hr_onboarding_tasks`: loại giấy tờ/việc, `required`, trạng thái, tài liệu tham chiếu, người xác nhận. Không suy diễn đủ hồ sơ chỉ vì người dùng gửi đủ trường schema.

**Duyệt sớm (đã triển khai trong source — HR-FR-01):** duyệt trước `start_date` tách làm hai mốc dữ liệu: (a) ghi quyết định duyệt (`approved_by`, `approved_at`, giai đoạn tiếp nhận `approved`) nhưng **giữ trạng thái nhân viên `pending_onboarding`**, `activated_at` còn trống; (b) chỉ khi tới `start_date` (ngày chính thức vào làm đã đăng ký) mới chuyển `active`, đặt `activated_at` và mới tạo handoff cấp quyền. Không cấp tài khoản/quyền sớm và không đặt `activated_at` theo thời điểm duyệt. Source đã tách duyệt và kích hoạt theo `start_date` (chờ kiểm chứng runtime).

### 2.3. Transfer

`hr_transfers`: `employee_id`, `change_type`, `before`/`after` (snapshot có kiểm soát), `effective_from`, `reason`, `status` (`proposed`, `approved`, `rejected`, `applied`, `cancelled`), `approval_id`, `version`. Chặn chồng lấn; hồi tố cần duyệt và đối soát; lưu lý do từ chối/hủy.

**Không áp dụng sớm (đã triển khai trong source — HR-FR-02):** `effective_from` là ngày hiệu lực dạng `YYYY-MM-DD`; bản ghi ở trạng thái `approved` **chưa** thay đổi phân công, quyền hay báo cáo hiện tại. Chỉ tại mốc `effective_from` mới ghi lịch sử phân công mới, chuyển `applied` và tạo bản ghi tích hợp theo contract 2.0.0. Không có cờ "áp dụng sớm" và không suy ra hiệu lực từ thời điểm duyệt.

### 2.4. Contract

`hr_contracts`: `employee_id`, `contract_type_id`, `status` (`draft`, `pending_approval`, `pending_signature`, `active`, `expired`, `terminated`), `effective_from`, `effective_to`, `approval_ref`, `signature_ref`, `version`.
`hr_contract_versions`: `contract_id`, `version_no`, `document_ref`, `checksum`, `signed_at`, `immutable`, `created_by`. Tệp đã ký không ghi đè; gia hạn tạo phiên bản mới; kiểm tra giao nhau theo policy.

### 2.5. Leave

`hr_leave_requests`: `employee_id`, `leave_type_id`, `start_at`, `end_at`, `timezone`, `status` (`draft`, `pending`, `approved`, `rejected`, `cancelled`, `expired`), `approver_id`, `reason`, `idempotency_key`, `version`.

`hr_leave_balances`: `employee_id`, `leave_type_id`, `period`, `entitled`, `used`, `pending`, `version`.
`hr_leave_transactions`: `request_id`, `delta`, `reason_code`, `idempotency_key` unique; ghi sau khi quyết định được lưu. Kiểm tra trùng lịch, số dư, phiên bản trong transaction; cập nhật khả dụng sau commit.

**Giữ người duyệt gốc (đã triển khai trong source — HR-FR-04):** `approver_id` là người duyệt được gán khi đơn được gửi và **không bị ghi đè** khi đơn còn chờ hoặc khi hủy, chừng nào người đó vẫn `active` cùng công ty và còn quyền duyệt. Nếu người đó mất quyền (không còn `active`/không còn quyền duyệt/khác công ty), hệ thống **không tự chọn người thay thế**: đơn chuyển sang chờ HR đối soát (ghi nhận lý do, giữ nguyên `approver_id` cũ) cho tới khi HR chỉ định người xử lý. Source đã giữ `approver_id` gốc và đánh dấu chờ HR đối soát khi người duyệt mất quyền (chờ kiểm chứng runtime).

### 2.6. Offboarding

`hr_offboardings`: `employee_id`, `exit_date`, `status`, `approval_id`, `access_revoked_at`, `closed_at`, `version`.
`hr_handover_tasks`: công việc/tài sản, người nhận, trạng thái, bằng chứng xác nhận, `idempotency_key`; retry không ghi nhận bàn giao hai lần. Không trì hoãn thu hồi quyền chỉ vì còn tài sản chưa trả.

### 2.7. Skills và AI

| Thực thể | Trường/quy tắc chính |
|---|---|
| `hr_skills` | `canonical_code`, `label`, `taxonomy_version`, `status`; mã chuẩn duy nhất theo version |
| `hr_skill_aliases` | `skill_id`, `alias`, ngôn ngữ; dùng cho linking; không tự tạo skill mới khi không chắc |
| `hr_employee_skills` | `employee_id`, `skill_id`, nguồn xác nhận, `confirmed_by`, `confirmed_at`, `source_version`; chỉ từ xác nhận người dùng/HR |
| `hr_skill_suggestions` | `employee_id`, `input_snapshot`, `model_version`, `source_version`, `evidence_span/page`, `confidence`, `status` (`proposed`, `accepted`, `rejected`, `stale`, `abstained`) |
| `hr_career_goals` | kỹ năng mục tiêu, mức mong muốn, trạng thái, consent |
| `hr_courses` / `hr_course_skills` | khóa học, kỹ năng đạt được, điều kiện tiên quyết, trạng thái mở/đóng |
| `hr_recommendations` | context, top-5, `model_version`, `source_version`, lý do, trạng thái; không tự ghi danh |
| `hr_recommendation_feedback` | lựa chọn/từ chối/đánh giá; không suy diễn thiếu click là thiếu năng lực |
| `hr_ai_runs` | `request_id`, model, input snapshot hash, trạng thái, lỗi, checksum; phục vụ audit/retry |
| `hr_consents` | phạm vi dữ liệu, mục đích, thời điểm cấp/rút, phiên bản; kiểm tra trước khi chạy/công bố |

### 2.8. Bản ghi tích hợp (`emp_integration_handoffs`) — contract 2.0.0

| Trường logic | Kiểu | Quy tắc |
|---|---|---|
| `event_id` | UUID (duy nhất) | Sinh một lần khi tạo; **giữ nguyên** khi gửi lại và khi chuyển đổi dữ liệu cũ |
| `contract_version` | string | `2.0.0`; bản ghi cũ `1.0.0` hoặc chưa có envelope được chuyển theo [CONTRACT](CONTRACT.md) §6 |
| `source` | string | `employees` |
| `target_module` | string | Chữ thường (`planning`, `timesheets`, `project`, `documents`, `sign`, `identityaccess`) |
| `handoff_type` / `event_type` | string | Giữ nguyên giá trị đang dùng, không đổi tên trong đợt chuyển 2.0.0 |
| `occurred_at` | ISO-8601 UTC | Thời điểm nghiệp vụ phát sinh, không phải thời điểm gửi lại |
| `requirement` | string | `HR-MF-01`…`HR-MF-05` |
| `source_id` | UUID | ID bản ghi nghiệp vụ nguồn |
| `payload` | JSON | Chứa envelope 2.0.0 + `employee_id` (UUID) + `source_version` (integer) + trường riêng từng loại sự kiện |
| `idempotency_key` | string (duy nhất) | Chỉ dẫn xuất từ bộ (nguồn, `source_id`, `source_version`, đích, loại sự kiện); xem CONTRACT §2.2 |
| `status` | enum | `pending`, `dispatched`, `confirmed`, `failed`; chỉ consumer xác nhận mới đặt `confirmed` |
| `status_reason` | string | Lý do chờ/thất bại để đối soát; không chứa PII |

Ràng buộc: `event_id` duy nhất; `idempotency_key` duy nhất; bản ghi `confirmed` là lịch sử đối soát và **không bị sửa** bởi lệnh chuyển đổi. Không xóa cứng bản ghi tích hợp khi chưa có chính sách lưu trữ được duyệt.

### 2.9. Chuyển đổi dữ liệu cũ

Chuyển đổi chỉ thực hiện qua lệnh có kiểm soát: mặc định dry-run, chỉ ghi khi có cờ `--apply`, giữ `event_id`, không sửa bản ghi đã hoàn tất (chi tiết: [CONTRACT](CONTRACT.md) §6). Vì vậy schema phải đọc được cả bản ghi 1.0.0/payload phẳng và bản ghi 2.0.0 trong giai đoạn chuyển; không thêm cột bắt buộc (`NOT NULL`) áp lên bản ghi đã `confirmed`.

## 3. Quy tắc chống rò rỉ và toàn vẹn

- Không lưu CV thô, ảnh giấy tờ hoặc trích đoạn nhạy cảm trong log/audit; chỉ lưu tham chiếu và metadata cần thiết.
- Ground truth/span kỹ năng phải có nguồn và người xác nhận; không lấy output model làm nhãn.
- Không đưa dữ liệu chưa đồng ý vào training/evaluation; dataset AI cần manifest cutoff, nguồn, quyền và checksum.
- Mọi trạng thái chuyển tiếp phải có kiểm tra phiên bản; request trùng cùng mã chỉ tạo một hiệu ứng.
