# Employees — Phân hệ Quản trị Nhân sự (ERP.Core)

**Trạng thái:** Khung module và tài liệu thiết kế đã có; nghiệp vụ và AI **chưa được triển khai** trong đợt tài liệu này.

Employees là phân hệ quản trị hồ sơ, cơ cấu công việc, hợp đồng, lịch nghỉ, bàn giao và đề xuất phát triển kỹ năng trong ERP.Core (Laravel modular monolith). Phân hệ chỉ phát triển trong `Modules/Employees/`; không sửa ERP.Core hoặc module khác nếu chưa được duyệt.

## 1. Điểm bắt đầu đọc tài liệu

Người mới hoặc AI Agent đọc theo thứ tự:

1. [AGENTS.md](AGENTS.md) — vai trò, quyền, quy trình, quản lý context và bàn giao của agent.
2. [CONTRIBUTING.md](CONTRIBUTING.md) — quy trình đóng góp của developer.
3. [OWNERSHIP.md](OWNERSHIP.md) — vai trò, quyền quyết định và reviewer.
4. [REQUIREMENTS.md](REQUIREMENTS.md) — nguồn yêu cầu nghiệp vụ gốc.
5. [Docs/PROJECT_SCOPE.md](Docs/PROJECT_SCOPE.md) — phạm vi và giới hạn.
6. [Docs/ARCHITECTURE.md](Docs/ARCHITECTURE.md) và [Docs/PROJECT_STRUCTURE.md](Docs/PROJECT_STRUCTURE.md) — kiến trúc và cấu trúc code.
7. [Docs/ROADMAP.md](Docs/ROADMAP.md) — lộ trình chức năng, module và tài liệu theo giai đoạn.
8. [DEVELOPMENT_STANDARDS.md](DEVELOPMENT_STANDARDS.md) — nguồn chuẩn về code, Git, kiểm thử, review, xử lý lỗi, log, bảo mật, phụ thuộc và điều kiện hoàn thành.

Tài liệu đặc thù của dự án nằm trong [Docs/](Docs/); tài liệu hướng dẫn chung nằm tại thư mục gốc `Modules/Employees/`.

## 2. Phạm vi nghiệp vụ tóm tắt

Năm luồng nghiệp vụ nền (xem [Docs/FUNCTION_REQUIREMENTS.md](Docs/FUNCTION_REQUIREMENTS.md)):

| Use Case | Luồng | Mã yêu cầu |
|---|---|---|
| UC-01 | Tiếp nhận nhân viên mới | HR-MF-01 |
| UC-02 | Điều chuyển hoặc thay đổi hồ sơ công việc | HR-MF-02 |
| UC-03 | Lập và gia hạn hợp đồng lao động | HR-MF-03 |
| UC-04 | Duyệt nghỉ và cập nhật khả dụng | HR-MF-04 |
| UC-05 | Nghỉ việc và bàn giao | HR-MF-05 |

Hai chức năng AI bắt buộc (tự huấn luyện model nội bộ, không dùng API bên thứ ba thay phần học):

- UC-06 / HR-AI-01: Trích và chuẩn hóa kỹ năng từ hồ sơ có consent.
- UC-07 / HR-AI-02: Gợi ý đào tạo theo kỹ năng còn thiếu.

Chi tiết điều kiện dữ liệu, metric, baseline, ablation và cổng G0–G4 xem [REQUIREMENTS.md](REQUIREMENTS.md) mục 13 và [AI_REQUIREMENTS_STANDARD.md](../../AI_REQUIREMENTS_STANDARD.md).

## 3. Cấu trúc thư mục chính

```text
Modules/Employees/
├── README.md, AGENTS.md, CONTRIBUTING.md, OWNERSHIP.md, GLOSSARY.md, CHANGELOG.md
├── DEVELOPMENT_STANDARDS.md, REQUIREMENTS.md
├── Config/, Providers/, Routes/, Database/, Resources/, App/, AI/, Tests/, Examples/
└── Docs/                    # tài liệu thuộc dự án: scope, architecture, contract, data, API, design, roadmap, ADR
```

Quy ước đầy đủ: [Docs/PROJECT_STRUCTURE.md](Docs/PROJECT_STRUCTURE.md).

## 4. Chạy dự án

Đây là module trong ERP.Core. Lệnh khởi chạy môi trường PHP/Laravel và Docker nằm ở [STUDENT_EXAMPLES.md](../../STUDENT_EXAMPLES.md), [CUSTOMIZATION_GUIDE.md](../../CUSTOMIZATION_GUIDE.md) và `docker-compose.yml` ở gốc dự án; không tự tạo môi trường riêng trong module. Các bước khởi chạy chưa được kiểm chứng lại trong đợt tài liệu này — ghi rõ kết quả thực tế khi chạy, không suy diễn từ sự tồn tại của thư mục.

Luồng mẫu hiện có: `/modules/employees/examples` (checklist tiếp nhận trên bản nháp). Đây là mẫu kỹ thuật, không phải nghiệp vụ hoàn chỉnh.

## 5. Quy tắc an toàn nhanh

- Không commit/push nếu chưa được yêu cầu; không push `ChienNguyensrdn/project-php-hk1-2026`.
- Không đưa secrets, `.env`, CV thật, dữ liệu cá nhân thật hoặc checkpoint vào Git/log.
- Kiểm tra quyền ở máy chủ cho mọi thao tác, kể cả tải file và job nền.
- Chi tiết: [DEVELOPMENT_STANDARDS.md](DEVELOPMENT_STANDARDS.md) (Security, Git Workflow) và [AGENTS.md](AGENTS.md) (Permissions).
