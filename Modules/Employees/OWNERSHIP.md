# OWNERSHIP — Phân vai và checklist trách nhiệm module Employees

**Trạng thái:** Đã được duyệt theo `plan.md` — chờ Sadowiz điền tên thành viên thật (nếu có).  
**Áp dụng cho:** developer, frontend, reviewer, trưởng nhóm và AI Agent trong `Modules/Employees/`.

> Quy tắc chung: mỗi tài liệu/vùng code có **một owner chính**; owner không tự review công việc của mình. `OWNERSHIP.md` là Source of Truth cho phân vai; `CONTRIBUTING.md` và `DEVELOPMENT_STANDARDS.md` chỉ tham chiếu.

## 1. Thành viên và vai trò

- [ ] **TV1 — Team Lead / Architect** (`Tên thành viên: ____________`)  
  Owner: `Docs/ARCHITECTURE.md`, `Docs/CONTRACT.md`, `Docs/PROJECT_STRUCTURE.md`, `OWNERSHIP.md`, ADR 0001, ADR 0002.  
  Trách nhiệm: duyệt kiến trúc/contract, xử lý escalation kỹ thuật, duyệt cuối tài liệu của TV2–TV5, kiểm tra tính nhất quán Source of Truth.

- [ ] **TV2 — Backend / Domain Owner** (`Tên thành viên: ____________`)  
  Owner: `Docs/PROJECT_SCOPE.md`, `Docs/TECH_STACK.md`, `Docs/DATABASE.md`, `Docs/DATA_SCHEMA.md`.  
  Đóng góp: mục Error Handling và Logging trong `DEVELOPMENT_STANDARDS.md`.  
  Trách nhiệm: nghiệp vụ backend, transaction/idempotency/audit, migration và dữ liệu nghiệp vụ.

- [ ] **TV3 — AI / Data Owner** (`Tên thành viên: ____________`)  
  Owner: `Docs/API.md`, `Docs/ROADMAP.md`, `GLOSSARY.md`, ADR 0003.  
  Đóng góp: phần dữ liệu/consent/contract AI trong `Docs/DATA_SCHEMA.md` và `Docs/CONTRACT.md`.  
  Trách nhiệm: dữ liệu AI, baseline/ablation, cổng G0–G4, an toàn dữ liệu và model nội bộ.

- [ ] **TV4 — QA / Security Owner** (`Tên thành viên: ____________`)  
  Owner: `DEVELOPMENT_STANDARDS.md`, `Docs/NON_FUNCTION_REQUIREMENTS.md`.  
  Trách nhiệm: coding standard, testing, code review, security, dependency, Definition of Done; kiểm tra quyền, dữ liệu nhạy cảm và bằng chứng test.

