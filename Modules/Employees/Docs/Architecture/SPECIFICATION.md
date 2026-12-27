# Employees — SPECIFICATION (Đặc tả phần mềm)

**Trạng thái:** Bản đặc tả tổng hợp đề xuất để duyệt và thiết kế kiểm thử; source FR01–FR04 đã cập nhật contract 2.0.0 trong worktree nhưng chưa kiểm chứng runtime.  
**Phạm vi:** `Modules/Employees` — đặc tả yêu cầu chức năng và yêu cầu phi chức năng.  
**Phiên bản:** 0.3 (hợp nhất SRS và NFR; bổ sung quyết định contract 2.0.0 và quy tắc HR-FR-01/02/04).  
**Ngày lập:** 2026-12-26.  
**Nguồn hợp nhất:** hai tài liệu yêu cầu chức năng và yêu cầu phi chức năng trước đây của module (đã gộp vào tài liệu này).  
**Tài liệu nghiệp vụ tham chiếu:** `Docs/Business process/mtg_adhoc_wg_ar3-06.pdf` — xem mục 12.  
**Quy ước:** Tài liệu này tạm thời **không map liên kết tới file ảnh Use Case**; sơ đồ Use Case sẽ được bổ sung sau.

## 0. Kiểm soát tài liệu

| Phiên bản | Người lập | Người duyệt | Lịch sử thay đổi |
|---|---|---|---|
| 0.1 (dự thảo) | Trợ lý AI biên soạn; người phụ trách chưa xác nhận | Chờ chủ nghiệp vụ và phụ trách kỹ thuật | Kế thừa bảy UC và ma trận; bổ sung ranh giới Core, giao diện, dữ liệu, nghiệm thu và đề xuất mở rộng. |
| 0.2 (tổng hợp) | Trợ lý AI biên soạn; người phụ trách chưa xác nhận | Chờ chủ nghiệp vụ và phụ trách kỹ thuật | Hợp nhất SRS và yêu cầu phi chức năng vào một tài liệu duy nhất; bổ sung tham chiếu quy trình doanh nghiệp; bỏ liên kết ảnh Use Case tạm thời. |
| 0.3 (quyết định thiết kế) | Trợ lý AI biên soạn; người phụ trách chưa xác nhận | Chờ chủ nghiệp vụ và phụ trách kỹ thuật | Chốt `contract_version` 2.0.0 cho HR-FR-01…HR-FR-04 (envelope chung, idempotency theo nguồn–version–đích–loại, ngày `YYYY-MM-DD`/thời điểm ISO UTC, lệnh dry-run chuyển đổi handoff cũ); HR-FR-01 duyệt sớm giữ `pending_onboarding` + giai đoạn `approved` và kích hoạt đúng `start_date`; HR-FR-02 không áp dụng sớm; HR-FR-04 giữ `approver_id` gốc. Đây là chuẩn **cần triển khai**, chưa có bằng chứng triển khai. |

**Trạng thái:** Bản đặc tả đề xuất để duyệt và thiết kế kiểm thử, không phải báo cáo tính năng đã triển khai. Căn cứ: [yêu cầu Employees](../../REQUIREMENTS.md) mục 3–9, 12–13, [chuẩn AI](../../../../AI_REQUIREMENTS_STANDARD.md) và [hướng dẫn mở rộng](../../../../CUSTOMIZATION_GUIDE.md). Khi có khác biệt, đối chiếu yêu cầu nguồn trước khi triển khai.

---

## 1. Tổng quan và phạm vi

### 1.1. Mục đích, người đọc và quy ước

Chủ nghiệp vụ dùng SRS để duyệt luồng và ngoại lệ; đội phát triển, tích hợp dùng để xác định trách nhiệm; QA và vận hành dùng để lập ca kiểm thử và đối soát. [Phạm vi](PROJECT_SCOPE.md) và [lộ trình](ROADMAP.md) ghi nhận kế hoạch đã duyệt, không đồng nghĩa duyệt mọi chi tiết dưới đây hay hoàn tất phần mềm.

- HR: nhân sự; UC: ca sử dụng; FR/MF/AC: chức năng/luồng chính/tiêu chí chấp nhận; RQ: quy tắc chi tiết. Mã `HR-*` theo nguồn; `SYS`, `UI`, `EXT` chỉ là mã cục bộ.
- PII: thông tin nhận dạng cá nhân; consent: đồng ý có phạm vi và mục đích; cutoff: mốc chốt dữ liệu; abstain: không đề xuất khi thiếu căn cứ. G0–G4 là các cổng kiểm soát AI, khác giai đoạn P0–P6 của roadmap.
- **B**: bắt buộc theo nguồn; **PT**: phụ thuộc/hành vi tích hợp cần xác minh; **ĐX**: đề xuất chờ duyệt. Mẫu thiết kế không phải cam kết về route, tên bảng hay tính năng đã có. Nếu có chênh lệch, giữ yêu cầu nguồn, ghi điểm cần chốt và xin duyệt trước triển khai.

### 1.2. Sản phẩm, môi trường và ranh giới

Theo [kiến trúc](ARCHITECTURE.md), [cấu trúc](PROJECT_STRUCTURE.md) và [chuẩn phát triển](../../DEVELOPMENT_STANDARDS.md), Employees là module web trong ERP.Core (Laravel/PHP), không phải ứng dụng độc lập. Trình duyệt gửi yêu cầu qua lớp xác thực và phân quyền; dịch vụ Employees kiểm tra nghiệp vụ, ghi CSDL và chuyển việc dài sang hàng đợi. Dịch vụ AI Python nội bộ chỉ trả đề xuất. Môi trường cần HTTPS, kho tệp riêng, worker và cơ chế quản lý bí mật; cấu hình thực tế, phiên bản DB và trình duyệt phải chốt trước kiểm thử.

Giả định có danh mục được duyệt, liên kết tài khoản–nhân viên hợp lệ, lịch/múi giờ và đầu mối xác nhận từng tích hợp. Thiếu dữ kiện thì dừng bước phụ thuộc, không tự tạo chính sách. Quản trị viên Core phụ trách tài khoản/quyền, không mặc nhiên là HR; worker và hệ thống nhận sự kiện không thay người duyệt.

### 1.3. Phạm vi và tác nhân nghiệp vụ

Employees quản lý hồ sơ, cơ cấu công việc, hợp đồng, lịch nghỉ, bàn giao và đề xuất phát triển kỹ năng. Tính lương, bảo hiểm và quyết toán chuyên ngành nằm ngoài phạm vi mặc định. Mẫu [checklist](../../Examples/README.md) không thay thế quyết định duyệt nghiệp vụ.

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

### 2.1. Truy vết dữ liệu và giao diện tích hợp

Đọc từng dòng cùng [DATA_SCHEMA](DATA_SCHEMA.md) §2, [DATABASE](DATABASE.md) §2–3, [API](API.md) §2 và [CONTRACT](CONTRACT.md). Đây là liên kết thiết kế **đề xuất**, không phải danh sách endpoint đã đăng ký. Mọi dòng áp dụng contract 2.0.0 §1–§6; ca chưa có contract riêng phải chốt với bên nhận.

| UC | Schema / dữ liệu | Nhóm API | Contract/đích kiểm tra |
|---|---|---|---|
| 01 | §2.1–2.2 hồ sơ, phân công, checklist | Nhân viên, Tổ chức, Tiếp nhận | §2 thông tin nhân viên; cấp quyền Core cần chốt |
| 02 | §2.1, 2.3 phân công và quyết định | Điều chuyển, Tổ chức | §2 Planning, Timesheets/Project theo hiệu lực |
| 03 | §2.4 hợp đồng và phiên bản | Hợp đồng | §2 Documents/Sign, đối chiếu phiên bản ký |
| 04 | §2.5 đơn, số dư, giao dịch nghỉ | Nghỉ phép, Danh mục | §2 Planning, khả dụng sau commit |
| 05 | §2.6 hồ sơ nghỉ và bàn giao | Nghỉ việc | §2 khả dụng; xác nhận thu hồi Core/tài sản cần chốt |
| 06 | §2.7 consent, nguồn, đề xuất và kỹ năng thật | Kỹ năng/AI, Danh mục | §3 trích kỹ năng, đoạn chứng minh |
| 07 | §2.7 kỹ năng, khóa học và kết quả | Kỹ năng/AI, Danh mục | §3 xếp hạng, điều kiện và lý do |

## 3. Đặc tả ca sử dụng bắt buộc

Mỗi UC mang bộ mã FR/MF/AC tại mục 2. **Khởi tạo** nêu tác nhân, kích hoạt và tiền điều kiện; các bước đánh số là luồng chính. Tất cả yêu cầu phiên hợp lệ, module bật, quyền phù hợp, quy tắc mục 4 và kiểm soát mục 7. Trường hợp từ chối không được ghi thay đổi trái phép.

