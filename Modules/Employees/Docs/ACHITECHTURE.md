# Kiến trúc phân hệ Employees

Gốc phân hệ: `D:\WebEmployees\Modules\Employees`. Mọi đường dẫn dưới đây tính từ gốc này. Trước khi sửa, đọc [quy ước chung cho agent](../AGENT_CONTRACT.md) và [yêu cầu gốc](../REQUIREMENTS.md).

## 1. Hiện trạng và phạm vi

Employees là phân hệ của ERP.Core (Laravel modular monolith), không phải ứng dụng Laravel thứ hai. ERP.Core cung cấp xác thực, hạ tầng phân quyền, nạp module và hàng đợi. Employees chịu trách nhiệm về hồ sơ, lịch sử công việc, hợp đồng, khả dụng, bàn giao và đề xuất phát triển kỹ năng.

`Config/config.php`, `Routes/web.php` và `Examples/` đã có sẵn. Luồng mẫu `/modules/employees/examples` kiểm tra checklist trên bản nháp, không phải quyết định tiếp nhận. Những thư mục có `.gitkeep` là **khung dự kiến**, chưa có chức năng chạy được. Sơ đồ dưới đây mô tả thiết kế đích; chưa có provider riêng, bảng nghiệp vụ mới hay model AI được triển khai bởi việc tạo khung.

## 2. Bản đồ thư mục

```text
Employees/
├── AGENT_CONTRACT.md       Quy tắc chung cho mọi agent làm việc trong module
├── REQUIREMENTS.md         Nguồn nghiệp vụ và tiêu chí nghiệm thu
├── App/
│   ├── Http/               Controllers, Requests, Resources (phản hồi API)
│   ├── Models/             Thực thể Eloquent, quan hệ và ánh xạ dữ liệu
│   ├── Policies/           Quyền theo hành động, đơn vị, hồ sơ và trường
│   ├── Services/           Điều phối giao dịch và thực thi quy tắc nghiệp vụ
│   ├── Contracts/          Interface tương tác với hệ thống khác
│   ├── Jobs/               Tác vụ nền có kiểm tra quyền và phiên bản
│   ├── Events/             Sự kiện nghiệp vụ sau khi xác nhận thay đổi
│   ├── Listeners/          Tiếp nhận sự kiện và điều phối tác vụ liên quan
│   ├── Notifications/      Thông báo theo quyền người nhận
│   ├── DTOs/               Cấu trúc dữ liệu truyền giữa các lớp
│   ├── Enums/              Tập giá trị trong PHP, không phải ENUM của DB
│   ├── Exceptions/         Lỗi nghiệp vụ có thể xử lý
│   └── Observers/          Theo dõi vòng đời model, không thay service duyệt
├── AI/                     Huấn luyện, đánh giá và suy luận nội bộ
├── Config/                 Cấu hình và metadata module
├── Database/               Migrations, Seeders, Factories
├── Dockers/                Định nghĩa triển khai bổ sung khi được duyệt
├── Docs/                   Kiến trúc, Use Case và yêu cầu chức năng
├── Examples/               Mẫu kỹ thuật gốc, fixtures và hợp đồng AI mẫu
├── Lang/                   Bản dịch khi cần
├── Providers/              Điểm đăng ký tài nguyên Laravel của module
├── Resources/              views, css, js, images cho giao diện
├── Routes/                 Điểm vào HTTP; web.php được lõi nạp
└── Tests/                  Unit, Feature, Integration, Fixtures
```

### Quy ước nạp lớp và tài nguyên

