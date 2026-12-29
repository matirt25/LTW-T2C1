# REVIEW_REPORT — Rà soát đặc tả và bộ sơ đồ Use Case Employees

Ngày: 2026-12-29 (cập nhật: đặc tả đã được duyệt; ảnh nhóm hóa theo UC-01…UC-07)  
Phạm vi: `Modules/Employees/Docs/Architecture/`  
Tài liệu rà soát: `Specification_Update.md` (đối chiếu `REQUIREMENTS.md`, `SPECIFICATION.md`, `CONTRACT.md`, source `Modules/Employees/App`) và `Employees.drawio` (UCD/AD).

## 1. Phương pháp và phạm vi

- Chia `Specification_Update.md` thành 3 nhóm cho subagent reviewer: (1) ma trận + UC-01…UC-03 + quy tắc, (2) UC-04…UC-07, (3) SYS/UI/EXT/BR.
- Đối chiếu chéo yêu cầu gốc, SRS tổng hợp, contract 2.0.0 và source FR01–FR04.
- Các lượt reviewer chạy nền gặp lỗi dịch vụ 503 ở lượt cuối; các phát hiện đã có từ lượt rà soát trước được kiểm tra lại thủ công trên file hiện tại. Không tuyên bố có kết quả runtime/PHP test.

## Trạng thái phê duyệt

- **Sadowiz đã duyệt các lỗi đặc tả chi tiết và cho phép chỉnh sửa** (theo yêu cầu ngày 2026-12-29).
- Đặc tả chi tiết `Specification_Update.md` được dùng làm nguồn tham khảo cho bộ sơ đồ Use Case/Activity.

## 2. Các nhóm đã rà soát và chỉnh sửa

| Nhóm | Lỗi/phát hiện chính | Trạng thái sau chỉnh sửa |
|---|---|---|
| Ma trận 7 UC | Thiếu mã RQ nguồn; cần truy vết cả mã AI | Đã bổ sung cột Quy tắc nguồn: `HR-RQ-CORE-01…05`, `HR-AI-01/02-RQ-01…10` |
| UC-01 Tiếp nhận | Thiếu nhánh từ chối, duyệt sớm và xử lý cùng mã khác nội dung | Đã bổ sung: duyệt sớm giữ `pending_onboarding` + `approved` đến `start_date`; khác payload trả 409 |
| UC-02 Điều chuyển | Gán nhầm dữ liệu tổ chức cho Planning; thiếu nhánh hủy/ hiệu lực tương lai | Planning chỉ nhận tham chiếu tối thiểu, mốc hiệu lực/khả dụng; Timesheets/Project nhận đơn vị/quản lý theo quyền; không áp dụng sớm |
| UC-03 Hợp đồng | Xử lý hợp đồng giao nhau còn mơ hồ | Chưa duyệt ngoại lệ thì chặn 409; không ghi đè bản ký; tách duyệt/ký/hiệu lực |
| UC-04 Nghỉ phép | Thiếu giữ người duyệt gốc, reassign, mô tả hủy chưa đủ | Giữ `approver_id` gốc khi còn active/cùng công ty/còn quyền; mất quyền chờ HR đối soát và chỉ định lại; hủy qua `refund`/`retain`, hoàn phép một lần |
| UC-05 Nghỉ việc | Có thể chỉ ghi nhận đối soát thay vì chuyển trách nhiệm | Bắt buộc chuyển trách nhiệm cho người phụ trách mới; thu hồi quyền đúng mốc dù còn nợ tài sản; giữ lịch sử |
| UC-06 Kỹ năng AI | Thiếu điểm kiểm tra lại quyền/consent/phiên bản trước khi hiển thị/áp dụng | Đã chèn kiểm tra lại trước hiển thị và trước lưu; phân biệt `unknown`, `abstained`, `failed`; chỉ lưu kỹ năng được xác nhận |
| UC-07 Gợi ý đào tạo | Xếp hạng trước khi lọc có thể làm rỗng Top-5; thiếu điều kiện batch/ủy quyền | Lọc khóa đóng/không đủ prerequisite trước khi xếp hạng; yêu cầu tại HR-MF-02, batch theo lịch/phạm vi duyệt; phản hồi dùng ở phiên bản dữ liệu sau |
| SYS-01…10 | Thiếu phân loại PT và thiếu check `access Employees` | Ghi PT cho toàn nhóm; bổ sung quyền `access Employees` tại SYS-07 |
| UI-01…11 | Thiếu phân loại PT/ĐX/B; thiếu điều kiện nhập một phần; thiếu thứ tự ổn định | Phân loại đầy đủ; UI-08 yêu cầu duyệt quy tắc nhập một phần; UI-03 giữ thứ tự ổn định khi phân trang |
| EXT-01…08 | EXT-04 kiểm tra theo loại quyết định thay vì trước mỗi quyết định; EXT-08 thiếu replay | Kiểm tra phạm vi/thời hạn trước mỗi quyết định; giữ `event_id` và bộ khóa chống trùng khi phát lại |
| BR chung | Cùng key khác payload còn cho đối soát; thiếu BR giao dịch nguyên tử | Bắt buộc 409 khi cùng key khác payload; bổ sung BR-11 khóa/phiên bản, rollback và chỉ phát tác động ngoài sau commit |

