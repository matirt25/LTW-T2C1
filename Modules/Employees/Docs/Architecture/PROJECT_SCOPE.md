# PROJECT_SCOPE — Phạm vi module Employees

**Nguồn nghiệp vụ:** [REQUIREMENTS.md](../../REQUIREMENTS.md), [SPECIFICATION.md](SPECIFICATION.md); sơ đồ Use Case sẽ bổ sung sau.  
**Trạng thái:** Đặc tả phạm vi đã được duyệt theo kế hoạch; source FR01–FR04 đã được cập nhật theo contract 2.0.0 trong worktree, chưa kiểm chứng runtime.

## 1. Mục tiêu

Quản lý hồ sơ nhân viên, cơ cấu tổ chức, hợp đồng và vòng đời làm việc; cung cấp thông tin nguồn lực có kiểm soát cho các phân hệ khác trong ERP.Core; triển khai 2 chức năng AI tự huấn luyện theo tiêu chuẩn của dự án.

## 2. Tác nhân

| Tác nhân | Quyền và giới hạn chính |
|---|---|
| Nhân viên | Xem hồ sơ cá nhân theo quyền, gửi yêu cầu nghỉ, xác nhận/từ chối đề xuất AI của mình. |
| Chuyên viên nhân sự | Quản lý hồ sơ, tiếp nhận, điều chuyển, hợp đồng, nghỉ phép, nghỉ việc trong đơn vị được giao. |
| Quản lý/Người duyệt | Duyệt thay đổi, nghỉ phép, hợp đồng, tiếp nhận bàn giao theo thẩm quyền; không mặc nhiên xem dữ liệu nhạy cảm. |
| Chuyên viên nhân sự/đào tạo được ủy quyền | Thực hiện tác vụ AI trong phạm vi consent và đúng mục đích; không tự áp dụng dự đoán vào hồ sơ chính thức. |

## 3. Trong phạm vi

1. **HR-MF-01 / UC-01 — Tiếp nhận nhân viên:** hồ sơ, mã nhân viên, thông tin liên hệ, đơn vị, chức danh, ngày bắt đầu, checklist giấy tờ, xác nhận và kích hoạt.
2. **HR-MF-02 / UC-02 — Điều chuyển:** thay đổi đơn vị/chức danh/quản lý có ngày hiệu lực, lý do, phê duyệt và lịch sử; báo cáo tại ngày quá khứ.
3. **HR-MF-03 / UC-03 — Hợp đồng:** ký mới, gia hạn, phiên bản tài liệu, trạng thái ký/hiệu lực, nhắc hạn, không ghi đè bản đã ký.
4. **HR-MF-04 / UC-04 — Nghỉ phép:** yêu cầu nghỉ, số dư, duyệt/từ chối, cảnh báo trùng lịch, cập nhật khả dụng cho Planning.
5. **HR-MF-05 / UC-05 — Nghỉ việc:** ngày kết thúc, danh sách bàn giao tài sản/công việc, thu hồi quyền đúng mốc, lưu lịch sử.
6. **HR-MF-06 / UC-06 — HR-AI-01:** trích đoạn kỹ năng từ CV/chứng chỉ/đào tạo có consent, liên kết taxonomy, trả bằng chứng và chờ xác nhận người dùng.
7. **HR-MF-07 / UC-07 — HR-AI-02:** gợi ý tối đa 5 khóa học theo kỹ năng đã xác nhận, mục tiêu, điều kiện tiên quyết và lịch sử được phép sử dụng.
8. Tích hợp qua contract/sự kiện với Planning, Timesheets/Project, Documents/Sign theo quyền và chống xử lý trùng.

Ma trận truy vết chi tiết: xem `Docs/Architecture/SPECIFICATION.md` mục 2.

## 4. Ngoài phạm vi mặc định

- Tính lương, bảo hiểm xã hội, thuế và quyết toán chuyên ngành.
- Xây dựng lại các module ERP.Core khác hoặc sửa ERP.Core nếu chưa được phép.
- API AI bên thứ ba thay thế model nhóm tự huấn luyện.
- Chấm điểm tuyển dụng, đánh giá hiệu suất hoặc sa thải tự động bằng AI.
- Xử lý CV thật, dữ liệu cá nhân thật khi chưa có consent và chưa có kiểm soát quyền.
- `.pi/agents`, CI/CD, CODEOWNERS, Branch Protection chỉ thực hiện khi có phê duyệt riêng về cấu hình repo.

## 5. Ràng buộc và giả định

- Mọi thao tác kiểm tra quyền ở server, kể cả URL trực tiếp, tải file, xuất báo cáo và job nền.
- Lịch sử hiệu lực không bị ghi đè; gửi lại cùng mã yêu cầu không tạo hiệu ứng thứ hai.
- Dữ liệu nhân sự/consent chỉ dùng đúng mục đích; AI phải có model nội bộ, phiên bản, audit và khả năng từ chối khi thiếu căn cứ.
- Chưa chốt/sẽ do chủ nghiệp vụ duyệt: danh mục giấy tờ, chính sách nghỉ, thời hạn lưu, cấp phê duyệt, tiêu chí đóng bàn giao, chính sách hợp đồng giao nhau, mục đích và nguồn dữ liệu AI.

## 6. Tiêu chí thành công

- Đáp ứng đầy đủ `HR-AC-01`…`HR-AC-07` và các cổng AI G0–G4.
- Có test cho quyền, gửi trùng, xung đột phiên bản, lỗi phụ thuộc và dữ liệu nhạy cảm.
- Tài liệu, code, migration và roadmap cập nhật đồng bộ theo Source of Truth.