**Riêng UC-06/07:** Nhân viên sở hữu hồ sơ hoặc chuyên viên nhân sự/đào tạo được ủy quyền yêu cầu theo consent. Chỉ chạy lô đúng lịch và phạm vi được duyệt. G0/G1 đã chốt, model qua G2 có checkpoint nội bộ; kiểm tra nguồn, schema, cutoff và quyền trước khi chạy. Lưu ảnh chụp đầu vào theo quyền, phiên bản nguồn/model, độ tin cậy và bằng chứng. Kiểm tra lại consent, quyền, phiên bản và tính hợp lệ trước công bố và khi áp dụng. Thiếu căn cứ → `abstained`; model lỗi → `failed`; nguồn cũ hoặc mất quyền → chặn công bố, đánh dấu hết hiệu lực. Không sửa chứng từ gốc. Ghi riêng đề xuất `proposed` và quyết định `accepted`/`rejected` có truy vết.

Sau bước chọn dữ liệu của từng UC, máy chủ tính đặc trưng tại cutoff, tạo yêu cầu chống trùng, đưa vào hàng đợi và trả mã theo dõi. Worker kiểm tra lại nguồn và quyền, chạy checkpoint nội bộ, kiểm tra đầu ra theo ngưỡng đã khóa. Người dùng đối chiếu nguồn, sửa hoặc từ chối kèm lý do. Lưu liên kết quyết định với nguồn và artifact; đề nghị mất hiệu lực chuyển `expired`. Chỉ đưa phản hồi vào phiên bản dataset tiếp theo sau rà soát.

### UC-01 — Tiếp nhận nhân viên mới

**Khởi tạo:** HR bắt đầu tiếp nhận; đơn vị và vị trí đã được duyệt. Quản lý xác nhận theo thẩm quyền.

1. HR nhập định danh, liên hệ, công ty, phòng ban, chức danh, quản lý và ngày bắt đầu. Máy chủ kiểm tra trùng định danh.
2. Đối chiếu giấy tờ theo danh mục được duyệt. Chỉ trình xác nhận khi đủ hồ sơ.
3. Ghi nhận quyết định duyệt. Nếu chưa tới `start_date`, hồ sơ giữ `pending_onboarding` với giai đoạn tiếp nhận `approved`; chỉ tại `start_date` mới kích hoạt `active` và chuyển yêu cầu cấp quyền tới quy trình phụ trách. Không tự cấp tài khoản từ checklist.

**Ngoại lệ:** Thiếu giấy tờ thì giữ chờ tiếp nhận; trùng định danh thì yêu cầu đối chiếu. Không chuyển CV sang AI khi chưa có sự đồng ý.

**Hậu điều kiện:** Có hồ sơ hợp lệ và mốc bắt đầu làm việc; yêu cầu cấp quyền được theo dõi riêng.

**HR-AC-01:** Gửi lại cùng yêu cầu chỉ có một hồ sơ nhân viên. Nhân viên chỉ tự xem các trường được phép, kể cả qua URL trực tiếp.

**Duyệt sớm (đã triển khai trong source, chờ kiểm chứng runtime):** duyệt trước `start_date` **không** kích hoạt sớm — nhân viên ở `pending_onboarding` + giai đoạn tiếp nhận `approved`, `activated_at` còn trống; khi tới `start_date` (ngày chính thức vào làm đã đăng ký) hệ thống tự động kích hoạt `active` và chỉ lúc đó mới phát handoff cấp quyền. Không cấp tài khoản hoặc quyền trước mốc này. Source đã tách duyệt và kích hoạt theo `start_date`.

### UC-02 — Điều chuyển hoặc thay đổi công việc

**Khởi tạo:** HR nhận quyết định thay đổi cho nhân viên có hồ sơ hiệu lực; quản lý là người duyệt.

1. Tra cứu phân công hiện hành. Chọn loại thay đổi, đơn vị, chức danh, quản lý mới, ngày hiệu lực và lý do.
2. Kiểm tra khoảng hiệu lực và quan hệ quản lý. Trình bản so sánh trước/sau kèm căn cứ.
3. Khi được duyệt, lưu lịch sử theo thời gian. Chỉ chuyển phạm vi quản lý và thông báo Planning tại mốc áp dụng.

**Ngoại lệ:** Chặn quyết định chồng lấn; thay đổi hồi tố phải được duyệt và đối soát. Từ chối phải giữ lý do, không thay phân công đang có.

**Hậu điều kiện:** Tra cứu được phân công trước/sau, quyết định và thời điểm hiệu lực.

**HR-AC-02:** Nếu điều chuyển có hiệu lực 01/10, báo cáo 30/09 vẫn trả cơ cấu cũ; từ 01/10 trả cơ cấu mới. Không cấp quyền cho quản lý mới sớm.

**Không áp dụng sớm (quyết định thiết kế, cần triển khai):** quyết định đã duyệt chỉ được áp dụng tại `effective_date`; không có thao tác, cờ hay cấu hình cho phép áp dụng sớm kể cả theo yêu cầu người duyệt. Trước mốc, phân công, quyền và báo cáo giữ nguyên; sự kiện liên module chỉ phát tại mốc áp dụng. Cơ chế hiện có: `employees:apply-due-movements` (`App/Console/ApplyDueEmployeeMovementsCommand.php:13`).

### UC-03 — Lập và gia hạn hợp đồng

**Khởi tạo:** HR chọn nhân viên và loại hợp đồng đã cấu hình; người duyệt có thẩm quyền xét hồ sơ.

1. Chọn ký mới hoặc gia hạn từ bản gốc, nhập thời hạn và điều khoản theo mẫu được phép.
2. Kiểm tra mốc ngày, phát hiện giao nhau theo chính sách. Trình duyệt rồi chuyển ký.
3. Lưu phiên bản, tham chiếu tài liệu, kết quả ký và lịch hiệu lực; nhắc thời hạn theo cấu hình.

**Ngoại lệ:** Mốc sai phải sửa. Thiếu chữ ký hoặc chưa nhận phản hồi thì không báo đã ký; lưu trạng thái chờ đối soát. Không tự kết luận giá trị pháp lý.

**Hậu điều kiện:** Mỗi phiên bản có trạng thái ký và lịch hiệu lực phân biệt được.

**HR-AC-03:** Sau gia hạn vẫn truy xuất được bản gốc và bản mới đúng quyền; nội dung tệp gốc đã ký không thay đổi.

### UC-04 — Xin nghỉ, duyệt nghỉ và cập nhật khả dụng

**Khởi tạo:** Nhân viên có lịch làm việc và chính sách nghỉ đã duyệt gửi yêu cầu cho quản lý.

1. Chọn loại nghỉ, khoảng thời gian và múi giờ. Máy chủ kiểm tra điều kiện, số dư và trùng lịch.
2. Chuyển đúng người duyệt. Ghi nhận quyết định và lý do; kiểm tra lại số dư và phiên bản trước khi ghi nhận.
3. Nếu duyệt, cập nhật số dư theo chính sách và lịch khả dụng; thông báo Planning và người liên quan.

**Ngoại lệ:** Không đủ điều kiện thì trả lý do. Nếu giao ca đã công bố, tạo cảnh báo và sự kiện đối soát, không xóa ca. Hủy đơn đã duyệt phải đối soát lịch và số dư trước khi thay đổi.

**Hậu điều kiện:** Lịch nguồn lực phản ánh khoảng nghỉ được duyệt; hiển thị riêng trạng thái đồng bộ.

**HR-AC-04:** Trong khoảng nghỉ đã duyệt, nhân viên không còn được xem là hoàn toàn khả dụng. Gửi lại quyết định không trừ phép lần hai.

**Giữ người duyệt gốc (đã triển khai trong source, chờ kiểm chứng runtime):** đơn đang chờ hoặc đang hủy giữ nguyên `approver_id` ban đầu chừng nào người đó còn `active` cùng công ty và còn quyền duyệt; không tự gán lại theo quản lý hiện tại. Nếu người đó mất quyền, đơn **không** tự chọn người thay thế: chờ HR đối soát, giữ `approver_id` cũ kèm lý do cho tới khi HR chỉ định người xử lý. Source đã giữ `approver_id` gốc và có trạng thái chờ HR đối soát; HR có thể chỉ định lại người duyệt qua hành động `reassign`.

### UC-05 — Nghỉ việc và bàn giao

**Khởi tạo:** HR có quyết định và ngày kết thúc; quản lý tiếp nhận trách nhiệm bàn giao.

