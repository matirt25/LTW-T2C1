# CONTRACT — Giao tiếp giữa các module và AI

**Trạng thái:** Đặc tả contract đề xuất; chưa có API/endpoint hay event runtime nào được triển khai trong đợt tài liệu này.  
**Liên quan:** [ARCHITECTURE.md](ARCHITECTURE.md), [API.md](API.md), [DATA_SCHEMA.md](DATA_SCHEMA.md), [REQUIREMENTS.md](../../REQUIREMENTS.md) mục 7 và 13.

## 1. Nguyên tắc chung

- Mọi trao đổi phải có `contract_version`, mã nguồn/sự kiện, mã yêu cầu (`HR-MF-...`) và phiên bản dữ liệu/phiên bản nguồn.
- Bên nhận phải **idempotent** theo `event_id`/`request_id`; gửi lại cùng mã không tạo hiệu ứng nghiệp vụ hai lần.
- Không gửi dữ liệu nhạy cảm vượt quá mục đích; không truyền mật khẩu, token, secret, toàn bộ CV hoặc hồ sơ định danh nếu bên nhận không cần.
- Kiểm tra quyền, trạng thái module và phiên bản dữ liệu ở cả phía gửi và phía nhận.
- Lỗi phải phân biệt: lỗi xác thực/phân quyền, dữ liệu không hợp lệ, xung đột phiên bản, phụ thuộc tạm thời, lỗi không xác định. Không báo thành công nếu chưa có xác nhận từ bên nhận.
- Contract thay đổi phải ghi trong `CHANGELOG.md`; breaking change cần ADR/cập nhật version và người duyệt.

## 2. Hợp đồng nghiệp vụ nội bộ (đề xuất)

### 2.1. Employee availability → Planning

```json
{
  "contract_version": "1.0.0",
  "event_id": "uuid",
  "source": "employees",
  "target": "planning",
  "event_type": "employee.availability.changed",
  "occurred_at": "2026-12-25T00:00:00+07:00",
  "payload": {
    "employee_id": "EMP-00001",
    "effective_from": "2026-12-26",
    "effective_to": "2026-12-28",
    "availability": "leave_approved",
    "source_version": 3
  }
}
```

Trường bắt buộc: `contract_version`, `event_id`, `source`, `target`, `event_type`, `occurred_at`, `payload.employee_id`, `payload.effective_from`, `payload.availability`, `payload.source_version`. Không gửi lý do nghỉ chi tiết hoặc giấy tờ y tế nếu Planning không cần.

### 2.2. Employee organization → Timesheets / Project

Gửi mã nhân viên, đơn vị, chức danh, quản lý trực tiếp, ngày hiệu lực và `source_version`; không gửi lương, hợp đồng, giấy tờ định danh. Khi thay đổi chưa tới ngày hiệu lực, không cập nhật quyền/phạm vi hiện tại sớm hơn mốc.

### 2.3. Document reference → Documents / Sign

Gửi `document_ref`, loại tài liệu, mã nhân viên, trạng thái ký, `document_version`, quyền tối thiểu và tham chiếu lưu trữ; không nhúng nội dung tệp trong event. Bên nhận chống trùng theo `document_ref` + `document_version`.

## 3. Hợp đồng PHP ↔ AI nội bộ

- PHP (`App/Services/AI`) xác minh quyền, consent, trạng thái module, phiên bản nguồn; đóng gói dữ liệu tối thiểu; gọi model server nội bộ qua adapter trong `App/Contracts`.
- Không gọi API AI bên thứ ba thay cho quá trình huấn luyện/suy luận của model nhóm.
- Request suy luận phải có `request_id`, `contract_version`, `model_version`, `source_snapshot_version`, `consent_checked_at`, `input_payload` đã lọc. Response phải có `prediction_id`, `model_version`, `confidence/uncertainty`, `abstained`, `evidence` (span/record nguồn), `source_version`.
- HR-AI-01 chỉ trả đề xuất kỹ năng kèm đoạn nguồn/taxonomy; HR-AI-02 trả tối đa 5 khóa học kèm lý do/điều kiện tiên quyết; không tự ghi dữ liệu chính thức.
- Nếu mất quyền, rút consent, nguồn cũ hoặc model lỗi: từ chối/abstain, không công bố kết quả cũ như mới.

## 4. Lỗi, timeout và retry

| Thành phần | Quy ước đề xuất |
|---|---|
| Error format | `{ "error": { "code": "...", "message": "...", "retryable": false, "trace_id": "..." } }` |
| HTTP | 401/403 cho xác thực/quyền; 422 dữ liệu; 409 xung đột phiên bản/idempotency; 429/503 cho phụ thuộc tạm thời |
| Timeout | AI/queue dài phải chạy nền; timeout cụ thể chốt khi triển khai, không giả định giá trị đã đo |
| Retry | Chỉ retry lỗi tạm thời; có backoff, giới hạn số lần, cùng `event_id`/`request_id`; không retry mù lỗi validation/quyền |
| Trạng thái | Lưu trạng thái chờ/đang chạy/hoàn tất/thất bại/hết hiệu lực; UI truy vết theo mã tác vụ |

## 5. Versioning và tương thích ngược

- Dùng SemVer `MAJOR.MINOR.PATCH` cho `contract_version`.
- Thêm trường tùy chọn không phá vỡ tương thích; đổi nghĩa/xóa trường bắt buộc/đổi kiểu là breaking change.
- Breaking change: tạo version mới, giữ hỗ trợ chuyển tiếp nếu cần, cập nhật schema/ADR/test hai phía, ghi rõ trong `CHANGELOG.md`.
- Schema máy đọc được (JSON Schema/OpenAPI) sẽ được bổ sung khi endpoint/event được chốt; file này hiện là đặc tả Markdown.
