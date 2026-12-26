# Employees — Yêu cầu chức năng quản trị nhân sự

**Trạng thái:** Bản đặc tả đề xuất để duyệt và thiết kế kiểm thử, không phải báo cáo tính năng đã triển khai. Căn cứ: [yêu cầu Employees](../REQUIREMENTS.md) mục 3–9, 12–13, [chuẩn AI](../../../AI_REQUIREMENTS_STANDARD.md) và [hướng dẫn mở rộng](../../../CUSTOMIZATION_GUIDE.md). Khi có khác biệt, đối chiếu yêu cầu nguồn trước khi triển khai.

## 1. Phạm vi và tác nhân

Employees quản lý hồ sơ, cơ cấu công việc, hợp đồng, lịch nghỉ, bàn giao và đề xuất phát triển kỹ năng. Tính lương, bảo hiểm và quyết toán chuyên ngành nằm ngoài phạm vi mặc định. Mẫu [checklist](../Examples/README.md) không thay thế quyết định duyệt nghiệp vụ.

![Sơ đồ ca sử dụng Employees](UseCase.svg)

| Tác nhân | Trách nhiệm và giới hạn |
|---|---|
| Nhân viên | Xem phần hồ sơ của mình được phép xem, gửi đơn nghỉ, lựa chọn mục tiêu và xác nhận hoặc từ chối đề xuất AI. |
| Chuyên viên nhân sự | Quản lý hồ sơ, thay đổi, hợp đồng và bàn giao trong đơn vị được giao. |
| Quản lý/người duyệt | Xác nhận tiếp nhận, duyệt quyết định, hợp đồng, nghỉ và tiếp nhận bàn giao theo thẩm quyền; không mặc nhiên xem hồ sơ nhạy cảm. |
| Chuyên viên nhân sự/đào tạo được ủy quyền | Chỉ xử lý tác vụ AI đúng mục đích và phạm vi chủ hồ sơ đã đồng ý. Đây là vai trò theo thao tác, không cấp quyền hàng loạt cho HR. |

## 2. Ma trận truy vết

| Ca sử dụng | Chức năng | Luồng | Quy tắc nguồn | Nghiệm thu |
|---|---|---|---|---|
| UC-01 | HR-FR-01 | HR-MF-01 | HR-RQ-CORE-01 | HR-AC-01 |
| UC-02 | HR-FR-02 | HR-MF-02 | HR-RQ-CORE-02 | HR-AC-02 |
| UC-03 | HR-FR-03 | HR-MF-03 | HR-RQ-CORE-03 | HR-AC-03 |
| UC-04 | HR-FR-04 | HR-MF-04 | HR-RQ-CORE-04 | HR-AC-04 |
| UC-05 | HR-FR-05 | HR-MF-05 | HR-RQ-CORE-05 | HR-AC-05 |
| UC-06 | HR-FR-06 | HR-MF-06 | HR-AI-01-RQ-01…10 | HR-AC-06 |
| UC-07 | HR-FR-07 | HR-MF-07 | HR-AI-02-RQ-01…10 | HR-AC-07 |

## 3. Đặc tả ca sử dụng

### UC-01 — Tiếp nhận nhân viên mới

**Khởi tạo:** HR bắt đầu tiếp nhận; đơn vị và vị trí đã được duyệt. Quản lý xác nhận theo thẩm quyền.

1. HR nhập định danh, liên hệ, công ty, phòng ban, chức danh, quản lý và ngày bắt đầu. Máy chủ kiểm tra trùng định danh.
2. Đối chiếu giấy tờ theo danh mục được duyệt. Chỉ trình xác nhận khi đủ hồ sơ.
3. Ghi nhận quyết định, kích hoạt đúng mốc và chuyển yêu cầu cấp quyền tới quy trình phụ trách. Không tự cấp tài khoản từ checklist.

**Ngoại lệ:** Thiếu giấy tờ thì giữ chờ tiếp nhận; trùng định danh thì yêu cầu đối chiếu. Không chuyển CV sang AI khi chưa có sự đồng ý.

