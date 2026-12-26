# TECH_STACK — Công nghệ và phiên bản

**Trạng thái:** Ghi nhận công nghệ đã thấy trong cấu hình dự án; không khẳng định mọi thành phần đã được kiểm thử đa hệ quản trị.

## 1. Đã xác nhận từ cấu hình

| Thành phần | Phiên bản / ghi nhận | Nguồn |
|---|---|---|
| PHP | `^8.3` | `composer.json` gốc ERP.Core |
| Laravel Framework | `^13.0` | `composer.json` |
| Laravel Sanctum | `^4.5` | `composer.json` |
| `spatie/laravel-permission` | `^8.0` | `composer.json` |
| `nwidart/laravel-modules` | `^13.0` (dependency; cơ chế nạp thực tế là scanner của dự án) | `composer.json`, `CUSTOMIZATION_GUIDE.md` |
| Database | MySQL 8.0; PostgreSQL 15; SQL Server 2022 có profile trong Docker Compose | `docker-compose.yml`; chưa có bằng chứng test đủ ba hệ |
| Docker | Docker Compose với `erp-app`, queue worker, MySQL/PostgreSQL/MSSQL profiles, Qdrant, Ollama | `docker-compose.yml` |
| Queue | Laravel queue worker; cấu hình hiện tại có queue `default`, `examples` và các queue AI | `docker-compose.yml`, `config/queue.php` |
| Frontend | Blade/CSS/JS trong `Resources/` | Cấu trúc dự án, `CUSTOMIZATION_GUIDE.md` |
| AI (đề xuất) | Python, PyTorch; serving nội bộ (FastAPI hoặc tương đương) — chưa cài/chưa xác nhận trong code hiện tại | Thiết kế đề xuất, chưa phải dependency đã chốt |

## 2. Quy ước phiên bản

- Không nâng version Laravel/PHP hoặc thêm dependency lớn nếu chưa có phê duyệt và cập nhật `DEVELOPMENT_STANDARDS.md` (Dependencies).
- Không ghi version chưa kiểm chứng vào tài liệu như sự thật; khi chốt dependency phải ghi nguồn và ngày kiểm tra.
- AI model/dataset phải có version, checksum và manifest khi triển khai; không commit checkpoint/dataset lớn vào Git.
- Database: viết Eloquent/Query Builder, tránh kiểu dữ liệu đặc thù; xác nhận driver thực tế trước khi kết luận tương thích.

## 3. Công cụ chất lượng

- PHP: cú pháp `php -l`, test Laravel theo `DEVELOPMENT_STANDARDS.md` (Testing); lint/format theo `DEVELOPMENT_STANDARDS.md` (Coding Standard).
- Python AI: cấu hình lint/type/test sẽ chốt khi tạo code AI; chưa tuyên bố đã có công cụ.
- Git: theo `DEVELOPMENT_STANDARDS.md` (Git Workflow); CI/CODEOWNERS chưa bật trong đợt này.
