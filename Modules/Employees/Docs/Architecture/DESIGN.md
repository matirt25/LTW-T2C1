# DESIGN — Hợp đồng Thiết kế UI/UX phân hệ Employees (v3)

- **Trạng thái:** Hợp đồng UI/UX chuẩn hóa v3 trên nhánh `feature/employees-ux-ui-mock` (đồng bộ giao diện sản xuất cho Dashboard `UI-02` + `UC-01` → `UC-04`, và **Cổng Nhân sự tương tác bằng React 19 + Tailwind CSS** cho `UC-01` → `UC-07` chờ cổng G0 / G0–G4).
- **Nguồn đối chiếu:** [REQUIREMENTS.md](../../REQUIREMENTS.md), [SPECIFICATION.md](SPECIFICATION.md) (mục 3 & mục 8 `UI-01`..`UI-11`), [use_case_specification.pdf](../use_case_specification.pdf), [ARCHITECTURE.md](ARCHITECTURE.md), [CONTRACT.md](CONTRACT.md).

---

## 1. Kiến trúc Frontend & Quy ước Framework (Contract bắt buộc)

| Hạng mục | Quy ước bắt buộc | Ghi chú kỹ thuật |
| --- | --- | --- |
| **CSS Framework nền** | **Tailwind CSS v3** (nạp từ `resources/views/layout.blade.php` của ERP.Core) + CSS Custom Properties `--hr-*` | **Tuyệt đối không nạp Bootstrap** để tránh xung đột preflight/reset, box-model và z-index modal. Chỉ dùng tiện ích hợp lệ của Tailwind v3 (`shadow-sm`, `shadow-md`, không dùng `shadow-2xs`/`shadow-xs` của v4). |
| **ReactJS & Đóng gói UI Mock** | **React 19 + Vite 6 + `lucide-react`** đóng gói cục bộ trong `Modules/Employees/Resources/js/` | Biên dịch thành bundle tĩnh `Resources/js/dist/employees-mocks.js` và cấp phát qua route nội bộ `GET /modules/employees/assets/employees-mocks.js` (có `auth`, `module.active:Employees`, `can:access Employees`). Không thêm `package.json`/`node_modules` ở thư mục gốc và không sửa `Dockerfile` / `composer.json`. |
| **Nguồn token duy nhất** | `Modules/Employees/Resources/css/employees-ui.css` | Được nhúng trực tiếp một lần (`@once`) qua `file_get_contents()` tại `components/design-system.blade.php` để đảm bảo 0 độ lệch giữa file CSS gốc và HTML render mà không cần sửa cấu hình Vite/build lõi. |
| **Phạm vi chỉnh sửa** | Chỉ bên trong `Modules/Employees/Resources/` | Không chỉnh sửa `resources/views/layout.blade.php` hoặc CSS/JS dùng chung của phân hệ khác. |
| **Ngôn ngữ giao diện** | Tiếng Việt nhất quán, rõ nghĩa nghiệp vụ | Định dạng ngày hiển thị `dd/mm/yyyy`; giá trị lưu trữ/API chuẩn ISO-8601. |
| **Biểu tượng (Icons)** | Inline SVG (`Heroicons` outline `24x24`, `stroke-width="2"`, `aria-hidden="true"`) + Avatar chữ viết tắt (`.hr-avatar`) | Không dùng emoji thô làm icon điều hướng, nút thao tác hoặc badge trạng thái trong giao diện. |

---

## 2. Hệ thống Token Thiết kế (`--hr-*`)

### 2.1 Bảng màu đa điểm nhấn & Bề mặt phân lớp (WCAG 2.1 AA ≥ 4.5:1)
- **Dark Executive Anchor (`.hr-hero-dark`, `.hr-sidebar-dark`):** Nền xanh đêm sâu `--hr-navy-950: #0b1120` → `--hr-navy-900: #0f172a` kết hợp quầng màu `violet`/`teal`/`orange` nhẹ và chữ trắng `#f8fafc` (tương phản > 14:1), tránh cảm giác trắng-xanh đơn điệu.
- **Primary Brand & Warm CTA:** Primary `--hr-primary: #4f46e5` (Indigo 600 — **6.29:1** với chữ trắng), nút CTA nhấn ấm `.hr-btn-accent` (`#f97316` → `#ea580c`) tạo điểm thu hút hành động chính rõ ràng.
- **Phân màu theo miền nghiệp vụ (`.hr-kpi-*`, `.hr-avatar-*`):**
  - **Tiếp nhận & Hồ sơ:** Indigo / Violet (`#4f46e5` / `#7c3aed`)
  - **Điều chuyển & Cơ cấu:** Teal / Cyan (`#0d9488` / `#0891b2`)
  - **Hợp đồng & Gia hạn:** Amber / Orange (`#d97706` / `#ea580c`)
  - **Nghỉ phép & Khả dụng:** Emerald (`#059669`)
  - **Nghỉ việc & Thu hồi:** Coral Rose (`#e11d48`)
  - **Kỹ năng & Đào tạo:** Violet / Fuchsia (`#7c3aed` / `#c026d3`)
