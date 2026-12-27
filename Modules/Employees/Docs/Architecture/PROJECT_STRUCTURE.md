# PROJECT_STRUCTURE — Cấu trúc source code module Employees

**Trạng thái:** Khung thư mục đã được tạo; phần lớn chỉ có `.gitkeep`, chưa có nghiệp vụ chạy được.  
**Nguồn kiến trúc:** [ARCHITECTURE.md](ARCHITECTURE.md). Tài liệu hướng dẫn chung đặt tại root `Modules/Employees/`; tài liệu thuộc dự án đặt trong `Docs/`.

## 1. Quy ước vị trí

| Thành phần | Vị trí | Trách nhiệm |
|---|---|---|
| Entry/guide documents | Root `Modules/Employees/` | README, AGENTS, CONTRIBUTING, GLOSSARY, CHANGELOG, DEVELOPMENT_STANDARDS, REQUIREMENTS |
| Project documents | `Modules/Employees/Docs/` | `Architecture/` chứa SPECIFICATION, scope, kiến trúc, dữ liệu, API, design; `Business process/` chứa tài liệu quy trình doanh nghiệp; `adr/` chứa quyết định kiến trúc |
| HTTP | `App/Http/Controllers`, `Requests`, `Resources` | Tiếp nhận request/response; validation; không nhồi nghiệp vụ |
| Domain services | `App/Services/...` | Điều phối nghiệp vụ, transaction, idempotency, audit |
| Models | `App/Models/` | Eloquent, quan hệ, cast; không chứa logic phê duyệt |
| Policies | `App/Policies/` | Quyền theo hành động, đơn vị, bản ghi và trường nhạy cảm |
| Contracts | `App/Contracts/` | Interface tích hợp; adapter hiện thực qua provider |
| Events/Listeners/Jobs | `App/Events`, `Listeners`, `Jobs` | Sự kiện sau commit, đồng bộ ngoài module, AI bất đồng bộ |
| Notifications | `App/Notifications/` | Thông báo theo quyền người nhận |
| DTOs/Enums/Exceptions | `App/DTOs`, `Enums`, `Exceptions` | Cấu trúc truyền dữ liệu, trạng thái PHP, lỗi nghiệp vụ |
| Database | `Database/Migrations`, `Seeders`, `Factories` | Migration và dữ liệu mẫu; không đặt migration nghiệp vụ vào lõi |
| Provider | `Providers/ModuleServiceProvider.php` | Đăng ký migration/view/tài nguyên module theo cơ chế ERP.Core |
| Routes | `Routes/` | `web.php` hiện được lõi nạp; API route cần provider đăng ký khi triển khai |
| Views/Frontend | `Resources/views`, `css`, `js`, `images` | Giao diện theo Use Case; không lưu tài liệu nhạy cảm |
| AI | `AI/` | Dataset, training, evaluation, serving, experiments, artifacts; không phải nơi lưu dữ liệu thật tùy tiện |
| Tests | `Tests/Unit`, `Feature`, `Integration`, `Fixtures` | Kiểm thử module Employees độc lập với bộ test 24 module |

## 2. Namespace và autoload

- Composer ánh xạ `Modules\\` → `Modules/`. File `Modules/Employees/App/Models/Employee.php` dùng namespace `Modules\Employees\App\Models`.
- Giữ đúng chữ hoa/thường để chạy ổn định trên Linux.
- Provider của module phải nằm tại `Providers/ModuleServiceProvider.php` theo scanner lõi; không đặt provider riêng trong `App/Providers` nếu muốn scanner tự phát hiện.
- Không tạo lại cấu trúc Laravel thứ hai trong module; dùng convention của ERP.Core.

## 3. Cây thư mục khung

```text
Modules/Employees/
├── App/{Http,Models,Policies,Services,Contracts,Jobs,Events,Listeners,Notifications,DTOs,Enums,Exceptions,Observers}
├── AI/{Datasets,SkillExtraction,CourseRecommendation,Serving,Shared,Experiments,Artifacts}
├── Config/config.php
├── Database/{Migrations,Seeders,Factories}
├── Dockers/
├── Docs/{Architecture,Business process,adr}/
├── Examples/
├── Lang/
├── Providers/
├── Resources/{views,css,js,images}
├── Routes/web.php
├── Tests/{Unit,Feature,Integration,Fixtures}
└── root guide/governance documents
```

## 4. Quy tắc thay đổi cấu trúc

- Không tự tạo/xóa/đổi tên thư mục ngoài cấu trúc đã duyệt; nếu cần thêm, tạo task riêng có người duyệt.
- Không đặt code nghiệp vụ trong `Examples/`; giữ `Examples/` làm mẫu tham khảo.
- Không dùng bảng `training_*` của runtime mẫu làm bảng nghiệp vụ chính thức.
- Khi thay đổi cấu trúc ảnh hưởng nhiều nhiệm vụ, cập nhật `ARCHITECTURE.md`, `PROJECT_STRUCTURE.md` và thông báo cho người phụ trách, người đánh giá của từng nhiệm vụ.
