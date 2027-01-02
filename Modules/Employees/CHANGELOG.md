# CHANGELOG — Employees

## Chưa phát hành

- HR-FR-04 dùng múi giờ đơn nghỉ để tính ngày hiệu lực khi chuyển handoff sang v2 và khi rà lại bản ghi chưa xác nhận có thời điểm UTC. Giữ nguyên thời điểm, bỏ qua bản ghi thiếu tham chiếu hoặc múi giờ hợp lệ để đối soát.

**Bản tạm thời, chưa hoàn thiện.** Theo dõi tiến độ của module, không phải lịch sử phát hành.

## Triển khai contract 2.0.0 cho HR-FR-01…HR-FR-04 (chưa kiểm chứng runtime)

Trạng thái: mã nguồn và test đã được sửa trong worktree theo [CONTRACT.md](Docs/Architecture/CONTRACT.md) §2/§6 và [API.md](Docs/Architecture/API.md) §1. **Chưa chạy kiểm chứng runtime** — xem mục "Chưa kiểm chứng" ở cuối phần này.

### Envelope handoff 2.0.0 dùng chung FR01–FR04

- Thêm `App/Services/EmployeeHandoff.php:16` làm envelope 2.0.0 duy nhất cho HR-FR-01…HR-FR-04: `contract_version`, `event_id`, `source=employees`, `target` chữ thường, `event_type` giữ nguyên tên cũ, `occurred_at` ISO-8601 UTC (`…Z`), `requirement`, `source_id`, `payload.employee_id` (UUID) + `payload.source_version` (`:99`, `:124`).
- `requirement` truyền tường minh từ nơi gọi (`queue()` `:26`), không suy luận từ `target`.
- Khóa chống trùng `idempotencyKey()` (`:68`) chỉ sinh từ bộ (nguồn, `source_id`, `source_version`, `target`, `event_type`); rút gọn bằng sha256 khi vượt 120 ký tự của cột `idempotency_key`.
- `PendingAccessProvisioningHandoff` (HR-MF-01, `App/Services/Onboarding/…:36`) và `PendingMovementPlanningHandoff` (HR-MF-02, `App/Services/Transfer/…:39`) dùng chung envelope và khóa trên; `ContractWorkflow` (HR-MF-03, `:220`) và `LeaveWorkflow` (HR-MF-04, `:310`) gọi signature mới; HR-MF-04 gửi `effective_from`/`effective_to` dạng `YYYY-MM-DD` kèm `starts_at`/`ends_at` ISO-8601 UTC.

### API response / error / idempotency

- `App/Http/WorkflowResponses.php:22`: `meta = { request_id, version }` với `version = 2.0.0` (`:47`); error envelope `{ code, message, fields, trace_id, retryable }` (`:77`), mã lỗi theo nghĩa qua `errorCodeFor()` (`:94`) chứ không suy từ HTTP status (tiền tố `HR_ONBOARDING`/`HR_MOVEMENT`/`HR_CONTRACT`/`HR_LEAVE`).
- Idempotency: chỉ nhận header `Idempotency-Key` hoặc `request_id` (UUID); body `key`/`idempotency_key` bị từ chối `422` (`Requests/ContractWorkflowRequest.php:37`, `LeaveWorkflowRequest.php:37`, `ProposeMovementRequest.php:37`, `StoreOnboardingRequest.php:37`).

### HR-FR-01 — kích hoạt đúng `start_date`

- Duyệt trước `start_date` chỉ ghi nhận quyết định (giai đoạn `approved`), nhân viên vẫn `pending_onboarding`, `activated_at` để trống và không phát handoff cấp quyền (`App/Services/Onboarding/OnboardingService.php:295`); kích hoạt chỉ khi đã tới `start_date` (`:459`).
- Thêm lệnh `employees:activate-due-onboardings` (`App/Console/ActivateDueOnboardingsCommand.php:17`, `--date=` để chốt mốc) gọi `OnboardingService::activateDueOnboardings()` (`:353`), đăng ký chạy hằng ngày trong `Providers/ModuleServiceProvider.php:67`.

### HR-FR-02 — không áp dụng sớm

- `MovementService::approve()` (`App/Services/Transfer/MovementService.php:186`) giữ biến động tương lai ở `approved`; `applyDueMovement()` (`:279`) từ chối `409 effective_date_not_reached` khi chưa đến `effective_date`.
- `applyAllDueMovements()` (`:319`, dùng bởi `employees:apply-due-movements`) chọn `effective_date <= mốc` và kiểm tra lại ngày hiệu lực bên trong transaction (`:345`) trước khi cập nhật hồ sơ và phát handoff.

### HR-FR-04 — giữ `approver_id` gốc

