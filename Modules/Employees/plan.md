# PLAN — Project Governance Documentation (Employees)

**Trạng thái:** ĐÃ ĐƯỢC SADOWIZ DUYỆT VÀ ĐÃ THỰC HIỆN — CHỜ NGHIỆM THU  
**Phạm vi:** `D:\WebEmployees\Modules\Employees`  
**Ngày cập nhật:** 2026-12-26

## 1. Mục tiêu đã chốt

Tinh gọn tài liệu quản trị module Employees theo hướng:

- Tài liệu hướng dẫn user/agent đặt tại thư mục global của module: `Modules/Employees/`.
- Tài liệu đặc thù của dự án giữ trong `Modules/Employees/Docs/` (không gộp, không sửa trong đợt này).
- Quản trị agent gộp vào một file duy nhất: `AGENTS.md`.
- Tiêu chuẩn phát triển gộp vào một file duy nhất: `DEVELOPMENT_STANDARDS.md`.
- `CHANGELOG.md` để dạng tạm thời, theo dõi tiến độ, chưa hoàn thiện lịch sử phát hành.

## 2. Kết quả thực hiện

### Global module (root)

| File | Vai trò |
|---|---|
| `README.md` | Entry point cho người mới |
| `AGENTS.md` | Entry point + vai trò, quyền, quy trình, context, bàn giao của AI Agent |
| `CONTRIBUTING.md` | Quy trình đóng góp của developer |
| `OWNERSHIP.md` | Phân vai, quyền quyết định và reviewer |
| `GLOSSARY.md` | Thuật ngữ dùng chung |
| `DEVELOPMENT_STANDARDS.md` | Coding, Git, Testing, Code Review, Error Handling, Logging, Security, Dependencies, Definition of Done |
| `CHANGELOG.md` | Theo dõi tiến độ tạm thời |
| `REQUIREMENTS.md` | Nguồn nghiệp vụ gốc của Employees |
| `plan.md` | Kế hoạch/tổng kết đợt tài liệu này |

### Tài liệu thuộc dự án — giữ nguyên trong `Docs/`

`PROJECT_SCOPE.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `CONTRACT.md`, `PROJECT_STRUCTURE.md`, `TECH_STACK.md`, `DATABASE.md`, `DATA_SCHEMA.md`, `API.md`, `DESIGN.md`, `FUNCTION_REQUIREMENTS.md`, `NON_FUNCTION_REQUIREMENTS.md`, `UseCase.svg`, `adr/0001..0003`.

## 3. Trạng thái và việc tiếp theo

- [x] Gộp quản trị agent vào `AGENTS.md`; cập nhật liên kết trong tài liệu root.
- [x] Gộp tiêu chuẩn phát triển vào `DEVELOPMENT_STANDARDS.md`; cập nhật liên kết trong tài liệu root.
- [x] Chuyển `CHANGELOG.md` sang dạng theo dõi tiến độ tạm thời.
- [x] Giữ nguyên nội dung `Docs/`.
- [ ] Sadowiz nghiệm thu và giao việc triển khai nghiệp vụ/AI theo `Docs/ROADMAP.md`.
- [ ] Cập nhật lại kế hoạch/tài liệu khi có thay đổi phạm vi hoặc khi bắt đầu code.

## 4. Nguyên tắc còn hiệu lực

- Chỉ thay đổi trong `Modules/Employees/`; tôn trọng `OWNERSHIP.md`, `GIT_WORKFLOW` trong `DEVELOPMENT_STANDARDS.md` và `AGENTS.md`.
- Không commit/push/đổi remote nếu chưa được yêu cầu; cấm push `ChienNguyensrdn/project-php-hk1-2026`.
- Không tự ý sửa tài liệu trong `Docs/` hoặc code ngoài phạm vi được giao.
