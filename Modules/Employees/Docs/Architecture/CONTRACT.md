# CONTRACT — Giao tiếp giữa các module và AI

**Trạng thái:** Đã triển khai source theo chuẩn 2.0.0 cho HR-FR-01…HR-FR-04 trong worktree feature/employees-fr01-fr04; kiểm chứng runtime cần chạy trên DB cô lập trước khi coi là đạt. Dữ liệu 1.0.0 cũ chỉ còn được xử lý bằng lệnh `employees:migrate-handoffs` (§6).
**Liên quan:** [ARCHITECTURE.md](ARCHITECTURE.md), [API.md](API.md), [DATA_SCHEMA.md](DATA_SCHEMA.md), [REQUIREMENTS.md](../../REQUIREMENTS.md) mục 7 và 13.

## 1. Nguyên tắc chung

- **Phiên bản:** HR-FR-01…HR-FR-04 dùng `contract_version` **2.0.0**. Không phát song song 1.0.0 và 2.0.0; dữ liệu cũ được chuyển đổi theo §6.
- Mọi trao đổi phải có `contract_version`, `event_id`, mã nguồn/sự kiện, mã yêu cầu (`HR-MF-0x`) và phiên bản nguồn (`source_version`).
- **Thời gian:** trường ngày hiệu lực dùng `YYYY-MM-DD`; trường thời điểm dùng ISO-8601 UTC (`...Z`). Không trộn hai kiểu trong cùng một trường.
- **Idempotency:** bên nhận chống trùng theo bộ (nguồn, `source_version`, đích, loại sự kiện) — xem §2.2; gửi lại cùng bộ không tạo hiệu ứng nghiệp vụ hai lần.
- Không gửi dữ liệu nhạy cảm vượt quá mục đích; không truyền mật khẩu, token, secret, toàn bộ CV hoặc hồ sơ định danh nếu bên nhận không cần.
- Kiểm tra quyền, trạng thái module và phiên bản dữ liệu ở cả phía gửi và phía nhận.
- Lỗi phải phân biệt: lỗi xác thực/phân quyền, dữ liệu không hợp lệ, xung đột phiên bản, phụ thuộc tạm thời, lỗi không xác định. Không báo thành công nếu chưa có xác nhận từ bên nhận.
- Contract thay đổi phải ghi trong `CHANGELOG.md`; breaking change cần ADR/cập nhật version và người duyệt.

## 2. Envelope chung và hợp đồng nghiệp vụ nội bộ

### 2.1. Envelope chung 2.0.0

| Trường | Kiểu | Bắt buộc | Quy tắc |
|---|---|---|---|
| `contract_version` | string | Có | Luôn là `2.0.0` cho HR-FR-01…HR-FR-04 |
| `event_id` | UUID | Có | Sinh một lần khi tạo sự kiện; giữ nguyên khi gửi lại và khi chuyển đổi dữ liệu cũ (§6) |
| `source` | string | Có | Luôn là `employees` |
| `target` | string | Có | Chữ thường, không viết hoa (`planning`, `timesheets`, `project`, `documents`, `sign`, `identityaccess`) |
| `event_type` | string | Có | Giữ nguyên tên đang dùng (`employee.availability.changed`, `employee.contract.*`, …); không đổi tên trong đợt chuyển 2.0.0 |
| `occurred_at` | string | Có | ISO-8601 UTC (`...Z`) — thời điểm nghiệp vụ phát sinh |
| `requirement` | string | Có | Mã luồng nguồn: `HR-MF-01`…`HR-MF-05` |
| `source_id` | UUID | Có | ID bản ghi nghiệp vụ nguồn (đơn nghỉ, phiên bản hợp đồng, biến động…) |
| `payload` | object | Có | Luôn có `employee_id` (UUID) và `source_version` (integer) cộng trường riêng từng hợp đồng |

```json
{
  "contract_version": "2.0.0",
  "event_id": "0f1d6a4e-2b7c-4f1a-9c3d-5b8e7a6f1d20",
  "source": "employees",
  "target": "planning",
  "event_type": "employee.availability.changed",
  "occurred_at": "2026-12-25T03:20:00Z",
  "requirement": "HR-MF-04",
  "source_id": "6d2b8c1e-9a44-4b7e-8f10-3c5d7e9a1b02",
  "payload": {
    "employee_id": "1c9e5f73-8b2a-4d61-9f04-7a2b6c8d9e11",
    "source_version": 3,
    "effective_from": "2026-12-26",
    "effective_to": "2026-12-28",
    "availability": "leave_approved",
    "published_shift_conflict": false
  }
}
```