**HR-AC-01:** Gửi lại cùng yêu cầu chỉ có một hồ sơ nhân viên. Nhân viên chỉ tự xem các trường được phép, kể cả qua URL trực tiếp.

### UC-02 — Điều chuyển hoặc thay đổi công việc

**Khởi tạo:** HR nhận quyết định thay đổi cho nhân viên có hồ sơ hiệu lực; quản lý là người duyệt.

1. Tra cứu phân công hiện hành. Chọn loại thay đổi, đơn vị, chức danh, quản lý mới, ngày hiệu lực và lý do.
2. Kiểm tra khoảng hiệu lực và quan hệ quản lý. Trình bản so sánh trước/sau kèm căn cứ.
3. Khi được duyệt, lưu lịch sử theo thời gian. Chỉ chuyển phạm vi quản lý và thông báo Planning tại mốc áp dụng.

**Ngoại lệ:** Chặn quyết định chồng lấn; thay đổi hồi tố phải được duyệt và đối soát. Từ chối phải giữ lý do, không thay phân công đang có.

**HR-AC-02:** Nếu điều chuyển có hiệu lực 01/10, báo cáo 30/09 vẫn trả cơ cấu cũ; từ 01/10 trả cơ cấu mới. Không cấp quyền cho quản lý mới sớm.

### UC-03 — Lập và gia hạn hợp đồng

**Khởi tạo:** HR chọn nhân viên và loại hợp đồng đã cấu hình; người duyệt có thẩm quyền xét hồ sơ.

1. Chọn ký mới hoặc gia hạn từ bản gốc, nhập thời hạn và điều khoản theo mẫu được phép.
2. Kiểm tra mốc ngày, phát hiện giao nhau theo chính sách. Trình duyệt rồi chuyển ký.
3. Lưu phiên bản, tham chiếu tài liệu, kết quả ký và lịch hiệu lực; nhắc thời hạn theo cấu hình.

**Ngoại lệ:** Mốc sai phải sửa. Thiếu chữ ký hoặc chưa nhận phản hồi thì không báo đã ký; lưu trạng thái chờ đối soát. Không tự kết luận giá trị pháp lý.

**HR-AC-03:** Sau gia hạn vẫn truy xuất được bản gốc và bản mới đúng quyền; nội dung tệp gốc đã ký không thay đổi.

### UC-04 — Xin nghỉ, duyệt nghỉ và cập nhật khả dụng

**Khởi tạo:** Nhân viên có lịch làm việc và chính sách nghỉ đã duyệt gửi yêu cầu cho quản lý.

1. Chọn loại nghỉ, khoảng thời gian và múi giờ. Máy chủ kiểm tra điều kiện, số dư và trùng lịch.
2. Chuyển đúng người duyệt. Ghi nhận quyết định và lý do; kiểm tra lại số dư và phiên bản trước khi ghi nhận.
3. Nếu duyệt, cập nhật số dư theo chính sách và lịch khả dụng; thông báo Planning và người liên quan.

**Ngoại lệ:** Không đủ điều kiện thì trả lý do. Nếu giao ca đã công bố, tạo cảnh báo và sự kiện đối soát, không xóa ca. Hủy đơn đã duyệt phải đối soát lịch và số dư trước khi thay đổi.

**HR-AC-04:** Trong khoảng nghỉ đã duyệt, nhân viên không còn được xem là hoàn toàn khả dụng. Gửi lại quyết định không trừ phép lần hai.

### UC-05 — Nghỉ việc và bàn giao

**Khởi tạo:** HR có quyết định và ngày kết thúc; quản lý tiếp nhận trách nhiệm bàn giao.

1. Xác minh người nghỉ, ngày hiệu lực, công việc, tài sản và quyền cần thu hồi.
2. Giao người nhận từng mục, ghi nhận xác nhận và chuyển trách nhiệm hợp đồng/nhiệm vụ còn mở.
3. Tới mốc đã duyệt, yêu cầu thu hồi quyền và kiểm tra kết quả. Chỉ đóng hồ sơ khi các điều kiện đóng được đáp ứng; lưu lịch sử theo chính sách.