1. Xác minh người nghỉ, ngày hiệu lực, công việc, tài sản và quyền cần thu hồi.
2. Giao người nhận từng mục, ghi nhận xác nhận và chuyển trách nhiệm hợp đồng/nhiệm vụ còn mở.
3. Tới mốc đã duyệt, yêu cầu thu hồi quyền và kiểm tra kết quả. Chỉ đóng hồ sơ khi các điều kiện đóng được đáp ứng; lưu lịch sử theo chính sách.

**Ngoại lệ:** Liệt kê mục tồn hoặc lần thu hồi thất bại để xử lý lại. Không trì hoãn mốc thu hồi chỉ vì còn tài sản chưa trả; không báo hoàn tất giả.

**Hậu điều kiện:** Nhân viên ngừng hoạt động đúng mốc; giữ lịch sử và các việc cần đối soát.

**HR-AC-05:** Tài khoản đã thu hồi không đọc được dữ liệu bảo vệ. Thử lại không ghi nhận trả tài sản hoặc thu hồi hai lần; lịch sử vẫn tra cứu được đúng quyền.

### UC-06 — Trích và chuẩn hóa kỹ năng (HR-AI-01)

**Khởi tạo:** Chủ hồ sơ hoặc chuyên viên được phép yêu cầu tại UC-01/02. Cần đồng ý hợp lệ, nguồn được phép, danh mục kỹ năng có phiên bản và model nội bộ qua G2.

1. Chốt bản dữ liệu đầu vào từ CV, chứng chỉ, đào tạo; loại trường nhạy cảm không cần thiết.
2. Model nhận diện đoạn kỹ năng và liên kết với mã chuẩn. Trả tên, mã hoặc `unknown`, trang/đoạn chứng minh, độ tin cậy và cờ chờ xác nhận.
3. Kiểm tra lại quyền và phiên bản. Người có quyền xem nguồn, sửa, chấp nhận hoặc từ chối. Chỉ ghi kỹ năng được xác nhận; giữ đề xuất gốc riêng.

**Ngoại lệ:** Chưa học, phủ định, từ viết tắt mơ hồ, CV song ngữ hay danh mục mới phải được đánh giá theo ngữ cảnh. Không suy ra kỹ năng từ sở thích. Không dùng kết quả để chấm tuyển dụng, hiệu suất hoặc sa thải.

**Hậu điều kiện:** Đề xuất và quyết định được lưu riêng theo trạng thái chung; kỹ năng chưa xác nhận không vào hồ sơ chính thức.

**HR-AC-06:** Đạt đủ 10 RQ của HR-AI-01 và mục 5 bên dưới. Ví dụ: “chưa học Docker” không được tự ghi thành kỹ năng Docker. Rút đồng ý trước khi job kết thúc phải chặn công bố.

### UC-07 — Gợi ý đào tạo theo kỹ năng còn thiếu (HR-AI-02)

**Khởi tạo:** Chủ hồ sơ hoặc chuyên viên được phép yêu cầu tại UC-02. Dùng kỹ năng đã xác nhận, mục tiêu tự chọn, danh mục khóa học, điều kiện học và tương tác được phép trước mốc dữ liệu. Không bắt buộc chạy UC-06 trước.

1. Xác định kỹ năng còn thiếu; lọc khóa ngừng mở hoặc không đáp ứng điều kiện.
2. Model xếp hạng kết hợp nội dung và lịch sử; trả tối đa 5 khóa phù hợp, kỹ năng mục tiêu, điều kiện tiên quyết và lý do.
3. Người dùng xem, chọn hoặc từ chối và gửi phản hồi tự nguyện. Không tự ghi danh, đổi hợp đồng hay lịch làm việc.

**Ngoại lệ:** Xử lý nhân viên mới, khóa mới, không có kết quả và từ chối sử dụng dữ liệu. Không suy diễn thiếu tương tác là thiếu năng lực. Thiếu căn cứ thì không ép đủ 5 kết quả.

**Hậu điều kiện:** Có kết quả hoặc lý do không đề xuất theo trạng thái chung; chỉ khóa được chọn mới vào danh sách phát triển tự nguyện.

**HR-AC-07:** Đạt đủ 10 RQ của HR-AI-02 và mục 5. Kiểm thử nhân viên mới gặp khóa đã đóng hoặc thiếu điều kiện; không đề xuất khóa không hợp lệ.

## 4. Quy tắc dùng chung và tích hợp

- **Quyền:** Máy chủ kiểm tra trạng thái module, quyền thao tác, đơn vị, hồ sơ và trường nhạy cảm trên màn hình, URL, tải file, xuất báo cáo và job. Tắt module phải chặn truy cập mới; job đang chạy vẫn phải truy vết được.
- **Trạng thái:** Nhân viên: chờ tiếp nhận → đang làm → tạm ngưng/đã nghỉ; duyệt sớm giữ chờ tiếp nhận (giai đoạn `approved`) cho tới `start_date` mới thành đang làm. Hợp đồng: nháp → chờ duyệt → hiệu lực → hết hạn/chấm dứt; theo dõi ký riêng. Biến động: đề nghị → duyệt/từ chối; chỉ bản đã duyệt mới được áp dụng, và chỉ tại `effective_date`.
- **Toàn vẹn:** Cùng mã yêu cầu và nội dung không tạo hiệu ứng lần hai; cùng mã khác nội dung phải bị từ chối. Kiểm tra phiên bản khi duyệt, không ghi đè khi hai người thao tác. Lưu người thực hiện, thời điểm, lý do, bản trước/sau và liên kết bản gốc khi hủy hoặc điều chỉnh.
- **Trao đổi:** Planning chỉ nhận ngày hiệu lực và khả dụng; Timesheets/Project nhận mã nhân viên, đơn vị, quan hệ quản lý; Documents/Sign giữ tài liệu và tham chiếu ký theo quyền. Mỗi sự kiện theo envelope 2.0.0: `contract_version`, `event_id`, `source`, `target` (chữ thường), `event_type` giữ tên hiện tại, `occurred_at` ISO-8601 UTC, `requirement`, `source_id`, `payload.employee_id` (UUID) và `payload.source_version`; ngày hiệu lực dạng `YYYY-MM-DD`. Bên nhận chống trùng theo bộ (nguồn, `source_version`, đích, loại sự kiện). Phụ thuộc bị tắt hoặc mất kết nối phải hiển thị lý do và trạng thái cần đối soát, không giả lập thành công.
- **Tác vụ nền:** Hiển thị mã tác vụ, chờ, đang chạy, hoàn tất, thất bại hoặc hết hiệu lực. Kiểm tra quyền và nguồn trước khi chạy và trước khi công bố. Ghi nhận timeout, thử lại an toàn; khi model ngừng hoạt động vẫn giữ hồ sơ gốc.

## 5. Điều kiện nghiệm thu AI

Áp dụng đầy đủ [mục 13 của yêu cầu nguồn](../../REQUIREMENTS.md) và [chuẩn AI](../../../../AI_REQUIREMENTS_STANDARD.md). Các số dưới đây là ngưỡng yêu cầu, không phải kết quả đo.

| Nội dung | UC-06 | UC-07 |
|---|---|---|
| Mô hình tự huấn luyện | Nhận diện đoạn kỹ năng và liên kết thực thể có học | Xếp hạng kết hợp khoảng thiếu kỹ năng, nội dung và tương tác |
| Dữ liệu tối thiểu | 500 hồ sơ, 20 biến thể; 100 đối tượng test có 5 biến thể chưa thấy | 500 ngữ cảnh, 2.000 ứng viên, 5.000 cặp gán nhãn, 100 ngữ cảnh test, ≥30% số mẫu âm là mẫu âm khó |
| Chống rò rỉ | Nhóm theo hồ sơ gốc trước khi tạo biến thể | Chia theo thực thể và thời gian; giữ riêng tương tác tương lai |
| Đối chứng | Từ điển/so khớp gần đúng và NER đóng băng | Độ trùng kỹ năng và độ phổ biến theo nhóm |
| Chất lượng | Macro field/span F1 ≥ 0,85 | NDCG@5 ≥ 0,65 và Recall@5 ≥ 0,80 |

Mỗi tác vụ cần ít nhất hai thí nghiệm loại bỏ thành phần, 30 ca tích hợp và phân tích ít nhất 20 lỗi model. Báo cáo theo nhóm khó, khoảng tin cậy và mức cải thiện mặc định ≥5 điểm phần trăm trên metric chính so với đối chứng mạnh nhất, trừ tiêu chí thay thế duyệt trước ở G0. Lưu phiên bản đầu vào, mốc dữ liệu, model, mã kiểm tra checkpoint và bằng chứng tái lập. Không dùng API ngoài thay phần học. Không đủ dữ liệu thì dừng tại G0 của tác vụ đó. Phải qua G0–G4 và demo chấp nhận, từ chối, mất quyền, nguồn thay đổi, model ngừng hoạt động.