## 3. Sơ đồ đã hoàn thiện

- Giữ nguyên AD-01 đã được Sadowiz duyệt (Swimlane, actor hình que, mũi tên, nhánh điều kiện).
- Vẽ lại AD-02 đến AD-07 theo cùng cấu trúc Swimlane đã duyệt:
  - AD-02 — Điều chuyển nhân sự.
  - AD-03 — Hợp đồng lao động.
  - AD-04 — Xin và duyệt nghỉ phép.
  - AD-05 — Nghỉ việc và bàn giao.
  - AD-06 — Trích và chuẩn hóa kỹ năng.
  - AD-07 — Gợi ý đào tạo.
- Cập nhật `Employees.drawio` (15 trang ở lần xuất trước), xuất `AD-01.png` đến `AD-07.png`, đồng bộ liên kết trong `use_case.md`.
- Kiểm tra XML: đủ 15 trang ở lần xuất trước, không trùng ID, mọi edge có source/target hợp lệ; kiểm tra ảnh PNG đúng kích thước, không bị cắt ở 2000 px.
- Các ảnh PNG Use Case cũ (`image.png`, `image-1.png`…`image-7.png`) đang bị xóa trong working tree (thay đổi có sẵn, không tự khôi phục); các trang UCD vẫn còn trong `Employees.drawio`.

- Lượt reviewer bổ sung đã phát hiện UC-01 trùng số bước 8/thiếu bước 7 và chuẩn hóa thuộc tính tác nhân UC-06/07; đã sửa trong `Specification_Update.md`.

- Đã rà soát trực quan lại PNG AD-02…AD-07: phát hiện và sửa các nút kết thúc bị che cùng hàng, nhãn nhánh đè lên hình, nhãn dài tràn khung và đường nối chéo. Đã tách nhánh thay thế và nút kết thúc sang làn/hàng trống (không nằm trên trục chính), tăng bề rộng làn/shape, chuyển định tuyến orthogonal và xuất lại ảnh. Các ảnh đã được kiểm tra lại bằng XML/PNG; còn các điểm cần chủ nghiệp vụ xác nhận về quy tắc nghiệp vụ.
- Kiểm tra trực quan cuối trên PNG AD-01…AD-07 sau lần xuất cuối: các nút kết thúc nằm tách khỏi trục chính, nhánh thay thế nằm làn trống, vòng quay lại dùng hành lang bên cạnh; nhãn điều kiện đặt lệch khỏi thân mũi tên; không thấy đường xuyên qua hình thoi/hộp trên AD-02…AD-07.

## 4. Điểm còn mở / giới hạn

- Chưa chạy được PHPUnit/Laravel runtime: môi trường không có PHP CLI/vendor; chưa xác nhận test thực tế.
- Lượt subagent reviewer cuối gặp lỗi 503; các kết luận trong báo cáo dựa trên kết quả rà soát trước và kiểm tra tĩnh trực tiếp.
- Một số quy tắc cần chủ nghiệp vụ xác nhận trước triển khai: mốc kích hoạt/duyệt sớm, chính sách hợp đồng giao nhau, công thức số dư nghỉ, điều kiện đóng hồ sơ nghỉ việc, mức G0–G4 và phạm vi EXT.
- Chưa commit/push; trạng thái working tree còn các thay đổi/xóa ảnh có sẵn từ trước.


## 5. Rà soát bổ sung — UC, SYS và UI

Ba reviewer độc lập lập bản đồ tác nhân, quan hệ và điều kiện theo [đặc tả](Specification_Update.md) §2–4. Lượt này chạy thành công (workflow `f3d8af85`), khác các lần bị gián đoạn ở trên. Bản vẽ do agent chính tổng hợp; không dùng kết quả vẽ để kết luận chức năng đã chạy.

| Nhóm | Kết quả | Nội dung đối chiếu |
|---|---|---|
| UC | 7/7 + tổng quan | Tách Planning khỏi Timesheets/Project; thêm nhân viên nghỉ việc, người nhận, thu hồi truy cập; phân biệt ủy quyền AI với quyền xác nhận. |
| SYS | 10/10 PT | Phiên, mật khẩu, tài khoản, phân quyền, kiểm soát truy cập, CSRF và kiểm toán. Không yêu cầu đăng nhập trước khi khôi phục mật khẩu. |
| UI | 11/11 | B: 04/06/09/10; PT: 01/03/07; ĐX: 02/05/08/11. Chỉ thử lại khi lỗi tạm thời và đủ quyền. |
| EXT | 0/8 | Đề xuất chờ duyệt, chưa vẽ. |

[Danh mục ảnh](use_case.md) trỏ tới `image/UC/`, `image/SYS/`, `image/UI/`. [Nguồn Draw.io](image/Employees.drawio): 29 trang Use Case và 7 trang Activity giữ nguyên. Kiểm tra 36 PNG theo kích thước trang, ID và đầu nối XML. Không có quyết định nghiệm thu mới.