- **3 Bảng màu chuyển nhanh (`[data-hr-theme]`):** Mặc định *Xanh Đêm & Cam* (`indigo`), *Cam Đất Ấm* (`terracotta`), *Ngọc Lục Bảo* (`emerald`).
- **Hiệu ứng & Trực quan hóa chuẩn Web hiện đại:**
  - Gradient nội suy `in oklab` / `in oklch` kèm fallback `@supports` (`--in-oklab`, `--in-oklch`).
  - Biểu đồ tỷ trọng phòng ban dạng **Conic-Gradient Donut (`.hr-donut`)** kèm chú giải phần trăm & danh sách truy cập bằng trình đọc màn hình; KPI kèm **SVG Sparkline**.
  - Chuyển động chỉ dùng `transform` và `opacity` (không `transition: all`), có `@media (forced-colors: active)` và `@media (prefers-reduced-motion: reduce)`.
- **Semantic Status Pills (`.badge[data-tone="..."]` & Tailwind semantic pills):**
  - `emerald` (Đang làm việc / Có hiệu lực / Đã duyệt / Hoàn tất): chữ `#065f46`, nền `#ecfdf5`, viền `#a7f3d0`.
  - `amber` (Đang chờ xử lý / Sắp hết hạn / Hồi tố / Chưa đủ căn cứ): chữ `#92400e`, nền `#fffbeb`, viền `#fde68a`.
  - `indigo` (Đang tiếp nhận / Đã ký chờ hiệu lực / Đề xuất mới): chữ `#3730a3`, nền `#eef2ff`, viền `#c7d2fe`.
  - `rose` (Từ chối / Chưa hoàn trả / Lỗi kết nối): chữ `#9f1239`, nền `#fff1f2`, viền `#fecdd3`.
  - `slate` (Bản nháp / Hết hạn / Đã hủy / Ngoài danh mục): chữ `#334155`, nền `#f1f5f9`, viền `#cbd5e1`.

### 2.2 Typography
- **Sans-serif chính (`--hr-font-sans`):** `'Plus Jakarta Sans'`, fallback hệ thống (`400`, `500`, `600`, `700`, `800`).
- **Monospace mã định danh & số liệu (`--hr-font-mono` / `.hr-mono`):** `'Fira Code'` với `font-variant-numeric: tabular-nums` áp dụng cho `employee_code`, `version`, `event_id`, ngày hiệu lực, điểm độ tin cậy và bộ đếm KPI.

---

## 3. Hợp đồng Thành phần Giao diện (Component Contracts)

1. **Thanh điều hướng phân hệ không tràn cuộn (`components/module-nav.blade.php` · `.hr-appbar`):**
   - Dùng `<nav aria-label="Điều hướng phân hệ Nhân sự">` bố cục 2 cụm gọn trong khung `max-w-6xl` (không gây thanh cuộn ngang trên desktop):
     - **Cụm Nghiệp vụ sản xuất:** *Tổng quan*, *Tiếp nhận*, *Điều chuyển*, *Cơ cấu*, *Hợp đồng*, *Nghỉ phép*.
     - **Cụm Lab · Mock:** *Nghỉ việc*, *Kỹ năng AI*, *Đào tạo AI*.
   - Mục đang mở bắt buộc có `aria-current="page"` kèm nền `--hr-primary-soft` **và** gạch chân `2.5px` (không chỉ dựa vào màu sắc — WCAG 1.4.1).
   - Không chứa các chuỗi nhạy cảm với kiểm thử hồi quy phân quyền (`"Chờ duyệt"`, `"phút"`).
2. **Giảm nhiễu thị giác cho quy tắc quản trị (`.hr-disclosure` / `<details>`):**
   - Các ghi chú ranh giới G0 / G0–G4 trên màn hình Prototype được đặt trong `<details class="hr-disclosure">` gọn một dòng kèm mũi tên xoay CSS (`summary::before`), không đặt thẻ `<h1>`–`<h6>` bên trong `<summary>` để tương thích trình đọc màn hình.
3. **Nút bấm & Phản hồi xúc giác (`.hr-btn-primary`, `.hr-btn-secondary`):**
   - Chiều cao tối thiểu `42px`–`44px`, phản hồi đủ 3 trạng thái riêng biệt: `:hover` (đổi bóng đổ/màu), `:active` (`scale: 0.98`), và `:focus-visible` (`outline: 2px solid var(--hr-primary)`).
