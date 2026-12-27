# ADR-0002: Employees là phân hệ modular monolith trong ERP.Core

- **Status:** Accepted (theo kiến trúc dự án và quy tắc `.agent/RulesForPi.md`)
- **Date:** 2026-12-25
- **Related:** `Docs/Architecture/ARCHITECTURE.md`, `Docs/Architecture/PROJECT_STRUCTURE.md`, `CUSTOMIZATION_GUIDE.md`

## Context

ERP.Core là ứng dụng Laravel gồm nhiều module nghiệp vụ. Employees phải phát triển trong cùng nền tảng, dùng chung xác thực, phân quyền, scanner module, queue và Docker, nhưng không được sửa tùy tiện các module khác.

## Alternatives

- Xây Employees thành service/Laravel riêng.
- Đưa toàn bộ code Employees vào `app/` của ERP.Core.
- Giữ Employees là module trong `Modules/Employees/`.

## Decision

Employees là một module trong **ERP.Core modular monolith**, đặt tại `Modules/Employees/`. Mở rộng chỉ thực hiện trong module này; provider riêng đăng ký tài nguyên module; tương tác với module khác qua contract/event/adapter, không truy cập bảng nghiệp vụ của module khác.

## Rationale

- Tận dụng hạ tầng ERP.Core, tránh phân tán xác thực/quyền/dữ liệu.
- Giữ ranh giới module rõ ràng, cho phép nhiều developer/agent làm song song theo owner.
- Phù hợp phạm vi đồ án và quy tắc chỉ code trong module.

## Consequences

- Namespace phải tuân thủ `Modules\Employees\...`; provider ở `Providers/ModuleServiceProvider.php`.
- Mọi phụ thuộc ngoài module phải định nghĩa contract/version rõ ràng.
- Không coi việc tạo thư mục skeleton là đã triển khai nghiệp vụ; cần test/tài liệu chứng minh.