**Ngoại lệ:** Liệt kê mục tồn hoặc lần thu hồi thất bại để xử lý lại. Không trì hoãn mốc thu hồi chỉ vì còn tài sản chưa trả; không báo hoàn tất giả.

**HR-AC-05:** Tài khoản đã thu hồi không đọc được dữ liệu bảo vệ. Thử lại không ghi nhận trả tài sản hoặc thu hồi hai lần; lịch sử vẫn tra cứu được đúng quyền.

### UC-06 — Trích và chuẩn hóa kỹ năng (HR-AI-01)

**Khởi tạo:** Chủ hồ sơ hoặc chuyên viên được phép yêu cầu tại UC-01/02. Cần đồng ý hợp lệ, nguồn được phép, danh mục kỹ năng có phiên bản và model nội bộ qua G2.

1. Chốt bản dữ liệu đầu vào từ CV, chứng chỉ, đào tạo; loại trường nhạy cảm không cần thiết.
2. Model nhận diện đoạn kỹ năng và liên kết với mã chuẩn. Trả tên, mã hoặc `unknown`, trang/đoạn chứng minh, độ tin cậy và cờ chờ xác nhận.
3. Kiểm tra lại quyền và phiên bản. Người có quyền xem nguồn, sửa, chấp nhận hoặc từ chối. Chỉ ghi kỹ năng được xác nhận; giữ đề xuất gốc riêng.

**Ngoại lệ:** Chưa học, phủ định, từ viết tắt mơ hồ, CV song ngữ hay danh mục mới phải được đánh giá theo ngữ cảnh. Không suy ra kỹ năng từ sở thích. Không dùng kết quả để chấm tuyển dụng, hiệu suất hoặc sa thải.

**HR-AC-06:** Đạt đủ 10 RQ của HR-AI-01 và mục 5 bên dưới. Ví dụ: “chưa học Docker” không được tự ghi thành kỹ năng Docker. Rút đồng ý trước khi job kết thúc phải chặn công bố.

### UC-07 — Gợi ý đào tạo theo kỹ năng còn thiếu (HR-AI-02)

**Khởi tạo:** Chủ hồ sơ hoặc chuyên viên được phép yêu cầu tại UC-02. Dùng kỹ năng đã xác nhận, mục tiêu tự chọn, danh mục khóa học, điều kiện học và tương tác được phép trước mốc dữ liệu. Không bắt buộc chạy UC-06 trước.

1. Xác định kỹ năng còn thiếu; lọc khóa ngừng mở hoặc không đáp ứng điều kiện.
2. Model xếp hạng kết hợp nội dung và lịch sử; trả tối đa 5 khóa phù hợp, kỹ năng mục tiêu, điều kiện tiên quyết và lý do.
3. Người dùng xem, chọn hoặc từ chối và gửi phản hồi tự nguyện. Không tự ghi danh, đổi hợp đồng hay lịch làm việc.

**Ngoại lệ:** Xử lý nhân viên mới, khóa mới, không có kết quả và từ chối sử dụng dữ liệu. Không suy diễn thiếu tương tác là thiếu năng lực. Thiếu căn cứ thì không ép đủ 5 kết quả.

**HR-AC-07:** Đạt đủ 10 RQ của HR-AI-02 và mục 5. Kiểm thử nhân viên mới gặp khóa đã đóng hoặc thiếu điều kiện; không đề xuất khóa không hợp lệ.

## 4. Quy tắc dùng chung và tích hợp