4. **Hộp thoại xác nhận (`<dialog>` chuẩn HTML):**
   - Mọi thao tác từ chối, hủy hoặc thu hồi quyền dùng `<dialog aria-labelledby="...">` gọi qua `showModal()`, khóa cuộn nền bằng `dialog:modal` & `dialog::backdrop`, đóng được bằng phím `Esc`.
5. **Tab chuyển danh mục (`.hr-tablist` / `.hr-tab`):**
   - Đầy đủ `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"` và điều hướng bàn phím `ArrowLeft`, `ArrowRight`, `Home`, `End`.
6. **Bảng dữ liệu đáp ứng (`.hr-table-region`):**
   - Bọc trong vùng cuộn ngang `tabindex="0" role="region" aria-labelledby="..."`, có `<caption>`, `<th scope="col|row">` và avatar chữ viết tắt `.hr-avatar`.

---

## 4. Bản đồ Màn hình theo 7 Use Cases (`UC-01` → `UC-07`)

| Mã UC / UI | Yêu cầu | Route Web | Blade View | Trạng thái |
| --- | --- | --- | --- | --- |
| **UI-02** | Bảng tổng quan Bento KPI, biểu đồ phòng ban & danh bạ theo ACL | `GET /modules/employees` & `/dashboard` | `Resources/views/dashboard/index.blade.php` | **Hoạt động** |
| **Week 2 Studio** | Toàn bộ `UC-01` → `UC-07`, `UI-01` → `UI-11`, đổi 4 vai trò ACL/PII & `SYS-08` | `GET /modules/employees/ux-mock` | `Resources/views/mocks/studio.blade.php` + `Resources/js/src/pages/Week2StudioApp.jsx` | **ReactJS Prototype Tuần 2** |
| **UC-01** | `HR-FR-01` Tiếp nhận nhân viên mới, checklist, PII, consent CV | `GET /modules/employees/onboarding` (`create`, `{id}`, `{id}/edit`) | `Resources/views/onboarding/*.blade.php` | **Hoạt động** |
| **UC-02** | `HR-FR-02` Điều chuyển, đối chiếu Trước → Sau & lịch sử cơ cấu | `GET /modules/employees/transfers` & `/reports/history` | `Resources/views/transfers/*.blade.php`, `reports/history.blade.php` | **Hoạt động** |
| **UC-03** | `HR-FR-03` Lập, duyệt, ký PDF, gia hạn hợp đồng lao động | `GET /modules/employees/contracts` (`{record}`) | `Resources/views/contracts/*.blade.php` | **Hoạt động** |
| **UC-04** | `HR-FR-04` Xin nghỉ phép, sổ cái ngày phép & đồng bộ Planning | `GET /modules/employees/leave-requests` (`{record}`) | `Resources/views/leaves/*.blade.php` | **Hoạt động** |
| **UC-05** | `HR-FR-05` Nghỉ việc, bàn giao, thử lại 8a & thu hồi quyền 9a | `GET /modules/employees/offboarding` | `Resources/views/mocks/offboarding.blade.php` | **UX Prototype (RAM · Chờ G0)** |
| **UC-06** | `HR-FR-06` / `HR-AI-01` Workbench đối chiếu CV & duyệt kỹ năng AI | `GET /modules/employees/skills` | `Resources/views/mocks/skills-ai.blade.php` | **UX Prototype (RAM · Chờ G0–G4)** |
| **UC-07** | `HR-FR-07` / `HR-AI-02` Lọc mục tiêu & giỏ kế hoạch đào tạo Top-5 | `GET /modules/employees/training` | `Resources/views/mocks/training-ai.blade.php` | **UX Prototype (RAM · Chờ G0–G4)** |

---

## 5. Ranh giới Trung thực cho các Màn hình UX Prototype (`UC-05`, `UC-06`, `UC-07`)

- Mọi tương tác trên `UC-05`, `UC-06`, `UC-07` (xác nhận bàn giao, mô phỏng lỗi 503 / retry idempotent, soi câu bằng chứng CV, chấp nhận/chỉnh mã/từ chối kỹ năng, lọc mục tiêu và thêm vào kế hoạch học tập) hoạt động **trực tiếp trên bộ nhớ RAM trình duyệt** kèm thông báo `[Mô phỏng RAM]` và nút **Khôi phục mẫu**.
- Không ghi giả vào cơ sở dữ liệu sản xuất, không gọi API AI bên thứ ba và không công bố đầu ra model huấn luyện thật khi chưa qua cổng kiểm định `G0`–`G4`.
