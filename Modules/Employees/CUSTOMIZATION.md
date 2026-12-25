# Khai báo custom Employees — HR-FR-01 (Tiếp nhận nhân viên mới)

- **Mã thay đổi / người phụ trách:** `HR-FR-01` / Nhóm Employees
- **FR, MF, AC, RQ liên quan:** `HR-FR-01` → `HR-MF-01` → `HR-AC-01` & `HR-RQ-CORE-01`
- **Phần mềm tham khảo:** Odoo 18 — New employees (`https://www.odoo.com/documentation/18.0/applications/hr/employees/new_employee.html`), tham chiếu cấu trúc hồ sơ nhân viên, đơn vị, chức danh, quản lý và ngày bắt đầu làm việc.
- **Phần giữ nguyên từ nguồn / phần cần chủ nghiệp vụ xác nhận (`TODO(G0)`):**
  - Danh mục hồ sơ onboarding bắt buộc mặc định được đặt trong `Config/options.php` (`TODO(G0): chủ nghiệp vụ xác nhận danh mục chính thức theo đơn vị/loại nhân sự`).
  - Chính sách phân quyền PII chi tiết (vai trò nào được gán `employees.pii.view` / `employees.pii.manage`) cấu hình qua Spatie Permission (`TODO(G0): chốt ma trận phân quyền theo quy chế công ty`).
  - Tích hợp bàn giao cấp tài khoản/quyền liên phân hệ (Planning, Timesheets/Project, Identity) chưa có đầu nhận chính thức → lưu bản ghi `emp_integration_handoffs` ở trạng thái `pending`, không mock thành công (`TODO(G0): chốt hợp đồng consumer và cơ chế xác nhận`).
  - Quy tắc consent cho resume/AI: mặc định `ai_processing_consent = false`; resume chưa có consent không đủ điều kiện đưa vào pipeline `HR-AI-01` (`TODO(G0): chốt biểu mẫu văn bản đồng ý theo pháp lý`).
- **Phạm vi triển khai đợt này:**
  - End-to-end `HR-MF-01`: Migration đa CSDL, Eloquent Models, PHP Enums, Policy/ACL (tách quyền PII & self-view), `OnboardingService` (DB transaction, idempotency key + creation hash, optimistic locking `version`, audit log bất biến, handoff `pending` sau commit), Web Controllers/Views, JSON API Controllers/Resources, Seeder và bộ kiểm thử tự động chứng minh `HR-AC-01`.
  - **Chưa triển khai trong đợt này:** `HR-MF-02`..`HR-MF-05` và model tự huấn luyện `HR-AI-01`/`HR-AI-02` (thuộc các task riêng).
- **Route, method, middleware:**
  - Web (`/modules/employees`, `/modules/employees/onboarding/...`): bọc `web`, `module.active:Employees` (từ scanner lõi) + `auth`, `can:access Employees`. Giữ nguyên toàn bộ route mẫu `/modules/employees/examples`.
  - API (`/api/modules/employees/onboarding/...`): bọc `api`, `auth:sanctum`, `module.active:Employees`, `can:access Employees`.
- **Vai trò & Permission:**
  - `access Employees`, `employees.onboarding.view`, `employees.onboarding.create`, `employees.onboarding.submit`, `employees.onboarding.approve`, `employees.pii.view`, `employees.pii.manage`, `employees.documents.download`.
- **Bảng dữ liệu mới (tương thích MySQL / PostgreSQL / SQL Server, không dùng DB ENUM):**
  - `emp_companies`, `emp_departments`, `emp_positions`, `emp_employees`, `emp_employee_pii`, `emp_onboarding_checklist_items`, `emp_employee_documents`, `emp_onboarding_audits`, `emp_integration_handoffs`.
- **Kiểm tra & khôi phục:**
  - Migration hỗ trợ `down()` xóa sạch các bảng `emp_*` theo thứ tự khóa ngoại ngược.
  - Chạy kiểm thử: `docker compose --profile mysql exec -T app php Modules/Employees/Tests/verify_onboarding.php` và kiểm thử mẫu lõi `docker compose --profile mysql exec -T app php tests/Training/verify.php`.


---

## Bổ sung thay đổi — HR-FR-02 (Điều chuyển & biến động nhân sự)

- **FR, MF, AC, RQ liên quan:** `HR-FR-02` → `HR-MF-02` → `HR-AC-02` & `HR-RQ-CORE-02`
- **Phần mềm tham khảo:** Odoo 18 — Departments (`https://www.odoo.com/documentation/18.0/applications/hr/employees/departments.html`), kết hợp hợp đồng `HR-RQ-CORE-02` (lưu lịch sử hiệu lực `valid_from`/`valid_to`, không ghi đè quá khứ, không áp dụng sớm điều chuyển tương lai, duyệt/đối soát riêng cho biến động hồi tố).
- **Các điểm cần chủ nghiệp vụ xác nhận (`TODO(G0)`):**
  - Giới hạn số ngày hồi tố tối đa (`retroactive_movement_max_days` trong `Config/options.php`, hiện để `null` nhưng luôn yêu cầu quyền `employees.movements.approve_retroactive` và ghi chú đối soát bắt buộc).
  - Chính sách phê duyệt đa cấp theo đơn vị đi/đơn vị đến.
  - Consumer đồng bộ sang phân hệ `Planning`: tái sử dụng bảng `emp_integration_handoffs` với trạng thái `pending` kèm `source_employee_id`, `event_id`, `effective_date`, `source_version` (không mock thành công giả).
- **Bảng dữ liệu mới (đa CSDL, không dùng DB `ENUM`):**
  - `emp_employee_movements`, `emp_employee_work_histories`, `emp_movement_audits` (và tái sử dụng `emp_integration_handoffs`).
- **Route & Command mới:**
  - Web: `/modules/employees/transfers/...` và `/modules/employees/reports/history` (bọc `web`, `module.active:Employees`, `auth`, `can:access Employees`).
  - API: `/api/modules/employees/transfers/...` và `/api/modules/employees/reports/history` (bọc `api`, `auth:sanctum`, `module.active:Employees`, `can:access Employees`).
  - Command: `php artisan employees:apply-due-movements` áp dụng các đề nghị đã duyệt khi đến `effective_date`.
- **Kiểm thử:** `docker compose --profile mysql exec -T app php Modules/Employees/Tests/verify_movement.php`.