- [Composer của ERP.Core](../../../composer.json) ánh xạ `Modules\` tới `Modules/`. Ví dụ `App/Models/Employee.php` dùng namespace `Modules\Employees\App\Models`. Giữ đúng chữ hoa/thường để chạy trên Linux.
- [Scanner lõi](../../../app/Providers/ModuleServiceProvider.php) tìm `Providers/ModuleServiceProvider.php` và lớp `Modules\Employees\Providers\ModuleServiceProvider`, **không** tìm trong `App/Providers`. Khi triển khai provider, đăng ký migration bằng `loadMigrationsFrom`, view bằng `loadViewsFrom` và tài nguyên cần dùng. Không đăng ký lại scanner hay nạp `Routes/web.php` lần hai.
- API, bản dịch, tài nguyên trình duyệt và worker riêng cần cơ chế đăng ký hoặc triển khai tương ứng. Tạo thư mục không tự công khai file, chạy worker hay kích hoạt route. Không đặt CV, hợp đồng trong `Resources/` hoặc vùng public.

## 3. Từ yêu cầu đến mã nguồn

Đối chiếu [sơ đồ Use Case](UseCase.svg) và [đặc tả](YeuCauChucNang.md). Các cột dịch vụ và giao diện là đường dẫn tương đối trong `App/Services/` và `Resources/views/`.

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

## 4. Luồng xử lý đích

```text
Routes → middleware → Request + Controller → Policy → Service → Models / Database
                                                         │
                                                   sau commit
                                                         ↓
                                           Event → Listener / Job
                                                         ↓
                                           Adapter nội bộ / thông báo
```

Ví dụ duyệt nghỉ: máy chủ lấy người duyệt từ phiên đăng nhập, kiểm tra quyền trên đơn, khóa hoặc kiểm tra phiên bản và số dư trong cùng giao dịch. Ghi quyết định, biến động phép và dấu vết một lần. Sau commit mới phát sự kiện khả dụng. Nếu Planning không hoạt động, đánh dấu cần đối soát thay vì báo đã đồng bộ. Thử lại dùng cùng mã sự kiện, không trừ phép lần nữa.

Ranh giới dữ liệu: Planning nhận ngày hiệu lực và khả dụng; Timesheets/Project nhận mã nhân viên, đơn vị và quan hệ quản lý; Documents/Sign nhận tham chiếu tài liệu và kết quả ký theo quyền. Không giả định các module phụ thuộc luôn được cài đặt.

## 5. Phần AI

`App/Services/AI` là phía PHP: xác minh quyền, sự đồng ý, đóng gói dữ liệu tối thiểu và tiếp nhận đề xuất. `AI/` là phía mô hình, không được tự ghi hồ sơ chính thức.

- `SkillExtraction/` và `CourseRecommendation/` đều tách `Training/`, `Evaluation/`, `Inference/` để phân biệt huấn luyện, đo chất lượng và dự đoán.
- `Shared/` chứa xử lý dùng chung; `Serving/` là giao diện suy luận do nhóm vận hành.
- `Datasets/{Raw,Processed,Splits}` chứa dữ liệu cục bộ theo giai đoạn. `Experiments/` lưu đầu ra thử nghiệm và `Artifacts/` lưu checkpoint cục bộ. Xem [quy tắc loại trừ](../AI/.gitignore). Đây không phải cơ chế bảo mật hay nơi lưu CV thật mặc định.
- Kiểm tra lại quyền, sự đồng ý và phiên bản trước khi công bố. Nếu nguồn cũ, mất quyền hoặc model không khả dụng, không tự động áp dụng dự đoán. Lưu bằng chứng theo [chuẩn AI](../../../AI_REQUIREMENTS_STANDARD.md).

## 6. Kiểm thử và thứ tự phát triển

`Tests/Unit` kiểm tra quy tắc và chuyển trạng thái; `Feature` kiểm tra HTTP, quyền và lỗi đầu vào; `Integration` kiểm tra transaction, queue và phụ thuộc; `Fixtures` chỉ chứa dữ liệu giả. Cần cấu hình phát hiện test khi triển khai, không suy ra test đã chạy từ sự tồn tại của thư mục.

Ưu tiên provider và kiểm thử nạp module → tổ chức và hồ sơ → UC-01 đến UC-05 → tích hợp UC-06 và UC-07. Chốt nguồn dữ liệu AI và quyền sử dụng từ đầu, song song với phần nghiệp vụ. Không dùng bảng `training_*` làm dữ liệu nhân sự chính thức.