- **Quyền:** Máy chủ kiểm tra trạng thái module, quyền thao tác, đơn vị, hồ sơ và trường nhạy cảm trên màn hình, URL, tải file, xuất báo cáo và job. Tắt module phải chặn truy cập mới; job đang chạy vẫn phải truy vết được.
- **Trạng thái:** Nhân viên: chờ tiếp nhận → đang làm → tạm ngưng/đã nghỉ. Hợp đồng: nháp → chờ duyệt → hiệu lực → hết hạn/chấm dứt; theo dõi ký riêng. Biến động: đề nghị → duyệt/từ chối; chỉ bản đã duyệt mới được áp dụng.
- **Toàn vẹn:** Cùng mã yêu cầu và nội dung không tạo hiệu ứng lần hai; cùng mã khác nội dung phải bị từ chối. Kiểm tra phiên bản khi duyệt, không ghi đè khi hai người thao tác. Lưu người thực hiện, thời điểm, lý do, bản trước/sau và liên kết bản gốc khi hủy hoặc điều chỉnh.
- **Trao đổi:** Planning chỉ nhận ngày hiệu lực và khả dụng; Timesheets/Project nhận mã nhân viên, đơn vị, quan hệ quản lý; Documents/Sign giữ tài liệu và tham chiếu ký theo quyền. Mỗi sự kiện có mã nguồn, mã yêu cầu và phiên bản. Bên nhận chống trùng. Phụ thuộc bị tắt hoặc mất kết nối phải hiển thị lý do và trạng thái cần đối soát, không giả lập thành công.
- **Tác vụ nền:** Hiển thị mã tác vụ, chờ, đang chạy, hoàn tất, thất bại hoặc hết hiệu lực. Kiểm tra quyền và nguồn trước khi chạy và trước khi công bố. Ghi nhận timeout, thử lại an toàn; khi model ngừng hoạt động vẫn giữ hồ sơ gốc.

## 5. Điều kiện nghiệm thu AI

Áp dụng đầy đủ [mục 13 của yêu cầu nguồn](../REQUIREMENTS.md) và [chuẩn AI](../../../AI_REQUIREMENTS_STANDARD.md). Các số dưới đây là ngưỡng yêu cầu, không phải kết quả đo.

| Nội dung | UC-06 | UC-07 |
|---|---|---|
| Mô hình tự huấn luyện | Nhận diện đoạn kỹ năng và liên kết thực thể có học | Xếp hạng kết hợp khoảng thiếu kỹ năng, nội dung và tương tác |
| Dữ liệu tối thiểu | 500 hồ sơ, 20 biến thể; 100 đối tượng test có 5 biến thể chưa thấy | 500 ngữ cảnh, 2.000 ứng viên, 5.000 cặp gán nhãn, 100 ngữ cảnh test, ≥30% mẫu âm khó |
| Chống rò rỉ | Nhóm theo hồ sơ gốc trước khi tạo biến thể | Chia theo thực thể và thời gian; giữ riêng tương tác tương lai |
| Đối chứng | Từ điển/so khớp gần đúng và NER đóng băng | Độ trùng kỹ năng và độ phổ biến theo nhóm |
| Chất lượng | Macro field/span F1 ≥ 0,85 | NDCG@5 ≥ 0,65 và Recall@5 ≥ 0,80 |

Mỗi tác vụ cần ít nhất hai thí nghiệm loại bỏ thành phần, 30 ca tích hợp và phân tích ít nhất 20 lỗi model. Báo cáo theo nhóm khó, khoảng tin cậy và mức cải thiện mặc định ≥5 điểm phần trăm trên metric chính so với đối chứng mạnh nhất, trừ tiêu chí thay thế duyệt trước ở G0. Lưu phiên bản đầu vào, mốc dữ liệu, model, mã kiểm tra checkpoint và bằng chứng tái lập. Không dùng API ngoài thay phần học. Không đủ dữ liệu thì dừng tại G0 của tác vụ đó. Phải qua G0–G4 và demo chấp nhận, từ chối, mất quyền, nguồn thay đổi, model ngừng hoạt động.

## 6. Quyết định còn mở trước khi triển khai

Chủ nghiệp vụ cần duyệt danh mục giấy tờ, cấp phê duyệt, trường nhạy cảm và thời hạn lưu; chính sách hợp đồng giao nhau, tính phép, hủy nghỉ và điều kiện đóng bàn giao. Chủ dữ liệu cần duyệt mục đích xử lý AI, nguồn, nhãn và điều kiện rút đồng ý. Chưa coi các quyết định này là chính sách mặc định.
