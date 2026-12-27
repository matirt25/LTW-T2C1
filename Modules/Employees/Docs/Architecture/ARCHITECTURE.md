# Kiến trúc phân hệ Employees

**Trạng thái:** Đang hiệu lực (thiết kế đích; nghiệp vụ chưa triển khai) — kiến trúc module Employees.

Gốc phân hệ: `D:\WebEmployees\Modules\Employees`. Mọi đường dẫn dưới đây tính từ gốc này. Trước khi sửa, đọc [quy ước chung cho agent](../../AGENTS.md) và [yêu cầu gốc](../../REQUIREMENTS.md).

## 1. System Overview — Tổng quan hệ thống

Employees là phân hệ của ERP.Core (Laravel modular monolith), không phải ứng dụng Laravel thứ hai. ERP.Core cung cấp xác thực, hạ tầng phân quyền, nạp module và hàng đợi. Employees chịu trách nhiệm về hồ sơ, lịch sử công việc, hợp đồng, khả dụng, bàn giao và đề xuất phát triển kỹ năng.

`Config/config.php`, `Routes/web.php` và `Examples/` đã có sẵn. Luồng mẫu `/modules/employees/examples` kiểm tra checklist trên bản nháp, không phải quyết định tiếp nhận. Những thư mục có `.gitkeep` là **khung dự kiến**, chưa có chức năng chạy được. Sơ đồ dưới đây mô tả thiết kế đích; chưa có provider riêng, bảng nghiệp vụ mới hay model AI được triển khai bởi việc tạo khung.

## 2. Components — Thành phần

Xem [bản đồ thư mục](PROJECT_STRUCTURE.md). Phần nghiệp vụ hiện mới là **skeleton**. Trong thiết kế đích, lớp HTTP nhận yêu cầu; policy giới hạn quyền; service điều phối nghiệp vụ và giao dịch; model lưu trạng thái. Listener và job xử lý thông báo, đồng bộ và suy luận sau khi dữ liệu đã được xác nhận.

### Quy ước nạp lớp và tài nguyên