`employee_id` là UUID của `emp_employees.id`, không phải mã hiển thị `employee_code`. Không gửi lý do nghỉ chi tiết hoặc giấy tờ y tế nếu Planning không cần.

### 2.2. Idempotency và chống trùng

- Khóa chống trùng chỉ dẫn xuất từ bộ **(nguồn, `source_version`, đích, loại sự kiện)** — tức `source` + `source_id` + `payload.source_version` + `target` + `event_type`. Dấu nối cụ thể chốt khi triển khai nhưng phải duy nhất, ổn định và chỉ phụ thuộc bộ trên.
- Trùng bộ khóa và cùng nội dung: bên nhận trả kết quả của lần đầu, không tạo hiệu ứng mới. Trùng bộ khóa nhưng khác nội dung: từ chối `409`, không ghi đè (NFR-REL-02).
- Khóa trong source hiện tại (`App/Services/EmployeeHandoff.php`) đã sinh theo bộ này; các bản ghi cũ được chuyển theo §6.
- `event_id` là định danh sự kiện để truy vết và phát lại; không dùng `event_id` đơn thuần thay cho bộ khóa chống trùng nghiệp vụ.

### 2.3. Employee availability → Planning

Luồng HR-MF-04 gửi `event_type: employee.availability.changed` đích `planning`, `requirement: HR-MF-04`, `source_id` là ID đơn nghỉ. Payload tối thiểu: `employee_id`, `source_version`, `effective_from`, `effective_to`, `availability` (`leave_approved` / `leave_cancelled`). `effective_from`/`effective_to` dạng `YYYY-MM-DD` khi chính sách nghỉ tính theo ngày; khi nghỉ theo giờ dùng thêm `starts_at`/`ends_at` ISO-8601 UTC. Source hiện gửi `effective_from`/`effective_to` dạng `YYYY-MM-DD` theo yêu cầu này (cùng `starts_at`/`ends_at` ISO-8601 UTC).

### 2.4. Employee organization → Timesheets / Project

Luồng HR-MF-02 gửi `requirement: HR-MF-02`, `source_id` là ID biến động; `event_type` giữ nguyên giá trị loại sự kiện đang dùng (`organization_movement_sync` theo `Config/options.php:47`), không tự đặt tên mới trong đợt chuyển 2.0.0. Payload: mã nhân viên tham chiếu, đơn vị, chức danh, quản lý trực tiếp, ngày hiệu lực `YYYY-MM-DD`, `source_version`; không gửi lương, hợp đồng, giấy tờ định danh.

**Không áp dụng sớm (quyết định):** biến động chỉ được áp dụng và chỉ phát sự kiện tại mốc `effective_date`. Trước mốc đó, hệ thống không cập nhật quyền, phạm vi quản lý hay báo cáo hiện tại; không có cờ "áp dụng sớm". Cơ chế hiện có: `employees:apply-due-movements` (`App/Console/ApplyDueEmployeeMovementsCommand.php:13`).

### 2.5. Document reference → Documents / Sign

Luồng HR-MF-03 gửi `requirement: HR-MF-03`, `source_id` là ID phiên bản hợp đồng; payload: `document_ref`, `document_type`, `document_version`, `signature_status`, `type_code`, `storage_ref` (tham chiếu logic, không phải đường dẫn riêng tư), `required_permission`, `employee_id`, `source_version`. Không nhúng nội dung tệp trong event. Bên nhận chống trùng theo `document_ref` + `document_version` và bộ khóa tại §2.2.

## 3. Hợp đồng PHP ↔ AI nội bộ

- PHP (`App/Services/AI`) xác minh quyền, consent, trạng thái module, phiên bản nguồn; đóng gói dữ liệu tối thiểu; gọi model server nội bộ qua adapter trong `App/Contracts`.
- Không gọi API AI bên thứ ba thay cho quá trình huấn luyện/suy luận của model nhóm.
- Request suy luận phải có `request_id`, `contract_version`, `model_version`, `source_snapshot_version`, `consent_checked_at`, `input_payload` đã lọc. Phiên bản contract AI được chốt khi triển khai UC-06/UC-07; quyết định 2.0.0 này chỉ áp dụng cho HR-FR-01…HR-FR-04. Response phải có `prediction_id`, `model_version`, `confidence/uncertainty`, `abstained`, `evidence` (span/record nguồn), `source_version`.
- HR-AI-01 chỉ trả đề xuất kỹ năng kèm đoạn nguồn/taxonomy; HR-AI-02 trả tối đa 5 khóa học kèm lý do/điều kiện tiên quyết; không tự ghi dữ liệu chính thức.
- Nếu mất quyền, rút consent, nguồn cũ hoặc model lỗi: từ chối/abstain, không công bố kết quả cũ như mới.

