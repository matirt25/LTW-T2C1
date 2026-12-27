# GLOSSARY — Thuật ngữ module Employees

**Nguồn đối chiếu:** [Đặc tả yêu cầu phần mềm Employees](Docs/Architecture/SPECIFICATION.md).

Thuật ngữ dùng thống nhất trong tài liệu, trao đổi và code review. Nếu thuật ngữ nghiệp vụ chưa được chủ nghiệp vụ chốt, ghi rõ là đề xuất.

| Thuật ngữ | Giải thích |
|---|---|
| Employees | Dự án quản lý hồ sơ nhân viên, cơ cấu tổ chức, hợp đồng và vòng đời làm việc; chia sẻ thông tin nguồn lực có kiểm soát. |
| ERP.Core | Nền tảng Laravel dùng chung. Employees là phân hệ chạy trên nền tảng này, không phải ứng dụng độc lập. |
| Nhân viên (Employee) | Chủ thể hồ sơ nhân sự; khác tài khoản đăng nhập người dùng. |
| Đơn vị / phòng ban | Cơ cấu tổ chức nơi nhân viên được phân công; có lịch sử theo thời gian hiệu lực. |
| Chức danh | Vị trí công việc của nhân viên trong đơn vị. |
| Quản lý / Người duyệt | Người phê duyệt theo thẩm quyền; không mặc nhiên xem toàn bộ dữ liệu nhạy cảm. |
| Onboarding (Tiếp nhận) | Quy trình tạo hồ sơ, kiểm tra hồ sơ, xác nhận và kích hoạt nhân viên mới. |
| Transfer (Điều chuyển) | Thay đổi đơn vị/chức danh/quản lý có ngày hiệu lực và lịch sử. |
| Contract (Hợp đồng lao động) | Hợp đồng, phụ lục/gia hạn, tệp đã ký và lịch hiệu lực; không ghi đè tệp đã ký. |
| Leave (Nghỉ phép) | Yêu cầu nghỉ, duyệt/từ chối, số dư phép, lịch khả dụng nguồn lực. |
| Offboarding (Nghỉ việc) | Quy trình nghỉ việc, bàn giao, thu hồi quyền và lưu lịch sử. |
| Hiệu lực (effective date) | Mốc thời gian thay đổi bắt đầu có giá trị; phải tra cứu được cơ cấu tại ngày quá khứ. |
| Consent (Sự đồng ý) | Sự đồng ý hợp lệ của chủ hồ sơ cho xử lý dữ liệu AI; có thể rút và phải kiểm tra lại trước khi công bố. |
| Dữ liệu nhạy cảm / PII | Thông tin định danh, liên hệ, CV, hợp đồng, giấy tờ cần quyền riêng và bảo vệ khi log/hiển thị/xuất báo cáo. |
| SRS | Đặc tả yêu cầu phần mềm, gồm yêu cầu chức năng (FR) và phi chức năng (NFR). |
| MF / RQ / AC | Luồng chính / quy tắc chi tiết / tiêu chí chấp nhận. Truy vết theo ma trận ở mục 2 của SRS, ví dụ: `UC-01 → HR-FR-01 → HR-MF-01 → HR-RQ-CORE-01 → HR-AC-01`. |
| SYS / UI / EXT | Mã cục bộ trong SRS: chức năng hệ thống dùng chung / giao diện người dùng / ca sử dụng bổ sung được đề xuất. |
| B / PT / ĐX | Bắt buộc theo nguồn / phụ thuộc hoặc hành vi tích hợp cần xác minh / đề xuất chờ duyệt. |
| SLA / RPO / RTO | Thỏa thuận mức dịch vụ / mức mất dữ liệu tối đa tính theo thời gian / thời gian khôi phục tối đa. SLA về độ sẵn sàng và các ngưỡng RPO, RTO chưa chốt. |
| UC-01…UC-07 | Bảy ca sử dụng: 5 nghiệp vụ nền và 2 chức năng AI theo `Docs/Architecture/SPECIFICATION.md`. |
| HR-AI-01 | Trích và chuẩn hóa kỹ năng từ hồ sơ có consent bằng model nhóm tự huấn luyện. |
| HR-AI-02 | Gợi ý đào tạo theo kỹ năng còn thiếu bằng model xếp hạng nội bộ. |
| Skill Extraction | Bài toán nhận diện đoạn kỹ năng và liên kết mã kỹ năng chuẩn; chỉ đề xuất, chờ người xác nhận. |
| Course Recommendation | Bài toán xếp hạng khóa học phù hợp với kỹ năng/mục tiêu; không tự ghi danh. |
| Taxonomy kỹ năng | Danh mục kỹ năng chuẩn có phiên bản, tên gọi và alias. |
| P0–P6 / G0–G4 | P0–P6 là các giai đoạn trong lộ trình dự án; G0–G4 là các cổng kiểm soát AI. |
| Baseline / Ablation | Đối chứng công bằng và thí nghiệm loại bỏ thành phần để chứng minh đóng góp của model. |
| Contract | Giao ước input/output, lỗi, timeout/retry, versioning giữa các thành phần (xem `Docs/Architecture/CONTRACT.md`). |
| ADR | Architecture Decision Record — hồ sơ quyết định kiến trúc và lý do. |
| DoD | Definition of Done — 11 điều kiện hoàn thành task (xem mục Definition of Done trong `DEVELOPMENT_STANDARDS.md`). |
| Idempotency | Cùng mã yêu cầu/sự kiện gửi lại không tạo hiệu ứng nghiệp vụ lần hai. |
| SoT (Source of Truth) | Tài liệu duy nhất có thẩm quyền cho một loại thông tin; tài liệu khác chỉ tham chiếu. |
| Agent / Sub-Agent | AI thực hiện nhiệm vụ theo quyền hạn; sub-agent nhận phạm vi nhỏ hơn và bàn giao lại qua context/handoff. |
| Người phụ trách | Người thực hiện và bàn giao từng nhiệm vụ (task). Hiện chưa phân công. |
| Người rà soát độc lập (reviewer) | Người khác với người thực hiện, kiểm tra kết quả theo tiêu chí chấp nhận của từng nhiệm vụ. Hiện chưa phân công. |