- [Composer của ERP.Core](../../../../composer.json) ánh xạ `Modules\` tới `Modules/`. Ví dụ `App/Models/Employee.php` dùng namespace `Modules\Employees\App\Models`. Giữ đúng chữ hoa/thường để chạy trên Linux.
- [Scanner lõi](../../../../app/Providers/ModuleServiceProvider.php) tìm `Providers/ModuleServiceProvider.php` và lớp `Modules\Employees\Providers\ModuleServiceProvider`, **không** tìm trong `App/Providers`. Khi triển khai provider, đăng ký migration bằng `loadMigrationsFrom`, view bằng `loadViewsFrom` và tài nguyên cần dùng. Không đăng ký lại scanner hay nạp `Routes/web.php` lần hai.
- API, bản dịch, tài nguyên trình duyệt và worker riêng cần cơ chế đăng ký hoặc triển khai tương ứng. Tạo thư mục không tự công khai file, chạy worker hay kích hoạt route. Không đặt CV, hợp đồng trong `Resources/` hoặc vùng public.

## 3. Module Responsibilities — Trách nhiệm theo luồng

Đối chiếu [đặc tả](SPECIFICATION.md); sơ đồ Use Case sẽ được bổ sung sau. Các cột dịch vụ và giao diện là đường dẫn tương đối trong `App/Services/` và `Resources/views/`.

| Luồng | Dịch vụ phụ trách | Giao diện | Điều kiện cần chứng minh |
|---|---|---|---|
| HR-MF-01 | Employee, Organization, Onboarding | employees, departments, positions, onboarding | Gửi lại không sinh hai nhân viên |
| HR-MF-02 | Transfer, Organization | transfers, employees, reports | Tra cứu đúng lịch sử tại ngày hiệu lực |
| HR-MF-03 | Contract | contracts | Gia hạn không ghi đè tệp đã ký |
| HR-MF-04 | Leave | leaves, approvals | Nghỉ đã duyệt làm thay đổi khả dụng đúng khoảng |
| HR-MF-05 | Offboarding | offboarding, approvals | Thu hồi đúng mốc, không xử lý bàn giao hai lần |
| HR-MF-06 | Skill, AI | skills | Có đồng ý, bằng chứng nguồn và xác nhận trước khi ghi |
| HR-MF-07 | Training, AI | training | Chỉ đề xuất khóa đủ điều kiện; không tự ghi danh |

`layouts` và `components` dùng chung. `dashboard` và `reports` chỉ tổng hợp dữ liệu người xem được phép truy cập. `App/Services/Contract` xử lý **hợp đồng lao động**, khác `App/Contracts` là **interface kỹ thuật**.

## 4. Data Flow — Luồng dữ liệu

Đầu vào hợp lệ được kết hợp với người dùng, phạm vi và dữ liệu nguồn do máy chủ truy vấn. Service ghi bản nghiệp vụ, lịch sử và audit trong cùng giao dịch. Phản hồi chỉ chứa trường được phép xem; sự kiện chỉ mang dữ liệu cần thiết cho từng bên nhận. Đề xuất AI lưu riêng với hồ sơ chính thức.

## 5. Control Flow — Luồng điều khiển

Ví dụ duyệt nghỉ: máy chủ lấy người duyệt từ phiên đăng nhập, kiểm tra quyền trên đơn, khóa hoặc kiểm tra phiên bản và số dư trong cùng giao dịch. Ghi quyết định, biến động phép và dấu vết một lần. Sau commit mới phát sự kiện khả dụng. Service phải bảo đảm thứ tự này một cách tường minh vì [cấu hình queue](../../../../config/queue.php) đặt `after_commit` của kết nối database là `false`. Nếu Planning không hoạt động, đánh dấu cần đối soát thay vì báo đã đồng bộ. Thử lại dùng cùng mã sự kiện, không trừ phép lần nữa.

## 6. Dependency Direction — Chiều phụ thuộc

Controller và job gọi service, không gọi lẫn nhau. Service phụ thuộc interface trong `App/Contracts`, adapter hiện thực interface và được liên kết qua provider. Không ghi thẳng bảng của module khác; mô hình AI không phụ thuộc controller và không có quyền sửa hồ sơ.

## 7. State Management — Quản lý trạng thái

Cơ sở dữ liệu nghiệp vụ là nguồn trạng thái chính. Giữ lịch sử theo ngày hiệu lực; điều chuyển tương lai chưa thay đổi quyền hiện tại. Tạo phiên bản mới khi gia hạn hợp đồng. Tách quyết định đã commit khỏi trạng thái đồng bộ từng đích. Job có mã theo dõi và trạng thái chờ, đang chạy, hoàn tất, thất bại hoặc hết hiệu lực. Không dùng trạng thái giao diện để quyết định phê duyệt.

## 8. External Integrations — Tích hợp ngoài module

Ranh giới dữ liệu: Planning nhận ngày hiệu lực và khả dụng; Timesheets/Project nhận mã nhân viên, đơn vị và quan hệ quản lý; Documents/Sign nhận tham chiếu tài liệu và kết quả ký theo quyền. Không giả định các module phụ thuộc luôn được cài đặt.

### AI nội bộ

`App/Services/AI` là phía PHP: xác minh quyền, sự đồng ý, đóng gói dữ liệu tối thiểu và tiếp nhận đề xuất. `AI/` là phía mô hình, không được tự ghi hồ sơ chính thức.

- `SkillExtraction/` và `CourseRecommendation/` đều tách `Training/`, `Evaluation/`, `Inference/` để phân biệt huấn luyện, đo chất lượng và dự đoán.
- `Shared/` chứa xử lý dùng chung; `Serving/` là giao diện suy luận do nhóm vận hành.
- `Datasets/{Raw,Processed,Splits}` chứa dữ liệu cục bộ theo giai đoạn. `Experiments/` lưu đầu ra thử nghiệm và `Artifacts/` lưu checkpoint cục bộ. Xem [quy tắc loại trừ](../../AI/.gitignore). Đây không phải cơ chế bảo mật hay nơi lưu CV thật mặc định.
- Kiểm tra lại quyền, sự đồng ý và phiên bản trước khi công bố. Nếu nguồn cũ, mất quyền hoặc model không khả dụng, không tự động áp dụng dự đoán. Lưu bằng chứng theo [chuẩn AI](../../../../AI_REQUIREMENTS_STANDARD.md).

## 9. System Constraints — Ràng buộc hệ thống

Chỉ phát triển trong `Modules/Employees/`. Không gửi dữ liệu đến API AI bên thứ ba. Thiếu bằng chứng G0–G4 không được coi là nghiệm thu AI.

`Tests/Unit` kiểm tra quy tắc và chuyển trạng thái; `Feature` kiểm tra HTTP, quyền và lỗi đầu vào; `Integration` kiểm tra transaction, queue và phụ thuộc; `Fixtures` chỉ chứa dữ liệu giả. Cần cấu hình phát hiện test khi triển khai, không suy ra test đã chạy từ sự tồn tại của thư mục.

Ưu tiên provider và kiểm thử nạp module → tổ chức và hồ sơ → UC-01 đến UC-05 → tích hợp UC-06 và UC-07. Chốt nguồn dữ liệu AI và quyền sử dụng từ đầu, song song với phần nghiệp vụ. Không dùng bảng `training_*` làm dữ liệu nhân sự chính thức.

## 10. Diagrams — Sơ đồ thiết kế đích

```text
Routes → middleware → Request + Controller → Policy → Service → Models / Database
                                                         │
                                                   sau commit
                                                         ↓
                                           Event → Listener / Job
                                                         ↓
                                           Adapter nội bộ / thông báo
```

```text
Job PHP → kiểm tra quyền, consent, phiên bản → model server nội bộ
                                                     ↓
Hồ sơ ← giao dịch sau xác nhận ← đề xuất hợp lệ ← kiểm tra lại nguồn và quyền
```

Đường ghi hồ sơ chỉ áp dụng cho kỹ năng đã xác nhận. Gợi ý khóa học không tự ghi danh.
