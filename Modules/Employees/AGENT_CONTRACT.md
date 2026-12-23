# AGENT_CONTRACT — Employees

**Phạm vi:** `D:\WebEmployees\Modules\Employees` và mọi thư mục con. Đây là quy ước chung cho người và agent làm việc trên Employees, không phải cấu hình toàn máy. Khi giao việc cho agent mới, dẫn đường dẫn file này và yêu cầu đọc trước khi sửa. Không giả định công cụ tự nạp file có tên tùy chỉnh.

## 1. Trước khi bắt đầu

1. Xác nhận thư mục làm việc, branch và thay đổi có sẵn bằng `git status --short`. Tách rõ thay đổi của người dùng với phần việc được giao. Không khôi phục các module vắng mặt nếu chưa được yêu cầu.
2. Đọc quy tắc dự án trong `.agent/` ở gốc ERP.Core nếu có, file này, [kiến trúc](Docs/ACHITECHTURE.md) và phần liên quan trong [REQUIREMENTS.md](REQUIREMENTS.md). Kiểm tra [hướng dẫn custom](../../CUSTOMIZATION_GUIDE.md) trước khi thay đổi cơ chế nạp module.
3. Ghi nhận phạm vi file, mã `HR-FR → HR-MF → HR-RQ → HR-AC`, điều kiện nghiệm thu và cách kiểm thử. Với công việc hạ tầng không có mã riêng, nêu luồng được hỗ trợ, không tự đặt mã nghiệp vụ.
4. Dùng [đặc tả](Docs/YeuCauChucNang.md) và [Use Case](Docs/UseCase.svg) để đối chiếu. `REQUIREMENTS.md` là nguồn nghiệp vụ chính; `Examples/` là ví dụ, không phải chính sách. Nếu có mâu thuẫn về quyền, dữ liệu hoặc phạm vi, dừng phần liên quan và hỏi người phụ trách thay vì tự quyết.

## 2. Giới hạn thay đổi

- Chỉ lập trình mở rộng trong `Modules/Employees/`. Không sửa ERP.Core, module khác, cấu hình hạ tầng chung hoặc phụ thuộc toàn dự án khi chưa được cho phép rõ ràng.
- Không tự tạo, xóa hoặc đổi tên thư mục; không tự sửa tài liệu hay hợp đồng này ngoài phạm vi đã được người dùng duyệt. Không ghi đè thay đổi của người khác. Nếu cần thay đổi cùng file, thống nhất người chịu trách nhiệm trước.
- Không tự chạy lệnh xóa dữ liệu, reset, clean, migration phá hủy hay thay đổi database dùng chung. Chỉ dùng dữ liệu giả cho thử nghiệm được phép.
- Không tự commit, push, đổi remote, merge hay viết lại lịch sử. Chỉ thực hiện thao tác Git được yêu cầu; kiểm tra URL push và nhánh đích ngay trước khi thực hiện. Stage đúng đường dẫn đã duyệt, không dùng `git add -A` toàn repo.
- **Tuyệt đối không push lên `ChienNguyensrdn/project-php-hk1-2026`**, kể cả qua SSH, alias hay remote khác. Repo làm việc dự kiến là `matirt25/LTW-T2C1`; nếu đích không khớp, dừng xác nhận. Tên repo không thay thế quyền push.

## 3. Hợp đồng kỹ thuật

- Tôn trọng PSR-4: `App/Models/...` tương ứng `Modules\Employees\App\Models`. Provider của module ở `Providers/ModuleServiceProvider.php`. Không nạp `Routes/web.php` hai lần. Không tạo class giả chỉ để lấp khung.
- Controller tiếp nhận và trả kết quả; Request kiểm tra đầu vào; Policy quyết định quyền; Service điều phối nghiệp vụ; Model ánh xạ dữ liệu. Không tin mã đơn vị, quyền, trạng thái duyệt hoặc chủ hồ sơ do client tự khai.
- Kiểm tra module đang bật, xác thực, quyền thao tác, phạm vi bản ghi và trường nhạy cảm cả khi truy cập trực tiếp, tải tệp, xuất báo cáo hoặc chạy job. Không dùng Super Admin để né kiểm thử quyền.
- Dùng migration trong module, Schema Builder và Eloquent/Query Builder. Tránh ENUM đặc thù và SQL phụ thuộc một driver. Nêu rõ hệ quản trị đã kiểm thử, không mặc định hỗ trợ đủ ba hệ.
- Với thao tác ghi nhiều bước: transaction, ràng buộc duy nhất phù hợp, kiểm tra phiên bản và chống xử lý trùng. Lưu lịch sử hiệu lực, lý do và dấu vết tối thiểu; không ghi đè hợp đồng đã ký hoặc xóa hàng loạt lịch sử khi nghỉ việc.
- Chỉ phát job có tác động bên ngoài sau commit. Bên nhận chống trùng theo mã yêu cầu/sự kiện, đối chiếu nguồn và phiên bản. Không báo thành công khi chưa có xác nhận. Thay đổi schema, route, payload, event hoặc quyền dùng chung phải nêu bên bị ảnh hưởng và phương án tương thích trước khi triển khai.

## 4. Dữ liệu và AI

- Không đưa mật khẩu, token, `.env`, CV thật, thông tin định danh, hợp đồng riêng tư, dataset hoặc checkpoint vào Git, log, prompt hay báo cáo. `.gitignore` không bảo vệ dữ liệu đã được Git theo dõi.
- Đọc [chuẩn AI](../../AI_REQUIREMENTS_STANDARD.md), mục 13 của yêu cầu gốc và [hợp đồng mẫu](Examples/ai_contract.json). Chỉ xử lý dữ liệu có nguồn hợp lệ, đúng mục đích và sự đồng ý. Kiểm tra lại quyền và phiên bản trước khi công bố kết quả.
- HR-AI-01 chỉ đề xuất kỹ năng có bằng chứng. HR-AI-02 dùng kỹ năng đã xác nhận và mục tiêu tự chọn. Không tự động ra quyết định nhân sự hoặc thay đổi hồ sơ từ dự đoán.
- Huấn luyện, suy luận và đánh giá bằng mô hình nhóm vận hành. Không thay bằng API bên thứ ba, validator hoặc fixture. Thiếu điều kiện G0 thì dừng tác vụ AI liên quan; không dựng số liệu hoặc tuyên bố đạt G0–G4 khi thiếu bằng chứng.

## 5. Kiểm tra và bàn giao

Chạy các kiểm tra phù hợp với thay đổi: cú pháp, nạp module, kiểm thử nghiệp vụ, từ chối trái quyền, gửi lại, xung đột phiên bản và lỗi phụ thuộc khi liên quan. Kiểm tra `git diff --check`, `git status --short` và danh sách file mới trước khi bàn giao. Không coi test của bản ERP 24 module là bằng chứng cho bản local chỉ có Employees.

**Mẫu bàn giao cho agent tiếp theo:**

```text
Phạm vi / mã yêu cầu:
File đã thay đổi và thay đổi có sẵn cần giữ:
Quyết định, interface hoặc dữ liệu bị ảnh hưởng:
Kiểm tra đã chạy và kết quả:
Chưa kiểm tra / lý do / rủi ro:
Việc tiếp theo và quyết định cần người dùng duyệt:
Trạng thái Git (chỉ ghi thao tác thực sự đã thực hiện):
```

Nếu cần thay đổi quy ước chung, trình rõ điều khoản và lý do để người dùng duyệt. Không tạo bản sao contract khác trong từng thư mục con.