## 6. Quyết định còn mở trước khi triển khai

Chủ nghiệp vụ cần duyệt danh mục giấy tờ, cấp phê duyệt, trường nhạy cảm và thời hạn lưu; chính sách hợp đồng giao nhau, tính phép, hủy nghỉ và điều kiện đóng bàn giao. Chủ dữ liệu cần duyệt mục đích xử lý AI, nguồn, nhãn và điều kiện rút đồng ý. Chưa coi các quyết định này là chính sách mặc định.

## 7. Chức năng hệ thống dùng chung — ERP.Core

**PT — phải đối chiếu mã nguồn, cấu hình, middleware và kiểm thử của ERP.Core trước khi khẳng định đã có.** Bảng mô tả hành vi mong đợi tại ranh giới tích hợp, không yêu cầu Employees xây lại hệ thống tài khoản. Kiểm soát truy cập nghiệp vụ vẫn bắt buộc dù cơ chế Core chưa chốt.

| Mã | Tác nhân và thao tác | Kết quả cần kiểm tra |
|---|---|---|
| SYS-01 | Người dùng đăng nhập | Xác thực thành công mới tạo phiên; sai thông tin hoặc bị khóa thì từ chối an toàn, không tiết lộ tài khoản tồn tại. |
| SYS-02 | Người dùng đăng xuất; Core quản lý phiên | Vô hiệu phiên khi đăng xuất/hết hạn; yêu cầu tiếp theo phải xác thực lại. Thử mở lại URL bảo vệ và gửi biểu mẫu cũ. |
| SYS-03 | Người dùng quên/đặt lại mật khẩu | Phản hồi yêu cầu khôi phục trung tính; chỉ cho đặt lại qua kênh xác minh được duyệt. Từ chối mã hết hạn, sai hoặc dùng lại. |
| SYS-04 | Người dùng đổi mật khẩu | Xác minh danh tính và chính sách mật khẩu; thất bại giữ nguyên thông tin xác thực. Chốt cách thu hồi các phiên còn lại với Core. |
| SYS-05 | Chủ tài khoản xem/cập nhật thông tin | Chỉ sửa trường tài khoản cho phép; không tự tăng quyền hoặc thay đổi hồ sơ HR, phân công và hợp đồng. |
| SYS-06 | Quản trị viên khóa/mở tài khoản | Kiểm tra thẩm quyền, lý do, lưu vết; khóa phải chặn cả phiên đang dùng. Mở khóa không tự phục hồi quyền đã thu hồi ở UC-05. |
| SYS-07 | Quản trị viên cấp/thu hồi `access Employees` | Kiểm tra `auth`, quyền vào module, `module.active`, chính sách hành động/bản ghi/trường. Quyền vào module không thay quyền duyệt. |
| SYS-08 | Người chưa đăng nhập, sai quyền hoặc module tắt | Chặn cả liên kết trực tiếp, tệp và job; hướng dẫn đăng nhập hoặc báo không được phép, không lộ dữ liệu hay tạo hiệu ứng. |
| SYS-09 | Trình duyệt gửi thao tác ghi dùng phiên cookie | Kiểm tra CSRF (giả mạo yêu cầu liên trang); thiếu hoặc sai bằng chứng hợp lệ thì từ chối trước khi ghi. |
| SYS-10 | Người có quyền kiểm toán tra sự kiện tài khoản | Đối chiếu đăng nhập thành công/thất bại, đăng xuất, khóa/mở và đổi quyền theo thời gian, kết quả, chủ thể nếu xác định được; không lưu mật khẩu/token. |

## 8. Giao diện, tiện ích và yêu cầu dữ liệu

### 8.1. Hành vi dùng chung

Đối chiếu [DESIGN](DESIGN.md) §2–4. Các dòng ĐX chỉ áp dụng nếu được duyệt; tiện ích không được mở rộng quyền hoặc thay luồng phê duyệt.

| Mã / mức | Chức năng | Hành vi và phép kiểm tra |
|---|---|---|
| UI-01 / PT | Menu, điều hướng | Hiển thị module, tìm kiếm, thông báo, tài khoản theo quyền; khi tắt module không còn thao tác khả dụng. |
| UI-02 / ĐX | Dashboard | Tổng hợp việc chờ, hợp đồng sắp hạn; chọn số liệu mở danh sách cùng bộ lọc. Tổng số không bao gồm hồ sơ ngoài quyền. |
| UI-03 / PT | Tìm kiếm, lọc, sắp xếp, phân trang | Tìm theo mã/tên được phép; lọc đơn vị, trạng thái, ngày; chỉ sắp theo trường cho phép, thứ tự ổn định. Giữ bộ lọc khi đổi trang, giới hạn kích thước trang và tính tổng sau phân quyền. |
| UI-04 / B | Tạo, xem, sửa, hủy theo UC | Chỉ cho CRUD theo trạng thái và quyền. Hiển thị căn cứ, trước/sau, lý do; xác nhận thao tác không thể hoàn tác. Lỗi nhập giữ trường hợp lệ, xung đột yêu cầu tải lại. |
| UI-05 / ĐX | Xóa mềm, khôi phục danh mục | Chặn nếu vi phạm tham chiếu; ẩn mục lưu trữ khỏi lựa chọn mới. Khôi phục phải kiểm tra quyền và trùng mã. Không xóa lịch sử hay dùng khôi phục để đảo quyết định. |
| UI-06 / B | Thông báo, trạng thái | Phân biệt đang tải, rỗng, lỗi, chờ duyệt, thành công; thông báo đúng người, nêu bước tiếp theo. Mở thông báo phải kiểm tra lại quyền. |
| UI-07 / PT | Responsive và khả năng tiếp cận | Dùng được menu, biểu mẫu, bảng trên màn hình nhỏ và bằng bàn phím; có nhãn, tương phản, lỗi gắn trường. |
| UI-08 / ĐX | Nhập/xuất hàng loạt | Kiểm tra mẫu, dòng trùng, dữ liệu sai và quyền từng dòng; xem trước, xác nhận và trả lỗi theo dòng. Xuất theo bộ lọc, che trường, kiểm tra lại quyền khi tải. Chốt quy tắc nhập một phần trước khi cho phép. |
| UI-09 / B | Tải lên/tải xuống tài liệu | Xác minh quyền và phiên bản khi lưu/mở; kiểm tra loại và dung lượng theo cấu hình được duyệt. Không công khai đường dẫn tệp hoặc thay bản đã ký. |
| UI-10 / B | Theo dõi job | Tra mã và trạng thái theo mục 4; cho thử lại lỗi tạm thời đúng quyền, không nhân đôi hiệu ứng. |
| UI-11 / ĐX | Tra cứu audit log | Người có thẩm quyền lọc theo hồ sơ, hành động và thời gian; hiển thị thay đổi đã che dữ liệu. Đề xuất này là màn hình tra cứu, không thay nghĩa vụ lưu vết. |

### 8.2. Dữ liệu, API và tích hợp

- Mã nghiệp vụ ổn định, không tái sử dụng; ngày hiệu lực có kiểu ngày, thời điểm dùng ISO-8601 kèm múi giờ khi cần. Tách hồ sơ khỏi tài khoản, phân công khỏi lịch sử quyết định, hợp đồng khỏi phiên bản, đơn nghỉ khỏi sổ biến động, consent khỏi kết quả AI. Chỉ lưu tham chiếu, metadata và checksum tệp theo chính sách.
- Máy chủ chỉ nhận trường được phép, kiểm tra khóa nghiệp vụ, tham chiếu, phiên bản và quyền trước ghi. Ghi nhiều bước trong giao dịch; chỉ phát sự kiện có tác động ngoài sau commit. Không dùng bảng mẫu `training_*` cho nghiệp vụ.
- Theo API 2.0.0, phản hồi JSON có `data` và `meta` (`meta.request_id` UUID, `meta.version` = `2.0.0`); lỗi có `code`, `message`, `fields`, `trace_id` và `retryable`. Phân biệt 401/403, 422, 409; tác vụ dài nhận 202 kèm mã job, **không** coi là hoàn tất. Thao tác đã có khóa chống trùng chỉ nhận header `Idempotency-Key` hoặc `request_id` (UUID) từ client, **không** nhận `key`/`idempotency_key`; không dùng mã luồng HR-MF làm khóa chống trùng. Thao tác ghi khác giữ kiểm tra `version`.
- Áp dụng mục 4 và contract có phiên bản. Planning nhận mã tham chiếu tối thiểu, mốc và khả dụng, không nhận lý do y tế. Timesheets/Project chỉ bổ sung chức danh và metadata hiệu lực như thiết kế contract nếu được duyệt đúng mục đích. Documents/Sign trao đổi tham chiếu và phiên bản, không nhúng tệp vào sự kiện. Job AI chỉ nhận nguồn đã lọc và xác minh phía máy chủ.

