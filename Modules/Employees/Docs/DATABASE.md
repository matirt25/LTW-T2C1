# DATABASE — Nguyên tắc và schema đề xuất

**Trạng thái:** Thiết kế logic đề xuất; chưa tạo migration nghiệp vụ nào. Schema chi tiết trường/validation: [DATA_SCHEMA.md](DATA_SCHEMA.md).

## 1. Nguyên tắc

- Mỗi bảng nghiệp vụ đặt trong `Modules/Employees/Database/Migrations`, tiền tố `hr_` để tránh xung đột.
- Dùng Schema Builder/Eloquent; tránh ENUM đặc thù và SQL phụ thuộc một driver. Ghi rõ DB đã kiểm thử.
- Khóa ngoại/index tên ngắn gọn; ràng buộc duy nhất cho mã nghiệp vụ, idempotency key, phiên bản.
- Thao tác nhiều bước dùng transaction, kiểm tra phiên bản, khóa/optimistic concurrency khi cần.
- Không hard-delete lịch sử nhân sự/hợp đồng; lưu trạng thái, lý do, hiệu lực và audit.
- Không lưu file nhị phân, CV, hợp đồng trong DB nếu chưa có chính sách lưu trữ; chỉ lưu tham chiếu + metadata/checksum.

## 2. Nhóm bảng đề xuất

| Nhóm | Bảng đề xuất | Vai trò |
|---|---|---|
| Tổ chức | `hr_departments`, `hr_positions`, `hr_employees`, `hr_employee_contacts`, `hr_assignments` | Hồ sơ, phòng ban, chức danh, lịch sử phân công |
| Tài liệu | `hr_employee_documents` | Tham chiếu tài liệu, loại, checksum, quyền truy cập |
| Tiếp nhận | `hr_onboardings`, `hr_onboarding_tasks` | Hồ sơ tiếp nhận và checklist |
| Điều chuyển | `hr_transfers` | Đề nghị/duyệt/áp dụng thay đổi có ngày hiệu lực |
| Hợp đồng | `hr_contract_types`, `hr_contracts`, `hr_contract_versions` | Hợp đồng, phiên bản, trạng thái ký/hiệu lực |
| Nghỉ phép | `hr_leave_types`, `hr_leave_policies`, `hr_leave_balances`, `hr_leave_requests`, `hr_leave_transactions` | Yêu cầu, số dư, giao dịch phép, lịch sử |
| Nghỉ việc | `hr_offboardings`, `hr_handover_tasks`, `hr_asset_returns` | Nghỉ việc, bàn giao, tài sản |
| Kỹ năng/AI | `hr_skills`, `hr_skill_aliases`, `hr_employee_skills`, `hr_skill_suggestions`, `hr_career_goals`, `hr_courses`, `hr_course_skills`, `hr_recommendations`, `hr_recommendation_feedback`, `hr_ai_runs`, `hr_consents` | Taxonomy, đề xuất, gợi ý, consent, lịch sử suy luận |
| Kiểm soát | `hr_approvals`, `hr_audit_logs`, `hr_integration_events` | Phê duyệt, audit, sự kiện đối soát |

## 3. Quan hệ và ràng buộc chính

- `hr_employees` 1-n `hr_assignments` (theo thời gian hiệu lực), 1-n `hr_employee_documents`.
- `hr_contracts` 1-n `hr_contract_versions`; bản đã ký bất biến nội dung.
- `hr_leave_requests` tham chiếu `hr_leave_balances`; ghi `hr_leave_transactions` có mã idempotency duy nhất.
- `hr_skill_suggestions` tách khỏi `hr_employee_skills`; chỉ kỹ năng được xác nhận mới vào hồ sơ chính thức.
- `hr_consents` có trạng thái, phạm vi, thời điểm cấp/rút; job AI kiểm tra lại trước khi công bố.
- Unique/index tối thiểu: mã nhân viên, mã yêu cầu idempotency, `event_id`, `source_version` của tích hợp.

## 4. Migration và vận hành

- Tên migration rõ mục đích, không sửa migration đã chạy production để giải quyết conflict; tạo migration mới.
- Seeders chỉ tạo danh mục/quyền và dữ liệu giả được duyệt; không seed dữ liệu cá nhân thật.
- Backup/restore, retention và xóa dữ liệu theo chính sách sẽ chốt với chủ dữ liệu; chưa tự động hard-delete.
- Ghi chú: bảng `training_*` của runtime mẫu không được dùng làm bảng nghiệp vụ Employees.
