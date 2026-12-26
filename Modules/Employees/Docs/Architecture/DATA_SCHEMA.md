# DATA_SCHEMA — Cấu trúc dữ liệu và quy tắc validation

**Trạng thái:** Schema logic đề xuất cho thiết kế; chưa có migration/model triển khai. Tên bảng/vật lý xem [DATABASE.md](DATABASE.md).

## 1. Quy tắc chung

- ID nghiệp vụ dùng chuỗi ổn định (`EMP-00001` hoặc UUID) và không tái sử dụng; khóa nội bộ dùng ID kỹ thuật.
- Mọi dữ liệu nhạy cảm (liên hệ, giấy tờ, CV, hợp đồng) có phân quyền trường; không trả về client nếu không cần.
- Ngày hiệu lực dùng ngày/ISO-8601 có timezone khi cần; không lưu thời gian hiệu lực dạng chuỗi tự do.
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

### 2.3. Transfer

`hr_transfers`: `employee_id`, `change_type`, `before`/`after` (snapshot có kiểm soát), `effective_from`, `reason`, `status` (`proposed`, `approved`, `rejected`, `applied`, `cancelled`), `approval_id`, `version`. Chặn chồng lấn; hồi tố cần duyệt và đối soát; lưu lý do từ chối/hủy.

### 2.4. Contract

`hr_contracts`: `employee_id`, `contract_type_id`, `status` (`draft`, `pending_approval`, `pending_signature`, `active`, `expired`, `terminated`), `effective_from`, `effective_to`, `approval_ref`, `signature_ref`, `version`.
`hr_contract_versions`: `contract_id`, `version_no`, `document_ref`, `checksum`, `signed_at`, `immutable`, `created_by`. Tệp đã ký không ghi đè; gia hạn tạo phiên bản mới; kiểm tra giao nhau theo policy.

### 2.5. Leave

`hr_leave_requests`: `employee_id`, `leave_type_id`, `start_at`, `end_at`, `timezone`, `status` (`draft`, `pending`, `approved`, `rejected`, `cancelled`, `expired`), `approver_id`, `reason`, `idempotency_key`, `version`.
`hr_leave_balances`: `employee_id`, `leave_type_id`, `period`, `entitled`, `used`, `pending`, `version`.
`hr_leave_transactions`: `request_id`, `delta`, `reason_code`, `idempotency_key` unique; ghi sau khi quyết định được lưu. Kiểm tra trùng lịch, số dư, phiên bản trong transaction; cập nhật khả dụng sau commit.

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

## 3. Quy tắc chống rò rỉ và toàn vẹn

- Không lưu CV thô, ảnh giấy tờ hoặc trích đoạn nhạy cảm trong log/audit; chỉ lưu tham chiếu và metadata cần thiết.
- Ground truth/span kỹ năng phải có nguồn và người xác nhận; không lấy output model làm nhãn.
- Không đưa dữ liệu chưa đồng ý vào training/evaluation; dataset AI cần manifest cutoff, nguồn, quyền và checksum.
- Mọi trạng thái chuyển tiếp phải có kiểm tra phiên bản; request trùng cùng mã chỉ tạo một hiệu ứng.