## 9. Ca sử dụng bổ sung — đề xuất, chưa thuộc phạm vi bắt buộc

Mã tạm, không cấp mã HR-FR. Các luồng dưới đây mở rộng chức năng, không trì hoãn các bước cần thiết trong UC-01…07.

| Mã | Ca đề xuất và tác nhân | Luồng dự kiến và giới hạn |
|---|---|---|
| EXT-01 | HR quản trị tổ chức/danh mục | Tạo phiên bản sơ đồ, chức danh, loại nghỉ; kiểm tra vòng quản lý và tham chiếu trước công bố. |
| EXT-02 | Nhân viên tự phục vụ | Gửi đề nghị sửa liên hệ kèm bằng chứng; HR xét duyệt, từ chối thì giữ bản hiện hành. |
| EXT-03 | HR quản lý vòng đời mở rộng | Lập kế hoạch thử việc, tái tiếp nhận; kiểm tra hồ sơ cũ, không tự khôi phục quyền. |
| EXT-04 | Người duyệt quản lý ủy quyền | Thiết lập người thay thế có thời hạn, kiểm tra phạm vi trước mỗi quyết định. |
| EXT-05 | Người dùng cấu hình thông báo | Chọn kênh, nhắc lại và xử lý gửi lỗi; không chuyển nội dung nhạy cảm ra ngoài. |
| EXT-06 | HR lập báo cáo định kỳ | Chọn chỉ tiêu và lịch gửi; kiểm tra quyền từng người nhận tại thời điểm xuất. |
| EXT-07 | Người quản trị AI theo dõi model | Xem phiên bản, sai lệch và yêu cầu chuyển phiên bản; không bỏ qua G0–G4 hoặc mở dữ liệu gốc. |
| EXT-08 | Vận hành quản trị tích hợp | Theo dõi lỗi liên module, yêu cầu phát lại có kiểm soát; không thay xác nhận của bên nhận. |

## 10. Nghiệm thu, giới hạn và rủi ro

### 10.1. Điều kiện nghiệm thu và yêu cầu chất lượng

