# ROADMAP — Lộ trình phát triển module Employees

**Trạng thái:** Lộ trình đề xuất đã được duyệt; chưa có nghiệp vụ/mô hình AI nào được triển khai. Mỗi mốc phải có bằng chứng kiểm thử trước khi đánh dấu hoàn thành.

`ROADMAP.md` chỉ rõ theo từng giai đoạn: chức năng/Use Case, module/thư mục cần bổ sung, tài liệu cần tạo/cập nhật và điều kiện hoàn thành.

| Giai đoạn | Chức năng / Use Case | Module & thư mục dự kiến | Tài liệu cần tạo/cập nhật | Điều kiện hoàn thành |
|---|---|---|---|---|
| **P0 — Governance** | Không có chức năng nghiệp vụ | Root entry/guide docs; `Docs/`; `Docs/adr/` | Toàn bộ tài liệu governance trong danh sách đã duyệt | Tài liệu nhất quán, reviewer xác nhận, không còn liên kết hỏng |
| **P1 — Nền tảng Employees** | Provider module, migration nền, model tổ chức, phân quyền, audit | `Providers/`, `Database/Migrations`, `App/Models`, `App/Policies`, `App/Services/Organization`, `Resources/views/layouts`, `Resources/views/components` | Cập nhật `ARCHITECTURE`, `PROJECT_STRUCTURE`, `DATABASE`, `DATA_SCHEMA`, `SECURITY`, `TESTING`, `DESIGN` | Provider nạp đúng; migration/route/permission có test; audit hoạt động |
| **P2 — Tiếp nhận & điều chuyển** | UC-01 `HR-MF-01`, UC-02 `HR-MF-02` | `App/Services/Employee`, `Organization`, `Onboarding`, `Transfer`; views `employees`, `departments`, `positions`, `onboarding`, `transfers`, `reports` | Cập nhật `DATA_SCHEMA`, `DATABASE`, `API`, `CONTRACT`, `DESIGN`, `TESTING`, `ERROR_HANDLING`, `LOGGING` | `HR-AC-01`, `HR-AC-02` pass; chống trùng; tra cứu ngày hiệu lực đúng |
| **P3 — Hợp đồng, nghỉ phép, nghỉ việc** | UC-03 `HR-MF-03`, UC-04 `HR-MF-04`, UC-05 `HR-MF-05` | `App/Services/Contract`, `Leave`, `Offboarding`; views `contracts`, `leaves`, `offboarding`, `approvals` | Cập nhật `API`, `DESIGN`, `DATABASE`, `DATA_SCHEMA`, `SECURITY`, `TESTING`, `DEFINITION_OF_DONE` | `HR-AC-03..05` pass; không ghi đè hợp đồng đã ký; thu hồi đúng mốc |
| **P4 — AI kỹ năng & đào tạo** | UC-06 `HR-MF-06`, UC-07 `HR-MF-07` | `App/Services/Skill`, `Training`, `AI`; `AI/SkillExtraction`, `AI/CourseRecommendation`, `AI/Datasets`, `AI/Serving`, `AI/Experiments`, `AI/Artifacts`; views `skills`, `training` | Cập nhật phần AI của `DATA_SCHEMA`, `API`, `DESIGN`, `DEVELOPMENT_STANDARDS.md` (Security, Testing, Dependencies), `SPECIFICATION.md` (NFR), `Docs/adr/0003-ai-model-boundary.md` | Có dữ liệu hợp lệ, baseline, ablation, checkpoint, báo cáo cổng AI G0–G4; không gọi API ngoài |
| **P5 — Chia sẻ thông tin nguồn lực có kiểm soát** | Đồng bộ Planning, Timesheets/Project, Documents/Sign | `App/Contracts`, `App/Events`, `App/Listeners`, `App/Jobs`, adapter tích hợp | Cập nhật `CONTRACT`, `API`, `ARCHITECTURE`, `SECURITY`, `TESTING` | Hợp đồng sự kiện có version/idempotency; lỗi phụ thuộc được đối soát |
| **P6 — Ổn định & phát hành** | Kiểm thử tích hợp, bảo mật, tài liệu bàn giao | Toàn bộ module; không thêm module ngoài phạm vi | Cập nhật `SECURITY`, `TESTING`, `DEFINITION_OF_DONE`, `CHANGELOG`, `README` | Test liên quan pass; tài liệu phản ánh đúng trạng thái; ghi rõ phần chưa làm |

## Tài liệu bổ sung theo giai đoạn

- **P0:** `README`, `AGENTS`, `CONTRIBUTING`, [thuật ngữ](../../GLOSSARY.md), `CHANGELOG`, [đặc tả](SPECIFICATION.md), [phạm vi](PROJECT_SCOPE.md), [kiến trúc](ARCHITECTURE.md), [contract](CONTRACT.md), [cấu trúc](PROJECT_STRUCTURE.md), [công nghệ](TECH_STACK.md), [chuẩn phát triển](../../DEVELOPMENT_STANDARDS.md) và ADR nền tảng. Các nhãn Testing, Security, Logging, Error Handling và Definition of Done trong bảng chỉ các mục của chuẩn phát triển.
- **P1–P3:** cập nhật `Docs/Architecture/DATABASE.md`, `Docs/Architecture/DATA_SCHEMA.md`, `Docs/Architecture/API.md`, `Docs/Architecture/CONTRACT.md`, `Docs/Architecture/DESIGN.md`, `DEVELOPMENT_STANDARDS.md` (Testing, Security, Error Handling, Logging).
- **P4:** bổ sung phần AI trong schema/API/design/security/testing, `Docs/adr/0003-ai-model-boundary.md`, tài liệu dữ liệu/consent/model card theo chuẩn AI.
- **P5–P6:** cập nhật contract tích hợp, `CHANGELOG.md`, `README.md`, báo cáo nghiệm thu và các quyết định mới trong `Docs/adr/`.

## Nguyên tắc thực hiện

- Không đánh dấu xong nếu chưa có test/evidence hoặc chưa cập nhật tài liệu liên quan.
- Không đưa thay đổi framework ngoài module, `.pi/agents`, CI/CD hoặc CODEOWNERS vào roadmap khi chưa được duyệt riêng.
- Thứ tự ưu tiên: nền tảng/quyền → 5 Use Case nghiệp vụ → AI có kiểm soát dữ liệu → tích hợp → phát hành.
- Mọi thay đổi phạm vi cần cập nhật `Docs/Architecture/PROJECT_SCOPE.md`, roadmap này và `CHANGELOG.md`.
