# AGENTS — Employees

**Trạng thái:** Đang triển khai · **Phạm vi duy nhất:** `D:\WebEmployees\Modules\Employees`. Đọc trước khi làm; [.agent/RulesForPi.md](.agent/RulesForPi.md) vẫn hiệu lực. Tài liệu không tự cấp quyền.

## Required Context — Đọc trước khi làm

Đây là điểm vào chung cho agent và sub-agent. Chỉ viết code trong `Modules/Employees/`. Sau khi đọc quy tắc tại đây và `.agent/RulesForPi.md`, đọc theo thứ tự dưới đây. Chỉ nạp phần liên quan nhưng không bỏ qua nguồn chuẩn của vùng sửa.

### Context Router — Tra cứu theo việc

1. Nhận việc: [README](README.md), [thuật ngữ](GLOSSARY.md), [quy tắc review](DEVELOPMENT_STANDARDS.md#code-review), các mục Roles, Permissions và Workflow bên dưới.
2. Nghiệp vụ: [yêu cầu gốc](REQUIREMENTS.md), [phạm vi](Docs/Architecture/PROJECT_SCOPE.md); đối chiếu [đặc tả](Docs/Architecture/SPECIFICATION.md); sơ đồ Use Case sẽ được bổ sung sau. `Examples/` chỉ minh họa.
3. Thiết kế: [kiến trúc](Docs/Architecture/ARCHITECTURE.md), [contract](Docs/Architecture/CONTRACT.md), [cấu trúc](Docs/Architecture/PROJECT_STRUCTURE.md); theo việc, tra `Docs/Architecture/DATA_SCHEMA.md`, `Docs/Architecture/API.md`, `Docs/Architecture/DESIGN.md`.
4. Thi công: [DEVELOPMENT_STANDARDS.md](DEVELOPMENT_STANDARDS.md) — Coding Standard, Git Workflow, Testing, Security, Definition of Done và các mục chuyên môn liên quan. Đọc file thực tế và thay đổi có sẵn trước khi sửa.

## Roles — Vai trò và phối hợp

| Vai trò | Đầu vào → kết quả | Giới hạn |
|---|---|---|
| `architect` | Yêu cầu và hiện trạng → đề xuất kiến trúc, ADR, contract, rủi ro | Không tự sửa nghiệp vụ hoặc duyệt thay đổi phá tương thích |
| `developer` / `coding` | Task đã duyệt, file, tiêu chí → code hoặc tài liệu, test, báo cáo | Không tự đổi contract công khai |
| `reviewer` | Thay đổi, yêu cầu và chuẩn → phát hiện phân loại, approve/request changes | Độc lập, chỉ đọc, không tự duyệt |
| `testing` | Yêu cầu và code liên quan → test, ca biên, kết quả và rủi ro | Không sửa sản phẩm để test pass |
| `docs` / `thinking` | Kế hoạch, yêu cầu và nguồn → tài liệu, checklist | Chỉ ghi tài liệu được giao |
| `scout` / `researcher` | Phạm vi khảo sát → báo cáo dẫn nguồn | Chỉ đọc, không suy diễn |

Chưa phân công cố định. Xác nhận phạm vi và người giao việc theo từng nhiệm vụ trước khi sửa. Không đổi vai để vượt quyền, không tự nhận quyền của owner/reviewer. Chia phạm vi ghi rời nhau; khi xung đột, dừng và thống nhất một người ghi mỗi file.

## Permissions — Ma trận quyền mặc định

| Hoạt động | Scout / Reviewer | Architect | Docs | Testing | Developer |
|---|---|---|---|---|---|
| Đọc trong module | Theo việc | Theo thiết kế | Theo việc | Test và code liên quan | Theo việc |
| Ghi tài liệu | Không | Chỉ khi được giao rõ | File được giao | Không | Chỉ task tài liệu |
| Ghi code/test | Không | Không | Không | Chỉ test được giao | Trong task |
| Kiểm tra | Không ghi | Không ghi | Link, cú pháp tài liệu | Test được phép | Theo task |
| Commit/push/đổi remote/merge | Không | Không | Không | Không | Chỉ thao tác được yêu cầu rõ |
| Mạng/API ngoài | Không | Không | Không | Không | Chỉ nguồn hợp lệ được duyệt, không cho AI/secret |
| Đọc/ghi DB | Không | Không | Không | DB test cô lập được phép | Không tự chạy trên DB chung |
| Đọc `.env`, secret, PII thật | Không | Không | Không | Không | Không |

Áp dụng quyền tối thiểu. Ngoài bảng phải xin phê duyệt cụ thể của người có thẩm quyền đối với nhiệm vụ; nếu chưa rõ, hỏi Sadowiz; task cấp dưới không thể bỏ quy tắc bảo mật hoặc cấm Git. Không tự đổi bảo vệ nhánh, bỏ hook/CI, mở PR hoặc xóa nhánh. Quyền commit không bao gồm quyền push. Khi được phép thao tác Git, kiểm tra URL fetch và mọi URL push, nhánh, diff và file staged.

## Execution Rules — Giới hạn thay đổi

- Xác nhận file, thay đổi có sẵn, tiêu chí và cách kiểm tra. Gắn mã `HR-FR → HR-MF → RQ → HR-AC` hoặc mã `SYS`, `UI`, `EXT`, `NFR` theo đặc tả nếu có; không tự đặt mã. Không sửa ERP.Core, module khác, hạ tầng hoặc phụ thuộc chung.
- Không tự dùng API ngoài hoặc thay đổi contract. Trước khi đổi cơ chế nạp module, yêu cầu người phụ trách cung cấp phần hướng dẫn custom liên quan.
- Không tự tạo, xóa hoặc đổi tên thư mục; không tự sửa tài liệu hay hợp đồng này ngoài phạm vi đã được người dùng duyệt. Không ghi đè thay đổi của người khác. Nếu cần thay đổi cùng file, thống nhất người chịu trách nhiệm trước.
- Không tự chạy lệnh xóa dữ liệu, reset, clean, migration phá hủy hay thay đổi database dùng chung. Chỉ dùng dữ liệu giả cho thử nghiệm được phép.
- Không tự commit, push, đổi remote, merge hay viết lại lịch sử. Chỉ dùng Git khi được yêu cầu rõ, kể cả đọc trạng thái; cấm force push và push nhánh bảo vệ. Nếu được giao push, kiểm tra URL push và nhánh đích ngay trước khi thực hiện. Stage đúng đường dẫn đã duyệt, không dùng `git add -A` toàn repo.
- **Tuyệt đối không push lên `ChienNguyensrdn/project-php-hk1-2026`**, kể cả qua SSH, alias hay remote khác. Repo làm việc dự kiến là `matirt25/LTW-T2C1`; nếu đích không khớp, dừng xác nhận. Tên repo không thay thế quyền push.

### Hợp đồng kỹ thuật

- Tôn trọng PSR-4: `App/Models/...` tương ứng `Modules\Employees\App\Models`. Provider của module ở `Providers/ModuleServiceProvider.php`. Không nạp `Routes/web.php` hai lần. Không tạo class giả chỉ để lấp khung.
- Controller tiếp nhận và trả kết quả; Request kiểm tra đầu vào; Policy quyết định quyền; Service điều phối nghiệp vụ; Model ánh xạ dữ liệu. Không tin mã đơn vị, quyền, trạng thái duyệt hoặc chủ hồ sơ do client tự khai.
- Kiểm tra module đang bật, xác thực, quyền thao tác, phạm vi bản ghi và trường nhạy cảm cả khi truy cập trực tiếp, tải tệp, xuất báo cáo hoặc chạy job. Không dùng Super Admin để né kiểm thử quyền.
- Dùng migration trong module, Schema Builder và Eloquent/Query Builder. Tránh ENUM đặc thù và SQL phụ thuộc một driver. Nêu rõ hệ quản trị đã kiểm thử, không mặc định hỗ trợ đủ ba hệ.
- Với thao tác ghi nhiều bước: transaction, ràng buộc duy nhất phù hợp, kiểm tra phiên bản và chống xử lý trùng. Lưu lịch sử hiệu lực, lý do và dấu vết tối thiểu; không ghi đè hợp đồng đã ký hoặc xóa hàng loạt lịch sử khi nghỉ việc.
- Chỉ phát job có tác động bên ngoài sau commit. Bên nhận chống trùng theo mã yêu cầu/sự kiện, đối chiếu nguồn và phiên bản. Không báo thành công khi chưa có xác nhận. Thay đổi schema, route, payload, event hoặc quyền dùng chung phải nêu bên bị ảnh hưởng và phương án tương thích trước khi triển khai.

### Dữ liệu và AI

- Không đưa mật khẩu, token, `.env`, CV thật, thông tin định danh, hợp đồng riêng tư, dataset hoặc checkpoint vào Git, log, prompt hay báo cáo. `.gitignore` không bảo vệ dữ liệu đã được Git theo dõi.
- Đọc mục 13 của yêu cầu gốc và [hợp đồng mẫu](Examples/ai_contract.json); yêu cầu cung cấp chuẩn AI được dẫn ở mục 13 nếu chưa có trong phạm vi. Chỉ xử lý dữ liệu có nguồn hợp lệ, đúng mục đích và sự đồng ý. Kiểm tra lại quyền và phiên bản trước khi công bố kết quả.
- HR-AI-01 chỉ đề xuất kỹ năng có bằng chứng. HR-AI-02 dùng kỹ năng đã xác nhận và mục tiêu tự chọn. Không tự động ra quyết định nhân sự hoặc thay đổi hồ sơ từ dự đoán.
- Huấn luyện, suy luận và đánh giá bằng mô hình nhóm vận hành. Không thay bằng API bên thứ ba, validator hoặc fixture. Thiếu điều kiện G0 thì dừng tác vụ AI liên quan; không dựng số liệu hoặc tuyên bố đạt G0–G4 khi thiếu bằng chứng.

## Workflow — Thực hiện, quản lý context và bàn giao

1. **Nhận việc:** chốt mục tiêu, file, giới hạn, tiêu chí nghiệm thu và thay đổi cần giữ.
2. **Thu thập context:** dùng Context Router, ghi đường dẫn bằng chứng. Tách điều đã xác nhận, chưa xác nhận, giả định và đề xuất. Không coi thư mục tồn tại là bằng chứng tính năng chạy. Nếu vô tình thấy dữ liệu nhạy cảm, không sao chép.
3. **Lập kế hoạch:** nêu mã yêu cầu, file, cách kiểm tra, rủi ro và câu hỏi. Khi yêu cầu hoặc file đổi, đọc lại hiện trạng, bỏ giả định cũ, cập nhật kế hoạch theo yêu cầu.
4. **Thực hiện:** theo Execution Rules; không refactor ngoài việc, sửa lịch sử hoặc tự điều chỉnh quy định cho khớp code. Báo liên kết hỏng/tên cũ, chỉ sửa trong phạm vi được giao.
5. **Tự kiểm tra:** đối chiếu thay đổi với phạm vi, kiểm tra secret, cú pháp, liên kết và test phù hợp theo quyền.
6. **Bàn giao:** dùng mẫu dưới đây. Agent cha chuyển cho child mục tiêu, tier, file, nguồn bắt buộc, điều cấm, mã yêu cầu, tiêu chí và phần đã làm; không giả định có lịch sử hội thoại. Child báo bằng chứng; agent cha kiểm chứng lại file thực tế, nhất là khi harness lỗi.
7. **Sau review:** sửa theo góp ý trong phạm vi; xin duyệt lại nếu phải đổi contract hoặc mở rộng task.

**Dừng phần liên quan và báo blocker** khi thiếu nguồn, mâu thuẫn, cần vượt phạm vi/quyền Git, cần dữ liệu nhạy cảm, có thay đổi contract/schema phá tương thích, test bắt buộc fail hoặc thiếu quyền/công cụ. Hỏi người giao việc, không đoán hay lách quyền.

### Mẫu bàn giao

```text
Phạm vi / mã yêu cầu:
File đã đọc, đã thay đổi và thay đổi có sẵn cần giữ:
Quyết định, interface hoặc dữ liệu bị ảnh hưởng:
Kiểm tra đã chạy và kết quả:
Chưa kiểm tra / lý do / rủi ro:
Việc tiếp theo và quyết định cần người dùng duyệt:
Trạng thái Git (chỉ ghi thao tác thực sự đã thực hiện):
```

## Completion Rules — Kiểm tra và bàn giao

- Đối chiếu tiêu chí, file mới và thay đổi thực tế. Chỉ chạy kiểm tra được phép: cú pháp, nạp module, nghiệp vụ, từ chối trái quyền, gửi lại, xung đột phiên bản và lỗi phụ thuộc khi liên quan. Không dùng test của bản ERP 24 module làm bằng chứng cho bản local chỉ có Employees.
- Theo mẫu bàn giao ở trên và Definition of Done trong `DEVELOPMENT_STANDARDS.md`, nêu bằng chứng, phần chưa kiểm tra, rủi ro và quyết định còn thiếu. Không tự merge hoặc tuyên bố đạt khi thiếu bằng chứng.
- Muốn đổi quy ước chung, trình điều khoản và lý do để người dùng duyệt. Không sao chép contract xuống thư mục con.