## 4. Lỗi, timeout và retry

| Thành phần | Quy ước đề xuất |
|---|---|
| Error format | `{ "error": { "code": "...", "message": "...", "fields": {}, "trace_id": "...", "retryable": false } }` — chuẩn cho mọi lỗi (xem [API.md](API.md) §1); `fields` rỗng khi không có lỗi theo trường |
| HTTP | 401/403 cho xác thực/quyền; 422 dữ liệu; 409 xung đột phiên bản/idempotency; 429/503 cho phụ thuộc tạm thời |
| Timeout | AI/queue dài phải chạy nền; timeout cụ thể chốt khi triển khai, không giả định giá trị đã đo |
| Retry | Chỉ retry lỗi tạm thời; có backoff, giới hạn số lần, giữ nguyên `event_id` và bộ khóa chống trùng; không retry mù lỗi validation/quyền |
| Trạng thái | Lưu trạng thái chờ/đang chạy/hoàn tất/thất bại/hết hiệu lực; UI truy vết theo mã tác vụ |

## 5. Versioning và tương thích ngược

- Dùng SemVer `MAJOR.MINOR.PATCH` cho `contract_version`. 2.0.0 là breaking change so với 1.0.0 (thêm `requirement`/`source_id` ở mức envelope, `employee_id` chuyển sang UUID, `effective_from`/`effective_to` chuyển sang `YYYY-MM-DD`, khóa chống trùng đổi bộ thành phần).
- Quyết định: **chuyển hẳn** sang 2.0.0 cho HR-FR-01…HR-FR-04, không duy trì phát song song 1.0.0. Bên nhận phải nhận 2.0.0 trước khi bật phát sự kiện mới.
- Thêm trường tùy chọn không phá vỡ tương thích; đổi nghĩa/xóa trường bắt buộc/đổi kiểu là breaking change → tăng MAJOR, cập nhật schema/ADR/test hai phía, ghi `CHANGELOG.md`.
- Schema máy đọc được (JSON Schema/OpenAPI) sẽ được bổ sung khi endpoint/event được chốt; file này hiện là đặc tả Markdown.

## 6. Chuyển đổi dữ liệu handoff cũ sang 2.0.0

Dữ liệu đã ghi trong `emp_integration_handoffs` theo 1.0.0 hoặc payload phẳng (chưa có envelope) chỉ được chuyển bằng **lệnh chuyển đổi có kiểm soát**, không sửa tay và không tự chạy khi deploy.

| Quy tắc | Nội dung |
|---|---|
| Mặc định dry-run | Chạy không tham số chỉ đọc, in danh sách bản ghi sẽ đổi (id, `handoff_type`, `target_module`, `source_version`, lý do bỏ qua) và tổng hợp; **không ghi** DB |
| Áp dụng | Chỉ ghi khi có cờ `--apply` tường minh; ghi trong một giao dịch cho từng lô, có giới hạn lô và tổng kết số bản ghi đã đổi |
| Giữ `event_id` | Không sinh `event_id` mới, không đổi khóa chính; `event_id` đã có được chép nguyên vào envelope 2.0.0 |
| Không sửa lịch sử đã hoàn tất | Bản ghi đã ở trạng thái hoàn tất (`confirmed`) là lịch sử đối soát: **không** đổi payload, không đổi `status`; lệnh chỉ báo cáo |
| Phạm vi chuyển | Chỉ bản ghi chưa hoàn tất (`pending`, `failed`; `dispatched` chỉ khi bên nhận chưa xác nhận) và chỉ để bổ sung envelope 2.0.0, đổi `target` sang chữ thường, chuẩn hóa ngày/thời điểm, tính lại khóa chống trùng theo §2.2 |
| Chống trùng khi chuyển | Khóa chống trùng mới phải duy nhất; bản ghi trùng bộ khóa → báo lỗi và dừng lô, không gộp/xóa bản ghi |
| Idempotent | Chạy lại lệnh trên dữ liệu đã chuyển không đổi thêm bản ghi nào |
| An toàn dữ liệu | Không ghi log/PII trong payload; không chuyển bản ghi của module khác; lệnh thuộc module Employees |

Lệnh đã được triển khai trong source: `php artisan employees:migrate-handoffs` (dry-run mặc định, `--apply` mới ghi; xem `App/Console/MigrateHandoffsCommand.php`). Chưa chạy kiểm chứng trên DB; bản ghi chưa chuyển tiếp tục được đối soát như `pending`, không bị coi là đã đồng bộ.