- `LeaveWorkflow::RECONCILIATION_NOTE` (`App/Services/Leave/LeaveWorkflow.php:19`): người duyệt ban đầu không còn active cùng công ty hoặc mất quyền duyệt thì hệ thống **không** tự gán người thay thế, giữ nguyên `approver_id` và gắn ghi chú chờ HR đối soát (`:130`, `:288`, `:302`); chỉ người duyệt còn đủ điều kiện mới được quyết định (`:137`).
- Thêm quyền `employees.leave.reassign` (`Database/Seeders/LeavePermissionsSeeder.php`), hành động `reassign` trong policy/request/route/controller/view để HR chỉ định người duyệt hợp lệ khi người duyệt gốc mất quyền; bổ sung lựa chọn người duyệt mới trong `Resources/views/leaves/show.blade.php` và trạng thái chờ HR đối soát trong API summary.

### Chuyển đổi dữ liệu cũ

- Thêm lệnh `employees:migrate-handoffs` (`App/Console/MigrateHandoffsCommand.php:25`, đăng ký `Providers/ModuleServiceProvider.php:76`): mặc định dry-run (`:103`), chỉ ghi khi `--apply` (`:110`); giữ `event_id` và khóa chính (`:170`, `:115`), không sửa bản ghi `confirmed` (`:145`, `:118`); dừng cả lô khi khóa chống trùng mới trùng nhau (`:76`); bản ghi đã ở 2.0.0 được bỏ qua (`:180`).

### Cập nhật test

- Thêm `Tests/Unit/HandoffEnvelopeRulesTest.php` — luật envelope 2.0.0 và khóa chống trùng (thuần giá trị, không DB/HTTP).
- `Tests/verify_onboarding.php`: envelope 2.0.0 (`:352`), duyệt sớm không kích hoạt + `activateDueOnboardings()` theo mốc (`:316`, `:336`), từ chối body `key`/`idempotency_key` với `422` (`:517`).
- `Tests/verify_movement.php`: envelope Planning 2.0.0 (`:291`), chặn áp dụng sớm `409` (`:326`), CLI `employees:apply-due-movements` (`:342`), `meta.version = 2.0.0` (`:431`).
- `Tests/verify_leave_workflow.php`: `meta.version = 2.0.0` (`:124`), envelope `HR-MF-04` và ngày/giờ hiệu lực (`:176`).
- `Tests/verify_contract_workflow.php`: `meta.version = 2.0.0` (`:94`), envelope `HR-MF-03` (`:125`).
- Thêm `Tests/verify_handoff_migration.php` cho dry-run/apply, giữ `event_id`, bảo toàn bản ghi `confirmed`, bỏ qua bản ghi đã 2.0.0; bổ sung ca HR-FR-04 người duyệt mất quyền → chờ HR đối soát → `reassign` sang người duyệt hợp lệ trong `Tests/verify_leave_workflow.php`.

### Chưa kiểm chứng (còn tồn)

- Phiên soạn mã không có PHP/Docker: **chưa chạy** `Tests/verify_*.php`, **chưa chạy** `php artisan employees:migrate-handoffs` (kể cả dry-run), chưa chạy test HTTP cho envelope lỗi và chưa xác nhận migration trên DB nào. Cần chạy lại trên DB cô lập (`APP_ENV=testing`, `DB_DATABASE=hrcheck`) trước khi coi là đạt.
- Các test mới đã được thêm nhưng chưa chạy thực tế trong phiên này; cần chạy trên DB cô lập trước khi coi là đạt.
- Đã đồng bộ lại trạng thái CONTRACT/API/DATA_SCHEMA/ARCHITECTURE/SPECIFICATION sau khi coding hoàn tất; kiểm chứng runtime vẫn còn chờ.

## Tiến độ gần đây — Project Governance

- Gộp vai trò, quyền, quy trình, quản lý context và mẫu bàn giao của agent vào [AGENTS.md](AGENTS.md).
- Gộp chín nhóm tiêu chuẩn phát triển vào [DEVELOPMENT_STANDARDS.md](DEVELOPMENT_STANDARDS.md), từ Coding Standard đến Definition of Done.
- Thống nhất thuật ngữ theo [GLOSSARY.md](GLOSSARY.md). Chưa phân công thành viên cố định; ghi người phụ trách và người đánh giá độc lập theo từng nhiệm vụ.
- Đồng bộ `Docs/` theo cấu trúc mới: `Docs/Architecture/`, `Docs/Business process/`, `Docs/adr/`.
- Gộp yêu cầu chức năng và yêu cầu phi chức năng thành `Docs/Architecture/SPECIFICATION.md`; bổ sung tham chiếu tài liệu quy trình doanh nghiệp; tạm thời chưa map ảnh Use Case.

## Theo dõi tiếp

Ghi việc đã kiểm chứng, mã yêu cầu nếu có, phần còn thiếu và rủi ro. Đợt cập nhật tài liệu này không xác nhận kết quả test, triển khai nghiệp vụ hay huấn luyện AI. Không ghi secrets hoặc dữ liệu cá nhân thật.