- [ ] **TV5 — Frontend / UI-UX & Docs-Workflow Owner** (`Tên thành viên: ____________`)  
  Owner: `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `Docs/DESIGN.md`, `Resources/views`, `Resources/css`, `Resources/js`, `Resources/images`.  
  Đóng góp: mục Git Workflow trong `DEVELOPMENT_STANDARDS.md`.  
  Trách nhiệm: giao diện theo Use Case, trạng thái loading/empty/error, accessibility, responsive, bảo vệ dữ liệu nhạy cảm trên UI; hướng dẫn đóng góp và tài liệu entry point.

## 2. Checklist theo vai trò

### Chung cho mọi thành viên
- [ ] Đọc `AGENTS.md` (nếu là agent), `README.md`, `CONTRIBUTING.md`, `OWNERSHIP.md` và tài liệu liên quan trước khi sửa.
- [ ] Xác định mã `HR-FR → HR-MF → HR-RQ → HR-AC` nếu có; ghi rõ phạm vi file và tiêu chí hoàn thành.
- [ ] Không sửa ngoài `Modules/Employees` nếu chưa được Sadowiz/Leader duyệt.
- [ ] Không tự commit/push/đổi remote; không push repo `ChienNguyensrdn/project-php-hk1-2026`.
- [ ] Không tự sửa/xóa tài liệu của owner khác; báo mâu thuẫn cho owner/Leader.

### Frontend / UI (TV5)
- [ ] Triển khai giao diện theo `Docs/DESIGN.md`, `Docs/FUNCTION_REQUIREMENTS.md` và `Docs/API.md` đã chốt.
- [ ] Hiển thị đúng trạng thái loading, rỗng, lỗi, thành công, chờ duyệt; thông báo lỗi có bước tiếp theo.
- [ ] Kiểm tra quyền hiển thị theo trường: không lộ dữ liệu nhạy cảm, không dựa vào ẩn nút để bảo mật (server vẫn kiểm tra).
- [ ] Không nhận/ghi dữ liệu nhạy cảm vào log, URL, localStorage hoặc thông báo lỗi.
- [ ] Không tự thay đổi contract/API; phối hợp TV2/TV3 và cập nhật `Docs/DESIGN.md` khi được giao.
- [ ] Kiểm tra giao diện trên màn hình nhỏ và luồng lỗi/quyền khi có thể; ghi rõ phần chưa kiểm tra.

### Backend / Domain (TV2)
- [ ] Đảm bảo transaction, idempotency, kiểm tra phiên bản, audit cho nghiệp vụ nhiều bước.
- [ ] Không tin dữ liệu quyền/đơn vị từ client; kiểm tra Policy/module active ở server.
- [ ] Cập nhật `Docs/DATA_SCHEMA.md`/`Docs/DATABASE.md` khi thay đổi dữ liệu; không sửa migration đã chạy production.

### AI / Data (TV3)
- [ ] Chỉ xử lý dữ liệu có consent, đúng mục đích; không dùng API bên thứ ba thay model nội bộ.
- [ ] Không ghi kết quả dự đoán thành hồ sơ chính thức; phải chờ người xác nhận.
- [ ] Có manifest dữ liệu, baseline, ablation, metric, checkpoint và bằng chứng G0–G4 trước khi nghiệm thu.

### QA / Security (TV4)
- [ ] Kiểm tra acceptance criteria, test thực tế, quyền trái phép, gửi trùng, xung đột phiên bản và dữ liệu nhạy cảm.
- [ ] Không chấp nhận báo cáo "pass" nếu chưa có bằng chứng chạy test; ghi rõ phần chưa kiểm tra.
- [ ] Duy trì `DEVELOPMENT_STANDARDS.md` như Source of Truth; yêu cầu owner cập nhật khi có thay đổi.

### Team Lead / Architect (TV1)
- [ ] Duyệt thay đổi kiến trúc/contract/schema và xử lý xung đột giữa các owner.
- [ ] Kiểm tra không có mâu thuẫn Source of Truth, tên file cũ hoặc liên kết hỏng.
- [ ] Chỉ thực hiện merge/push vào nhánh bảo vệ khi đúng thẩm quyền và được yêu cầu.

## 3. Reviewer không tự review

- [ ] Tài liệu của TV1: TV5 review chính; TV2/TV3 tham gia nội dung kỹ thuật khi cần.
- [ ] Tài liệu của TV2–TV5: TV1 review chính; TV4 bổ sung review bảo mật/quyền khi liên quan.
- [ ] Không dùng chính owner làm reviewer duy nhất; không tự approve PR của mình.
- [ ] `DEVELOPMENT_STANDARDS.md`: TV4 là owner file; TV2 đóng góp Error Handling/Logging, TV5 đóng góp Git Workflow; mọi cập nhật qua owner file.

## 4. Quyền quyết định

- [ ] Thay đổi kiến trúc/contract/schema dùng chung: owner đề xuất → TV1 + reviewer duyệt; phá vỡ tương thích cần Sadowiz duyệt.
- [ ] Thêm/sửa tài liệu governance: owner → reviewer chính → TV1.
- [ ] Thay đổi quyền agent/tool hoặc vượt quyền mặc định: TV5/TV4 → TV1 → Sadowiz.
- [ ] Chính sách nghiệp vụ chưa có căn cứ: TV2/TV3 → chủ nghiệp vụ/Sadowiz; không tự mặc định.
- [ ] Merge/release vào nhánh bảo vệ: theo Git Workflow trong `DEVELOPMENT_STANDARDS.md` và người có quyền merge.
- [ ] Commit/push: chỉ khi Sadowiz yêu cầu rõ ràng; không tự động.

## 5. Tài liệu nguồn cần giữ nguyên

- [ ] `REQUIREMENTS.md`, `Docs/FUNCTION_REQUIREMENTS.md`, `Docs/UseCase.svg`, `plan.md`: giữ nguyên, chỉ thay đổi khi Sadowiz duyệt.
- [ ] `Docs/` giữ nguyên nội dung theo yêu cầu hiện tại; thay đổi tài liệu dự án phải có owner/reviewer.

## 6. Escalation

- [ ] Thiếu nguồn hoặc xung đột nội dung: owner ghi câu hỏi và dừng phần liên quan.
- [ ] Không thống nhất giữa hai owner: chuyển TV1 quyết định trong phạm vi kỹ thuật.
- [ ] Vượt phạm vi nghiệp vụ, quyền hạn, dữ liệu nhạy cảm hoặc Git: chuyển Sadowiz quyết định.
- [ ] Quyết định ảnh hưởng contract/schema: ghi vào `CHANGELOG.md` hoặc ADR khi thuộc loại quyết định kiến trúc.