1. Chủ nghiệp vụ xác nhận bảy luồng, ngoại lệ, quyết định mục 6 và mã AC. Với mỗi dòng mục 2, QA ghi dữ liệu đầu vào, vai trò, trạng thái trước/sau, kết quả dự kiến/thực tế và bằng chứng đã che PII.
2. Kiểm tra thành công, sai quyền qua URL/tệp/job, tắt module, gửi lại, hai người cập nhật, lỗi giữa bước và đối soát phụ thuộc. Kiểm tra SYS-01…10 với Core, UI-01…11 theo mức áp dụng. Không ghi đạt nếu chưa kiểm chứng; đề xuất chưa duyệt không là điều kiện chặn.
3. Đối chiếu [yêu cầu phi chức năng](#11-yêu-cầu-phi-chức-năng-nfr): bảo mật, toàn vẹn, đo tải, khả chuyển DB, tiếp cận, audit, phục hồi và quản lý phụ thuộc. Hai AI phải có bằng chứng riêng qua G0–G4, không thay bằng ảnh giao diện. Cập nhật tài liệu và bằng chứng theo từng mốc roadmap.

### 10.2. Ngoài phạm vi và rủi ro

Không tính lương, thuế, bảo hiểm, quyết toán; không sửa Core, xây lại module khác hoặc thay cấu hình kho mã khi chưa được duyệt. Không dùng API AI ngoài, dữ liệu cá nhân trái phép hoặc AI để quyết định tuyển dụng, hiệu suất, sa thải.

| Rủi ro | Cách xử lý cần xác nhận |
|---|---|
| Quyền Core và trạng thái hồ sơ lệch nhau | Đối chiếu chính sách phiên và thu hồi; chặn truy cập khi không xác minh được. |
| Sai mốc hiệu lực, đối tác lỗi hoặc nhận trùng | Kiểm tra biên ngày/múi giờ, lịch sử, phiên bản và xác nhận theo mã sự kiện. |
| Thiếu dữ liệu hợp lệ, rút consent giữa job | Dừng tại cổng tương ứng, chặn công bố; giữ luồng HR không phụ thuộc dự đoán. |
| Thiết kế API, DB và policy chưa chốt | Soát lại mục 2.1 và 6 với các bên; không suy ra triển khai từ ví dụ hay sơ đồ. |
| Handoff cũ ghi theo 1.0.0/payload phẳng khi chuyển sang 2.0.0 | Chỉ chuyển bằng lệnh có kiểm soát: mặc định dry-run, ghi khi có `--apply`, giữ `event_id`, không sửa bản ghi đã hoàn tất; đối soát trước/sau theo CONTRACT §6. |

## Phụ lục A. Danh sách ưu tiên và trạng thái

| UC | Tên | Ưu tiên / mốc dự kiến | Trạng thái đặc tả |
|---|---|---|---|
| UC-01 | Tiếp nhận | B / P2 | Theo nguồn, chờ nghiệm thu |
| UC-02 | Điều chuyển | B / P2 | Theo nguồn, chờ nghiệm thu |
| UC-03 | Hợp đồng | B / P3 | Theo nguồn, chờ nghiệm thu |
| UC-04 | Nghỉ phép | B / P3 | Theo nguồn, chờ nghiệm thu |
| UC-05 | Nghỉ việc | B / P3 | Theo nguồn, chờ nghiệm thu |
| UC-06 | Trích kỹ năng | B / P4 | Yêu cầu G0–G4, chưa xác nhận đạt |
| UC-07 | Gợi ý đào tạo | B / P4 | Yêu cầu G0–G4, chưa xác nhận đạt |
| EXT-01…08 | Danh sách mục 9 | ĐX / chưa xếp mốc | Chờ duyệt phạm vi |

---

## 11. Yêu cầu phi chức năng (NFR)

**Cách đọc:** Mỗi dòng nêu mã, mức, yêu cầu, phép thử dự kiến và nguồn. B = bắt buộc; ĐX = đề xuất. Chỉ số là điều kiện đánh giá, không phải kết quả đo. Trong phần 11, §n đứng riêng chỉ §11.n; khi có ký hiệu nguồn thì §n thuộc tài liệu nguồn.

| Ký hiệu | Tài liệu đối chiếu |
|---|---|
| R, AI | [Yêu cầu Employees](../../REQUIREMENTS.md), [chuẩn AI](../../../../AI_REQUIREMENTS_STANDARD.md) |
| S, F, L | [Phạm vi](PROJECT_SCOPE.md), phần chức năng §1–10 của đặc tả này, [lộ trình](ROADMAP.md) |
| DEV, ARCH, STR | [Chuẩn phát triển](../../DEVELOPMENT_STANDARDS.md), [kiến trúc](ARCHITECTURE.md), [cấu trúc](PROJECT_STRUCTURE.md) |
| DS, DB | [Dữ liệu](DATA_SCHEMA.md), [cơ sở dữ liệu](DATABASE.md) |
| UI, API, C | [Thiết kế](DESIGN.md), [API](API.md), [hợp đồng](CONTRACT.md) |

ACL là quyền truy cập; RPO là mức mất dữ liệu tối đa theo thời gian, RTO là thời gian khôi phục tối đa. p50/p95 là phân vị 50/95; CI trong đánh giá AI là khoảng tin cậy. Các giá trị vận hành chưa chốt cần chủ hệ thống duyệt trước khi kiểm thử.

### 11.1. Bảo mật và riêng tư

| Mã | Mức | Yêu cầu | Kiểm chứng dự kiến | Nguồn |
|---|---|---|---|---|
| NFR-SEC-01 | B | Khi triển khai dùng HTTPS/TLS; quản lý bí mật qua cấu hình môi trường, không ghi cứng. | Soát cấu hình, đường truyền và bản xuất; không truyền rõ dữ liệu bảo vệ, không lộ mật khẩu, token hay khóa tích hợp. | R §8; DEV |
| NFR-SEC-02 | B | Máy chủ kiểm tra module bật, phiên, `access Employees`, vai trò, đơn vị, hành động, bản ghi và trường trên mọi kênh. | Dùng ma trận tự xem/HR/quản lý/khác đơn vị; truy cập trực tiếp URL, tệp, báo cáo, job khi tắt module hoặc đã thu hồi. Không đọc/ghi ngoài quyền. | R §3,8,12; S §4; DEV |
| NFR-SEC-03 | B | Giảm thiểu PII. Không để bí mật, CV thật, giấy tờ, dữ liệu định danh thô hoặc checkpoint trong log, prompt, kho mã, báo cáo hoặc màn hình không được phép. | Dùng dấu nhận biết giả trong dữ liệu; kiểm tra HTML, JSON, lỗi, log, audit, xuất tệp và payload liên module. Chỉ trả trường cần thiết theo quyền. | R §7–8; DS §3; ARCH §8 |
| NFR-SEC-04 | ĐX | Tích hợp chính sách phiên, khóa, khôi phục mật khẩu và chống CSRF của Core. | Đối chiếu code Core trước khi kết luận. Thử phiên hết hạn, sau đăng xuất, tài khoản khóa, mã đặt lại đã dùng và yêu cầu ghi thiếu/sai CSRF; không thay đổi dữ liệu. | F §7; API §1 |
| NFR-SEC-05 | B | Tệp nhân sự không ở vùng công khai, quyền đọc tách khỏi quyền xem danh sách. | Kiểm tra kho lưu và tải theo tham chiếu với hai vai trò; không tải được bằng liên kết cũ khi mất quyền. | ARCH §2; S §4; C §2 |

### 11.2. Hiệu năng, mở rộng và tính sẵn sàng

| Mã | Mức | Yêu cầu | Kiểm chứng dự kiến | Nguồn |
|---|---|---|---|---|
| NFR-PERF-01 | ĐX | Mục tiêu API thông thường tại §8; không áp thời gian này cho toàn bộ job. | Chốt trước danh sách API, tỷ trọng, dữ liệu, cấu hình, thời gian chạy và khởi động. Đo từ client gửi tới nhận đủ phản hồi. Đề xuất tính số lượt đúng trong hạn trên tổng lượt hợp lệ, kể cả lỗi/timeout ở mẫu số; báo cáo riêng từng API. | R §8 |
| NFR-PERF-02 | B | Nhập/xuất lớn, báo cáo và AI vượt thời gian thông thường phải chạy nền, có mã và trạng thái. | Mô phỏng việc dài; phản hồi nhận việc không chờ kết quả. Tra được chờ, đang chạy, hoàn tất, thất bại hoặc hết hiệu lực và phân biệt nhận việc với thành công. | R §8; C §4 |
| NFR-SCALE-01 | B | Giới hạn trang, chỉ lấy cột cần thiết, tránh N+1 và nạp cả bảng lớn vào RAM. | Tăng số bản ghi và kích thước trang; ghi số truy vấn và RAM. Xác minh truy vấn quan hệ không tăng từng dòng, trang vượt trần được giới hạn hoặc từ chối. | DEV; API §1 |
| NFR-SCALE-02 | ĐX | Xác định giới hạn tải và khả năng tăng worker mà không lặp hiệu ứng. | Tăng dần lượng yêu cầu và worker trên cùng bộ dữ liệu; so sánh thông lượng, p95, độ dài hàng đợi, lỗi và số kết quả duy nhất. Chốt ngưỡng sau đo thử. | ARCH §4; L P6 |
| NFR-REL-01 | B | Lỗi phụ thuộc không làm lộ dữ liệu hoặc sinh thành công giả; luồng HR độc lập với dự đoán vẫn hoạt động. | Tắt Planning, Sign hoặc model trong từng kịch bản; kiểm tra lý do an toàn, trạng thái chờ đối soát/thất bại và hồ sơ gốc còn nguyên. | R §7,13; AI SYS-04 |

### 11.3. Toàn vẹn và tin cậy

| Mã | Mức | Yêu cầu | Kiểm chứng dự kiến | Nguồn |
|---|---|---|---|---|
| NFR-REL-02 | B | Mỗi mã yêu cầu/sự kiện chỉ tạo một hiệu ứng; cùng mã khác nội dung phải bị từ chối. Với tích hợp liên module, khóa chống trùng theo bộ (nguồn, `source_version`, đích, loại sự kiện) — CONTRACT §2.2. | Gửi lặp tuần tự và đồng thời, đổi nội dung rồi gửi lại. Đếm hồ sơ, biến động phép, trả tài sản và xác nhận bên nhận; không nhân đôi. | R §7–8,12; API §3 |
| NFR-REL-03 | B | Giao dịch nhiều bước phải nguyên tử; kiểm tra phiên bản và khóa phù hợp; chỉ phát tác động ngoài sau commit. | Hai người duyệt cùng phiên bản, gây lỗi giữa bước: không ghi đè, không cập nhật nửa chừng, không phát việc khi rollback. | DEV; DB §1; R §8 |
| NFR-REL-04 | B | Chỉ thử lại lỗi tạm thời với cùng mã, giới hạn lần và có khoảng lùi; không thử lại mù lỗi quyền hoặc dữ liệu. | Mô phỏng timeout trước/sau bên nhận ghi; kiểm tra số lần, đối soát và trạng thái cuối. Giá trị thời gian và số lần cần chốt. | C §4; R §7,13 |
| NFR-DATA-01 | B | Mã nghiệp vụ ổn định, khóa duy nhất và tham chiếu hợp lệ; thời điểm có múi giờ khi cần. | Thử trùng mã, tham chiếu không tồn tại, ngày sai, giao ca qua ngày; máy chủ từ chối dữ liệu sai hoặc tính đúng theo lịch đã duyệt. | DS §1–2; DB §3 |
| NFR-DATA-02 | B | Bảo toàn lịch sử hiệu lực, không xóa cứng lịch sử nghiệp vụ hoặc ghi đè tài liệu đã ký. | So báo cáo trước/đúng/sau ngày điều chuyển và sau hồi tố; kiểm tra checksum bản gốc khi gia hạn và lịch sử đúng quyền sau nghỉ việc. | R §8,12; DB §1–3 |
| NFR-DATA-03 | B | Tách nguồn, đề xuất, quyết định và dữ kiện xác nhận. | So dữ liệu trước/sau từ chối, chấp nhận, mất quyền và chạy lại; không tự ghi kỹ năng, đổi hợp đồng hay lịch. | DS §2.7; R §13 |

### 11.4. Dễ sử dụng, tiếp cận và tương thích

| Mã | Mức | Yêu cầu | Kiểm chứng dự kiến | Nguồn |
|---|---|---|---|---|
| NFR-USA-01 | B | Hiện rõ đơn vị, múi giờ, bộ lọc, trạng thái và bước xử lý tiếp theo. | Duyệt đơn qua các trạng thái tải, rỗng, lỗi nhập, chờ, xung đột, thành công; không nhầm lỗi với không có dữ liệu. | R §8; UI §3 |
| NFR-USA-02 | ĐX | Menu và biểu mẫu thao tác bằng bàn phím; trường có nhãn, lỗi liên kết trường, tương phản đủ đọc. | Duyệt bằng Tab, kích hoạt và sửa lỗi không dùng chuột; kiểm tra nhãn bằng công cụ hỗ trợ và đo tương phản theo chuẩn sẽ duyệt. Chưa khẳng định đạt WCAG. | UI §4 |
| NFR-USA-03 | ĐX | Bảng và form chính dùng được trên màn hình nhỏ, không che dữ liệu quyết định. | Chốt kích thước và trình duyệt; kiểm tra đọc căn cứ, lọc, chuyển trang, duyệt/từ chối và thông báo trên từng cấu hình. | UI §3–4 |
| NFR-COMP-01 | B | Hỗ trợ kiểm tra MySQL, PostgreSQL, SQL Server; tránh ENUM và SQL riêng driver. | Trên từng phiên bản DB được chốt, chạy migration, ràng buộc, truy vấn theo ngày, giao dịch đồng thời và xử lý trùng với cùng fixture; ghi riêng sai khác và DB chưa thử. | R §8; DB §1; DEV |
| NFR-COMP-02 | ĐX | Contract có phiên bản; thay đổi phá tương thích cần phiên bản mới và kế hoạch chuyển tiếp. | Kiểm tra hai phía với trường tùy chọn, thiếu trường bắt buộc và đổi kiểu; so hồ sơ duyệt, ADR, changelog và kết quả tương thích. | C §5; L P5 |

### 11.5. Bảo trì, kiểm thử và quản lý phụ thuộc

| Mã | Mức | Yêu cầu | Kiểm chứng dự kiến | Nguồn |
|---|---|---|---|---|
| NFR-MAINT-01 | B | Theo cấu trúc module, PSR-4/PSR-12, tách validation, policy, service và adapter; Python theo PEP 8, tách train/eval/infer. | Review đường dẫn, namespace phân biệt hoa thường, đăng ký provider, trách nhiệm lớp; không lặp nghiệp vụ ở controller hay đặt code chạy thật trong Examples. | DEV; ARCH §2; STR §2,4 |
| NFR-MAINT-02 | B | Kiểm thử truy vết tới mã nghiệp vụ, tái lập được, không dùng PII thật trong fixture. | So ma trận FR/MF/RQ/AC với ca thành công, sai quyền, lỗi dữ liệu, cạnh tranh và lỗi phụ thuộc. Ghi môi trường, dữ liệu, dự kiến/thực tế, bằng chứng và phần chưa chạy. | R §8,10,13; S §6; DEV |
| NFR-DEP-01 | B | Không thêm dependency không cần thiết, không ghi cứng đường dẫn hoặc bí mật, xử lý thiếu cấu hình an toàn. | Review lý do phụ thuộc và cấu hình; thiếu khóa tích hợp phải dừng bước liên quan với lỗi an toàn, không tự chuyển sang dịch vụ ngoài. | DEV; ARCH §8 |
| NFR-DEP-02 | ĐX | Quản lý phiên bản, nguồn, giấy phép và rủi ro của thư viện PHP/Python, model và dữ liệu. | Đối chiếu danh mục với bản khóa phiên bản và checksum khi có; thử dựng môi trường sạch, ghi ngoại lệ và người duyệt trước phát hành. | L P4–P6; AI G1–G4 |

### 11.6. Quan sát, vận hành và pháp lý

| Mã | Mức | Yêu cầu | Kiểm chứng dự kiến | Nguồn |
|---|---|---|---|---|
| NFR-OBS-01 | B | Truy vết quyết định và lịch sử bắt buộc theo UC; liên kết nguồn, yêu cầu/sự kiện, phiên bản, kết quả và job. | Từ một quyết định tra ngược được chứng từ, lần gửi lại, phản hồi và trạng thái cuối mà không cần CV hoặc token. | R §7,12–13; C §1; DEV |
| NFR-OBS-02 | ĐX | Chuẩn hóa audit mọi thao tác nhạy cảm với chủ thể, thời điểm, trước/sau và lý do; tách quyền xem khỏi quyền sửa nghiệp vụ. | Đối chiếu thay đổi, đăng nhập và từ chối với nhật ký đã lọc PII; kiểm tra người không có quyền không đọc/sửa được. Audit mở rộng là đề xuất, không thay OBS-01. | R §8; F §7–8 |
| NFR-OBS-03 | ĐX | Theo dõi lỗi, độ trễ, tồn đọng queue, đối soát và cảnh báo theo mã truy vết. | Tạo timeout có kiểm soát; đối chiếu lỗi UI với log, job và cảnh báo. Chốt ngưỡng, người nhận và kênh trước vận hành. | C §4; L P5–P6 |
| NFR-OPS-01 | B | Migration thuộc module, thay đổi tiếp bằng migration mới; không sửa bản đã chạy production. | Soát lịch sử và thử nâng cấp trên dữ liệu giả; không đụng bảng mẫu hoặc mất lịch sử. Thao tác phá hủy cần duyệt riêng. | DEV; DB §4 |
| NFR-OPS-02 | ĐX | Lập chính sách sao lưu, phục hồi DB, tham chiếu tệp, audit, consent, cấu hình và artifact theo quyền. | Khôi phục trong môi trường cách ly; đối chiếu số bản ghi, checksum, quyền đã thu hồi và job dở dang; đo thời gian khôi phục và khoảng dữ liệu mất so với RTO/RPO cần duyệt. | DB §4; AI G4 |
| NFR-LEGAL-01 | B | Không xử lý dữ liệu thật khi chưa xác nhận quyền, mục đích và consent cần thiết; không tự kết luận hiệu lực pháp lý hợp đồng. | Chủ dữ liệu đối chiếu nguồn, thời hạn, phạm vi đồng ý và rút quyền; thử thiếu consent và hợp đồng giao nhau, không tự suy diễn chính sách. | S §4–5; R §12–13 |
| NFR-LEGAL-02 | ĐX | Chủ dữ liệu và phụ trách pháp lý chốt thời hạn lưu, hạn chế truy cập, xóa/ẩn danh cho từng loại hồ sơ, tệp, log, bản sao và dataset. | Kiểm tra ma trận lưu giữ, trường hợp hết hạn, yêu cầu giữ lại và phục hồi bản sao. Chưa có thời hạn được xác nhận: không tự động xóa hoặc suy ra được giữ vô hạn. | R §9; DB §4; S §5 |

### 11.7. AI nội bộ — áp dụng riêng cho từng chức năng

Áp dụng đầy đủ HR-AI-01-RQ-01…10 và HR-AI-02-RQ-01…10. G0–G4 là các cổng bắt buộc, không phải trạng thái đã đạt. Thiếu dữ liệu phải dừng tại G0 của tác vụ, không dựng tập kiểm thử để đủ số lượng.

| Mã / cổng | Mức | Yêu cầu | Kiểm chứng dự kiến | Nguồn |
|---|---|---|---|---|
| NFR-AI-01 / G0 | B | Chốt bài toán, nguồn, khả thi dữ liệu, giao thức đo, ngưỡng, phần cứng và ngân sách tài nguyên trước train. | Kiểm tra phê duyệt và phiên bản giao thức; không hạ ngưỡng sau khi mở test. | AI G0; R §13 |
| NFR-AI-02 / G1 | B | Manifest có nguồn, quyền, schema, cutoff, nhãn, checksum và mã tập chia. Không lấy dự đoán làm nhãn. | Soát hướng dẫn nhãn, phân bố, độ đồng thuận và rò rỉ. UC-06 nhóm theo hồ sơ trước biến đổi/OCR, giữ layout chưa thấy, nhãn span và vắng mặt; UC-07 chia theo thực thể và thời gian, giữ riêng tương tác tương lai, công bố tập ứng viên. | R §13 RQ-01,03; AI DATA-01…04 |
| NFR-AI-03 / G2 | B | Nhóm tự huấn luyện/fine-tune tham số; UC-06 nhận diện đoạn và liên kết kỹ năng có học, UC-07 xếp hạng kết hợp nội dung, khoảng thiếu và lịch sử. | Nộp mã train/eval/infer, hàm mất mát, seed, cấu hình, checkpoint/adapter có thay đổi, registry và checksum. Không chấp nhận prompt hoặc kết quả viết sẵn. | R §13 RQ-02,09; AI G2 |
| NFR-AI-04 / G2 | B | So sánh công bằng với hai đối chứng và thí nghiệm loại bỏ thành phần; đo theo §8. | Cùng dữ liệu, split, tập ứng viên. UC-06: từ điển/so gần đúng và NER đóng băng; UC-07: trùng kỹ năng và độ phổ biến theo nhóm. Báo cáo CI chênh lệch, nhóm khó, lỗi và đánh đổi. | R §13 RQ-05…07; AI §5 |
| NFR-AI-05 / G3 | B | Chỉ xử lý đúng consent; kiểm tra nguồn, phiên bản, ACL, module và xác nhận con người trước áp dụng. | Rút consent, đổi nguồn hoặc thu hồi quyền khi job chạy và trước xác nhận; không công bố kết quả cũ hoặc thay hồ sơ. Không tự đăng ký học hay chấm tuyển dụng, hiệu suất, sa thải. | R §13 RQ-08,09; C §3 |
| NFR-AI-06 / G3 | B | Trả phiên bản đầu vào/nguồn/model, cutoff, bằng chứng và độ tin cậy. Phân biệt mã kỹ năng `unknown`, thiếu căn cứ `abstained` và lỗi xử lý `failed`. | UC-06 kiểm tra phủ định, viết tắt, tên công cụ trùng công ty, CV song ngữ, taxonomy mới. UC-07 kiểm tra người/khóa mới, khóa đóng, thiếu điều kiện, opt-out. Mỗi tác vụ phối hợp ít nhất hai điều kiện khó, có dữ liệu và kết quả mong đợi. | R §13 RQ-04,05; AI SYS-05 |
| NFR-AI-07 / G3 | B | Vận hành nội bộ, tách queue và suy luận, có timeout, retry an toàn, phát hiện lệch dữ liệu và kế hoạch huấn luyện lại/rollback. | Đo theo §8; thử model down, timeout, worker khởi động lại, hết bộ nhớ có kiểm soát và quay về checkpoint trước. Không mất chứng từ hoặc nhân đôi kết quả. | AI SYS-04; R §13 RQ-09 |
| NFR-AI-08 / G4 | B | Tái lập từ môi trường sạch, có bằng chứng chỉ dùng mạng nội bộ cho AI; không thay phần học hoặc suy luận bằng API ngoài. | Kiểm tra lưu lượng, checksum, bộ ca tích hợp, rollback; demo bảy luồng gồm nhận/từ chối, mất quyền và model lỗi. Thiếu một gate hoặc một chức năng AI thì chưa đạt. | AI G4, LOCAL-01…03; R §13 RQ-10 |

### 11.8. Bảng chỉ số và ngưỡng

**Đây là yêu cầu hoặc đề xuất, không phải kết quả đo.** Chỉ thay đổi tiêu chí AI khi được duyệt ở G0 trước huấn luyện. Không cộng gộp số ca hay lỗi giữa hai chức năng.

| Phạm vi / mã | Mức | Ngưỡng và cách báo cáo | Nguồn |
|---|---|---|---|
| API / PERF-01 | ĐX | Ít nhất 90% API thông thường hoàn tất trong 5 giây với 100 người dùng đồng thời; chốt mẫu số và tải theo §2. | R §8 |
| UC-06 / AI-02 | B | ≥500 tài liệu độc lập, ≥20 biến thể; ≥100 đối tượng test, gồm ≥5 biến thể chưa thấy. | R §13.1; AI DATA |
| UC-07 / AI-02 | B | ≥500 ngữ cảnh độc lập, ≥2.000 ứng viên, ≥5.000 cặp gán nhãn, ≥100 ngữ cảnh test; ≥30% mẫu âm là mẫu âm khó. | R §13.2; AI DATA |
| UC-06 / AI-04 | B | Macro field/span F1 ≥0,85; nếu có bảng nhiều dòng, cell F1 ≥0,75 và báo cáo độ chính xác ghép hàng. | AI §5 |
| UC-07 / AI-04 | B | NDCG@5 ≥0,65 và Recall@5 ≥0,80; báo cáo MRR, precision/recall khi không có kết quả, tách toàn danh mục khỏi tập lấy mẫu. | AI §5 |
| Mỗi AI / AI-04 | B | ≥2 đối chứng, ≥2 thí nghiệm loại bỏ thành phần; mặc định tăng ≥5 điểm phần trăm trên chỉ số chính thang 0–1 so với đối chứng mạnh nhất; phân tích ≥20 lỗi model. | AI §5; R §13 |
| Mỗi AI / AI-07 | B | Thử 1 và 5 job đồng thời. Báo cáo p50/p95 riêng thời gian chờ và suy luận, RAM/VRAM/CPU, kích thước model, thông lượng; ngân sách chốt G0. | AI SYS-04 |
| Mỗi AI / AI-08 | B | ≥30 ca tích hợp từ G3: luồng chuẩn, thiếu dữ liệu, ngoài phân bố/khởi đầu mới, mâu thuẫn, điểm thấp/abstain, sai quyền, nguồn đổi, retry trùng, lỗi model, từ chối. | AI SYS-05; R §13 |

### 11.9. Ma trận truy vết và điều kiện đánh giá

Các mã rút gọn trong bảng có tiền tố `NFR-`. Ma trận bổ sung cho mã FR/MF/RQ/AC tại [ma trận chức năng §2](#2-ma-trận-truy-vết); các hàng giao nhau áp dụng đồng thời.

| Phạm vi | Nhóm NFR | Bằng chứng cần thu |
|---|---|---|
| UC-01…07, SYS và UI liên quan | SEC, USA, PERF, SCALE, COMP, MAINT, DEP | Ma trận quyền, biên bản UX, đo tải, ma trận DB, review và kiểm thử hồi quy |
| HR-AC-01, 02, 03 | DATA-01…02, REL-02…03, LEGAL | Hồ sơ duy nhất, lịch sử theo mốc, checksum bản ký và quyền lưu giữ |
| HR-AC-04, 05 | REL-01…04, DATA-01…02, SEC-02 | Sổ phép, lịch, thời điểm thu hồi, đối soát trả tài sản |
| HR-AC-06, 07 | AI-01…08, DATA-03, LEGAL, SEC | Hồ sơ G0–G4 riêng từng tác vụ, consent, kết quả và quyết định |
| Tích hợp P5, phát hành P6 | REL, OBS, OPS, COMP-02, DEP | Kiểm thử hai phía, truy vết gửi lại, báo cáo phục hồi và ngoại lệ |

### 11.10. Giả định, phụ thuộc và rủi ro còn mở

- Core quản lý xác thực, phiên và hạ tầng module theo kiến trúc đích. Cần đối chiếu code và cấu hình thực, đặc biệt khi khóa tài khoản giữa job; không coi ẩn menu là kiểm soát truy cập.
- Phụ thuộc kho tệp, queue, DB, máy chạy AI và phản hồi của các module khác. Nếu môi trường đo khác môi trường đích, ghi sai khác và đo lại trước khi kết luận. Chưa chốt SLA sẵn sàng, RPO/RTO, tải cực đại, phiên bản trình duyệt và mức WCAG.
- Dữ liệu thiếu quyền, trùng giữa các tập hoặc thiên lệch làm vô hiệu đánh giá. Chủ dữ liệu cần duyệt nguồn, nhãn, retention và cách xử lý rút consent cả với bản sao. Không suy diễn tuân thủ luật nếu chưa có rà soát pháp lý.
- Báo cáo theo mã: cấu hình, bộ dữ liệu đã lọc, phương pháp, kỳ vọng, thực tế, bằng chứng, người duyệt và trạng thái đạt/không đạt/chưa kiểm chứng. Thiếu bằng chứng không được tính là đạt; các ĐX chỉ trở thành điều kiện nghiệm thu sau phê duyệt.

---

## 12. Tài liệu nghiệp vụ quy trình doanh nghiệp tham chiếu

**Tài liệu nguồn:** [Quy trình doanh nghiệp — IUCN Human Resources Procedures Manual](<../Business process/mtg_adhoc_wg_ar3-06.pdf>).  
**Vai trò:** Sổ tay quy trình nhân sự của IUCN dùng để đối chiếu nghiệp vụ; không tự động biến toàn bộ nội dung thành yêu cầu bắt buộc của Employees. Chủ nghiệp vụ và Sadowiz cần chốt chương/mục áp dụng và quy tắc cụ thể trước khi đưa vào triển khai.

### 12.1. Các nhóm quy trình có liên quan đến Employees

| Chương/mục trong tài liệu quy trình | Liên hệ với Employees | Hướng áp dụng dự kiến |
|---|---|---|
| Chương 1 — Recruitment and appointment (tuyển dụng, bổ nhiệm, hợp đồng, điều chuyển nội bộ, thử việc) | UC-01, UC-02, UC-03 | Tham khảo checklist tiếp nhận, điều kiện hợp đồng và thử việc; chỉ áp dụng phần được duyệt |
| Chương 2 — Position management (mô tả vị trí, cấp bậc, đánh giá vị trí) | Danh mục tổ chức/chức danh | Tham khảo cấu trúc chức danh; không tự nhập cấp bậc/lương ngoài phạm vi |
| Chương 5 — Professional development and training (đánh giá nhu cầu đào tạo, đào tạo tại chỗ) | UC-07 / HR-AI-02 | Tham khảo nhu cầu đào tạo và tiêu chí gợi ý khóa học |
| Chương 6 — Personnel files (hồ sơ nhân sự) | UC-01, UC-05, quản lý tài liệu | Tham khảo danh mục hồ sơ, quyền truy cập, thời hạn lưu và nguyên tắc bảo mật |
| Chương 7 — General employment procedures (nghỉ phép, chứng nhận công tác, v.v.) | UC-04 | Tham khảo loại nghỉ, quy trình xin/duyệt và hồ sơ liên quan; chính sách nghỉ phải được chốt riêng |
| Chương 10 — Termination/redundancy/dismissal | UC-05 | Tham khảo quy trình chấm dứt, checklist bàn giao và lưu trữ lịch sử |
| Annex 3 — Standard new appointment checklist; Annex 4 — Standard departure checklist | UC-01, UC-05 | Tham khảo mẫu checklist tiếp nhận và bàn giao; Employees dùng danh mục do chủ nghiệp vụ duyệt |
| Các chương về lương, phúc lợi, hiệu suất, kỷ luật, khiếu nại | Ngoài phạm vi mặc định của Employees | Không tự triển khai nếu chưa có quyết định mở rộng phạm vi |

### 12.2. Nguyên tắc sử dụng tài liệu nghiệp vụ

- Tài liệu PDF là **nguồn tham khảo quy trình**, không phải đặc tả kỹ thuật hay yêu cầu đã được duyệt.
- Mọi chính sách cụ thể (loại hồ sơ, số ngày nghỉ, thời hạn lưu, cấp phê duyệt, điều kiện bàn giao) phải được chủ nghiệp vụ chốt và ghi vào yêu cầu/quyết định tương ứng trước khi triển khai.
- Không sao chép nguyên văn quy định của IUCN hoặc áp dụng mặc định các chương không thuộc phạm vi đã duyệt.
- Khi tài liệu PDF được cập nhật, cần rà soát lại bảng đối chiếu và ghi nhận vào `CHANGELOG.md`.

