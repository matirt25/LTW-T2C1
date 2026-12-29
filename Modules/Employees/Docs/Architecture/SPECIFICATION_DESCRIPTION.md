# Employees — Đặc tả chi tiết

Bản rà soát theo [yêu cầu gốc](../../REQUIREMENTS.md), [SRS](SPECIFICATION.md) và [Contract 2.0.0](CONTRACT.md). Các luồng là tiêu chí kiểm thử, không xác nhận đã triển khai.

# Quy ước

| Mã / thành phần | Ý nghĩa |
| --- | --- |
| ID Use Case | Mã định danh của ca sử dụng, giữ nguyên theo SPECIFICATION.md để tìm kiếm và rà soát. |
| HR-FR / HR-MF / HR-AC | Lần lượt là yêu cầu chức năng, luồng chính và tiêu chí chấp nhận trong REQUIREMENTS.md. |
| B — Bắt buộc | Yêu cầu thuộc phạm vi nghiệm thu đã xác định. |
| PT — Phụ thuộc / cần xác minh | Hành vi cần đối chiếu mã nguồn, cấu hình, middleware hoặc tích hợp ERP.Core trước khi khẳng định đã có. |
| ĐX — Đề xuất | Chức năng mở rộng chờ chủ nghiệp vụ / người có thẩm quyền phê duyệt; không tự động trở thành yêu cầu bắt buộc. |
| Luồng sự kiện | Được trình bày bằng bảng gồm bước, tác nhân và mô tả sự kiện để dễ đối chiếu, đánh giá và lập test case. |

# 1. Ma trận truy vết Use Case bắt buộc

| ID Use Case | Tên ca sử dụng | Mã chức năng | Mã luồng | Mã nghiệm thu | Quy tắc nguồn |
| --- | --- | --- | --- | --- | --- |
| UC-01 | Tiếp nhận nhân viên mới | HR-FR-01 | HR-MF-01 | HR-AC-01 | HR-RQ-CORE-01 |
| UC-02 | Điều chuyển / thay đổi công việc | HR-FR-02 | HR-MF-02 | HR-AC-02 | HR-RQ-CORE-02 |
| UC-03 | Lập và gia hạn hợp đồng lao động | HR-FR-03 | HR-MF-03 | HR-AC-03 | HR-RQ-CORE-03 |
| UC-04 | Xin nghỉ, duyệt nghỉ và cập nhật khả dụng | HR-FR-04 | HR-MF-04 | HR-AC-04 | HR-RQ-CORE-04 |
| UC-05 | Nghỉ việc và bàn giao | HR-FR-05 | HR-MF-05 | HR-AC-05 | HR-RQ-CORE-05 |
| UC-06 | Trích và chuẩn hóa kỹ năng từ hồ sơ có consent | HR-FR-06 | HR-MF-06 | HR-AC-06 | HR-AI-01-RQ-01…10 |
| UC-07 | Gợi ý đào tạo theo kỹ năng còn thiếu | HR-FR-07 | HR-MF-07 | HR-AC-07 | HR-AI-02-RQ-01…10 |

# 2. Đặc tả chi tiết các Use Case bắt buộc

## 2.1. UC-01 — Tiếp nhận nhân viên mới

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | UC-01 |
| Mã yêu cầu / truy vết | HR-FR-01 / HR-MF-01 / HR-RQ-CORE-01 / HR-AC-01 |
| Tác nhân chính | Chuyên viên nhân sự |
| Tác nhân phụ | Quản lý / người xác nhận theo thẩm quyền; quy trình phụ trách cấp quyền Core |
| Mục đích | Tạo hồ sơ nhân viên mới, kiểm tra hồ sơ và kích hoạt đúng mốc bắt đầu làm việc. |
| Điều kiện bắt đầu | HR bắt đầu thủ tục tiếp nhận khi đơn vị và vị trí đã được chấp thuận. |
| Tiền điều kiện | Đơn vị, vị trí/chức danh và người quản lý đã được xác định; người thao tác có quyền trong phạm vi được giao. |
| Hậu điều kiện | Có một hồ sơ nhân viên hợp lệ và mốc bắt đầu; yêu cầu cấp quyền được chuyển theo quy trình riêng và có trạng thái theo dõi. |

### Luồng sự kiện chính

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chuyên viên nhân sự | Khởi tạo yêu cầu tiếp nhận với mã yêu cầu ổn định; chọn phạm vi đơn vị và vị trí đã được chấp thuận. |
| 2 | Hệ thống | Xác minh phiên đăng nhập, quyền theo đơn vị và kiểm tra mã yêu cầu/idempotency để nhận diện lần gửi lại. |
| 3 | Chuyên viên nhân sự | Nhập mã định danh, họ tên, thông tin liên hệ, công ty, phòng ban, chức danh, người quản lý và ngày bắt đầu. |
| 4 | Hệ thống | Kiểm tra dữ liệu bắt buộc, định dạng và trùng định danh; không tạo thêm hồ sơ khi đã có yêu cầu/hồ sơ tương ứng. |
| 5 | Chuyên viên nhân sự | Đối chiếu và bổ sung giấy tờ theo danh mục hồ sơ được doanh nghiệp phê duyệt. |
| 6 | Hệ thống | Ghi nhận trạng thái checklist; chỉ chuyển trình xác nhận khi điều kiện hồ sơ đã đáp ứng. |
| 7 | Quản lý / người duyệt | Xem thông tin tiếp nhận và xác nhận hoặc từ chối theo thẩm quyền được cấu hình. |
| 8 | Hệ thống | Lưu quyết định duyệt và lịch sử. Nếu chưa tới `start_date`, giữ `pending_onboarding` + `approved` (không kích hoạt, chưa phát yêu cầu cấp quyền); đúng `start_date` mới kích hoạt một lần và gửi yêu cầu cấp quyền. Theo dõi phản hồi riêng, chưa xác nhận thì chờ đối soát. |

### Luồng thay thế

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 5–6 | Thiếu giấy tờ bắt buộc | Giữ hồ sơ ở trạng thái chờ bổ sung; HR bổ sung tài liệu rồi tiếp tục trên cùng yêu cầu. |
| Bước 1–2 | Gửi lại cùng mã và nội dung | Trả về yêu cầu/hồ sơ đã tạo hoặc trạng thái hiện có; không sinh thêm hồ sơ nhân viên thứ hai. |
| Bước 7 | Người duyệt từ chối | Trả hồ sơ kèm lý do, không kích hoạt hoặc phát yêu cầu cấp quyền. |
| Bước 8 | Duyệt trước ngày vào làm | Giữ `pending_onboarding` + `approved`, `activated_at` trống. Đến `start_date` mới kích hoạt và bàn giao cấp quyền. |

### Luồng ngoại lệ

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 2–4 | Cùng mã nhưng khác nội dung | Trả 409, không ghi đè hồ sơ. |
| Bước 4 | Trùng định danh với hồ sơ khác | Thông báo để HR đối chiếu; không tự gộp hoặc tạo hồ sơ mới khi chưa xác minh. |
| Bước 2–8 | Không đủ quyền hoặc module không hoạt động | Từ chối thao tác an toàn, không tạo hiệu ứng nghiệp vụ; ghi nhận kết quả theo cơ chế kiểm toán. |
| Bước 4–6 | Dữ liệu không hợp lệ | Chỉ rõ trường cần sửa và giữ nguyên dữ liệu hợp lệ đã nhập. |

### Quy tắc và lưu ý

- CV chỉ được chuyển sang tác vụ AI khi có consent hợp lệ, đúng mục đích và quyền truy cập.

- Kích hoạt hồ sơ và cấp tài khoản là hai trách nhiệm riêng; kết quả cấp quyền phải có trạng thái xác nhận riêng.

**Tiêu chí chấp nhận:** Cùng một yêu cầu tiếp nhận được gửi lại không tạo hai nhân viên; người dùng chỉ xem các trường được phép, kể cả khi truy cập URL trực tiếp.

## 2.2. UC-02 — Điều chuyển hoặc thay đổi hồ sơ công việc

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | UC-02 |
| Mã yêu cầu / truy vết | HR-FR-02 / HR-MF-02 / HR-RQ-CORE-02 / HR-AC-02 |
| Tác nhân chính | Chuyên viên nhân sự |
| Tác nhân phụ | Quản lý / người duyệt theo thẩm quyền |
| Mục đích | Thay đổi phòng ban, chức danh, người quản lý hoặc thông tin phân công; lưu được dữ liệu trước/sau và hiệu lực. |
| Điều kiện bắt đầu | Có quyết định hoặc đề nghị thay đổi công việc. |
| Tiền điều kiện | Nhân viên có hồ sơ phân công đang hiệu lực; dữ liệu đơn vị/chức danh và quyền người thao tác hợp lệ. |
| Hậu điều kiện | Quyết định và phân công mới được lưu cùng lịch sử; chỉ áp dụng tại ngày hiệu lực. |

### Luồng sự kiện chính

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chuyên viên nhân sự | Tìm nhân viên và xem phân công hiện tại, lịch sử có liên quan. |
| 2 | Chuyên viên nhân sự | Chọn loại thay đổi; nhập đơn vị, chức danh, người quản lý mới, ngày hiệu lực và lý do. |
| 3 | Hệ thống | Kiểm tra tham chiếu, khoảng hiệu lực, xung đột quyết định và quan hệ quản lý; tạo bản so sánh trước/sau. |
| 4 | Chuyên viên nhân sự | Gửi yêu cầu kèm căn cứ và bản so sánh để người có thẩm quyền xem xét. |
| 5 | Quản lý / người duyệt | Xem xét và xác nhận hoặc từ chối; quyết định phải gắn với người duyệt và thời điểm. |
| 6 | Hệ thống | Nếu được duyệt, lưu quyết định và lịch sử theo thời gian; áp dụng đúng ngày hiệu lực. |
| 7 | Hệ thống | Tới mốc áp dụng, cập nhật phạm vi quản lý và gửi thông tin hiệu lực/khả dụng đến Planning theo contract được duyệt. |

### Luồng thay thế

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 6–7 | Ngày hiệu lực nằm trong tương lai | Lưu quyết định ở trạng thái đã duyệt/chờ áp dụng; không đổi cơ cấu hoặc quyền hiện tại sớm hơn ngày hiệu lực. |
| Bước 5 | Quản lý từ chối | Lưu lý do từ chối; giữ nguyên phân công hiện hành. |
| Bước 2 | Thay đổi hồi tố | Chuyển yêu cầu sang bước duyệt và đối soát liên quan theo quy tắc đã được xác nhận. |

### Luồng ngoại lệ

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 3 | Khoảng hiệu lực chồng lấn hoặc quan hệ quản lý không hợp lệ | Chặn áp dụng và yêu cầu HR xử lý xung đột. |
| Bước 3–6 | Hồ sơ đã bị cập nhật bởi giao dịch khác | Báo xung đột phiên bản; yêu cầu tải lại dữ liệu trước/sau và xác nhận lại. |
| Bước 1–7 | Người thao tác hoặc người duyệt không có quyền | Từ chối thao tác, không thay đổi phân công. |

### Quy tắc và lưu ý

- Planning chỉ nhận tham chiếu nhân viên tối thiểu, mốc hiệu lực và khả dụng. Timesheets/Project nhận mã nhân viên, đơn vị và quan hệ quản lý theo quyền. Không chuyển nguyên hồ sơ giữa các phân hệ.

- Không cấp quyền mới cho quản lý mới trước ngày hiệu lực đã duyệt.

**Tiêu chí chấp nhận:** Báo cáo tại ngày quá khứ phải trả về cơ cấu có hiệu lực tại thời điểm đó; điều chuyển tương lai không làm thay đổi quyền hiện tại trước ngày áp dụng.

## 2.3. UC-03 — Lập và gia hạn hợp đồng lao động

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | UC-03 |
| Mã yêu cầu / truy vết | HR-FR-03 / HR-MF-03 / HR-RQ-CORE-03 / HR-AC-03 |
| Tác nhân chính | Chuyên viên nhân sự |
| Tác nhân phụ | Người có thẩm quyền phê duyệt; dịch vụ Documents/Sign nếu được tích hợp |
| Mục đích | Tạo hợp đồng mới, gia hạn hợp đồng và quản lý phiên bản, trạng thái ký, thời hạn. |
| Điều kiện bắt đầu | Có nhu cầu ký mới hoặc gia hạn hợp đồng. |
| Tiền điều kiện | Nhân viên có hồ sơ; loại hợp đồng và mẫu được phép dùng đã được cấu hình. |
| Hậu điều kiện | Các phiên bản hợp đồng được lưu riêng, có trạng thái ký và lịch hiệu lực có thể truy vết. |

### Luồng sự kiện chính

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chuyên viên nhân sự | Tìm và chọn hồ sơ nhân viên; chọn lập hợp đồng mới hoặc gia hạn từ hợp đồng gốc. |
| 2 | Chuyên viên nhân sự | Chọn loại hợp đồng, mẫu/điều khoản được phép, ngày bắt đầu, ngày kết thúc và tài liệu liên quan. |
| 3 | Hệ thống | Kiểm tra dữ liệu, thứ tự ngày và phát hiện khoảng thời gian hợp đồng giao nhau theo chính sách doanh nghiệp đã xác nhận. |
| 4 | Chuyên viên nhân sự | Rà soát cảnh báo và gửi hợp đồng đến người có thẩm quyền phê duyệt. |
| 5 | Người có thẩm quyền | Xem xét, phê duyệt hoặc từ chối; quyết định được lưu kèm người thực hiện và lý do. |
| 6 | Hệ thống / Documents/Sign | Chuyển tài liệu sang quy trình ký được phép; cập nhật trạng thái chỉ khi nhận kết quả ký hợp lệ. |
| 7 | Hệ thống | Lưu phiên bản hợp đồng, tham chiếu tệp/chữ ký, lịch hiệu lực và thiết lập nhắc thời hạn theo cấu hình. |

### Luồng thay thế

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 3–4 | Phát hiện hợp đồng có thời gian giao nhau | Khi chưa duyệt ngoại lệ, chặn thao tác (409), hiển thị cảnh báo và thông tin hợp đồng liên quan để HR/người duyệt rà soát theo chính sách đã xác nhận; không tự kết luận hợp đồng hợp lệ hoặc không hợp lệ về pháp lý. |
| Bước 5 | Hợp đồng bị từ chối | Lưu lý do; giữ trạng thái bản hợp đồng hiện hành và không kích hoạt bản bị từ chối. |
| Bước 6 | Chưa có chữ ký hoặc chưa nhận phản hồi ký | Giữ trạng thái chờ ký/đối soát; không đánh dấu đã ký. |

### Luồng ngoại lệ

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 2–3 | Ngày bắt đầu sau ngày kết thúc hoặc thiếu trường bắt buộc | Thông báo trường cần sửa; không gửi duyệt khi dữ liệu không đạt kiểm tra. |
| Bước 6–7 | Tệp/phiên bản hoặc phản hồi ký không thể xác minh | Ghi lỗi và mã đối soát; không ghi đè hợp đồng gốc đã ký. |
| Bước 1–7 | Không đủ quyền xem/tải hoặc thao tác hợp đồng | Từ chối an toàn và không tiết lộ tệp hoặc trường nhạy cảm. |

### Quy tắc và lưu ý

- Quy tắc về hợp đồng chồng lấn phải theo chính sách doanh nghiệp được xác nhận; tài liệu không tự tạo kết luận pháp lý.

- Bản hợp đồng gốc đã ký không được ghi đè; bản gia hạn là phiên bản riêng có liên kết tới bản gốc.

**Tiêu chí chấp nhận:** Truy xuất được hợp đồng gốc và các bản gia hạn; trạng thái ký và lịch hiệu lực của từng phiên bản được phân biệt rõ.

## 2.4. UC-04 — Xin nghỉ, duyệt nghỉ và cập nhật khả dụng

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | UC-04 |
| Mã yêu cầu / truy vết | HR-FR-04 / HR-MF-04 / HR-RQ-CORE-04 / HR-AC-04 |
| Tác nhân chính | Nhân viên |
| Tác nhân phụ | Quản lý / người duyệt; Chuyên viên nhân sự; Planning |
| Mục đích | Tiếp nhận yêu cầu nghỉ, ghi nhận quyết định và cập nhật khả dụng nguồn lực. |
| Điều kiện bắt đầu | Nhân viên có nhu cầu xin nghỉ. |
| Tiền điều kiện | Nhân viên có hồ sơ và lịch làm việc hợp lệ; chính sách nghỉ áp dụng đã được doanh nghiệp xác nhận. |
| Hậu điều kiện | Khoảng nghỉ được duyệt phản ánh trên lịch nguồn lực; trạng thái đồng bộ và số dư được lưu theo chính sách. |

### Luồng sự kiện chính

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Nhân viên | Truy cập chức năng nghỉ phép; chọn loại nghỉ, khoảng thời gian và múi giờ; nhập lý do/trường bắt buộc theo biểu mẫu. |
| 2 | Hệ thống | Kiểm tra quyền, lịch làm việc, yêu cầu trùng và điều kiện/số dư nghỉ theo chính sách doanh nghiệp đã chốt. |
| 3 | Nhân viên | Rà soát và gửi yêu cầu nghỉ; hệ thống ghi nhận mã yêu cầu để chống gửi trùng. |
| 4 | Hệ thống | Ghi `approver_id` là ID tài khoản người duyệt đủ quyền khi gửi. Điều chuyển không tự đổi người duyệt đơn đang chờ hoặc yêu cầu hủy. |
| 5 | Quản lý / người duyệt | Xem thời gian, lịch liên quan và điều kiện; phê duyệt hoặc từ chối kèm lý do. |
| 6 | Hệ thống | Kiểm tra lại thẩm quyền, phiên bản và số dư trước khi ghi quyết định và các biến động liên quan trong cùng giao dịch. |
| 7 | Hệ thống | Nếu được duyệt, cập nhật sổ nghỉ và khả dụng nguồn lực; gửi sự kiện/thông tin cần thiết tới Planning sau khi giao dịch thành công. |
| 8 | Hệ thống | Gửi thông báo kết quả cho nhân viên và hiển thị trạng thái đồng bộ. |

### Luồng thay thế

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 5 | Quản lý từ chối | Lưu trạng thái từ chối và lý do; không cập nhật số dư hoặc khả dụng như một kỳ nghỉ đã duyệt. |
| Bước 4–7 | Người duyệt không còn hoạt động, khác công ty hoặc mất quyền | Giữ ID và lý do chờ đối soát; chặn quyết định. HR có thẩm quyền chỉ định người hợp lệ bằng `reassign`, lưu lịch sử rồi tiếp tục cùng trạng thái. |
| Sau bước 7 | Nhân viên đề nghị hủy | Chuyển `cancellation_requested`, chưa hoàn phép. Người duyệt đã chỉ định đối soát lịch và giao dịch: `refund` hoàn đúng một lần và báo Planning; `retain` giữ nguyên đơn đã duyệt và số dư. |
| Bước 2 | Chính sách số dư/điều kiện chưa được xác nhận | Không tự đặt ngưỡng hoặc công thức; đánh dấu cần xác nhận chính sách trước khi áp dụng kiểm tra tương ứng. |

### Luồng ngoại lệ

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 2 | Không đủ điều kiện hoặc số dư theo chính sách đã chốt | Thông báo căn cứ cụ thể và không chuyển sang trạng thái đã duyệt. |
| Bước 2/7 | Khoảng nghỉ trùng ca đã công bố | Tạo cảnh báo và sự kiện đối soát với lịch/Planning; không tự động xóa hoặc âm thầm sửa ca đã công bố. |
| Bước 3/6 | Gửi trùng hoặc phiên bản đã thay đổi | Không tạo hiệu ứng lần hai; báo kết quả hiện có hoặc xung đột để người dùng rà soát. |

### Quy tắc và lưu ý

- Số dư, loại nghỉ, điều kiện hợp lệ và công thức tính nghỉ phụ thuộc chính sách doanh nghiệp đã chốt; không mặc định hóa quy định chưa có căn cứ.

- Khi nghỉ được duyệt, khả dụng nguồn lực phải được cập nhật; nếu đồng bộ Planning chưa xác nhận, hiển thị trạng thái cần đối soát thay vì báo thành công toàn bộ.

**Tiêu chí chấp nhận:** Trong khoảng nghỉ đã duyệt, nhân viên không được xem là hoàn toàn khả dụng; gửi lại quyết định không trừ phép hoặc tạo giao dịch lần thứ hai.

## 2.5. UC-05 — Nghỉ việc và bàn giao

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | UC-05 |
| Mã yêu cầu / truy vết | HR-FR-05 / HR-MF-05 / HR-RQ-CORE-05 / HR-AC-05 |
| Tác nhân chính | Chuyên viên nhân sự |
| Tác nhân phụ | Quản lý; nhân viên nghỉ việc; người nhận bàn giao; Core/tài sản nếu tích hợp |
| Mục đích | Quản lý nghỉ việc, trách nhiệm bàn giao, tài sản và thu hồi quyền truy cập theo mốc đã duyệt. |
| Điều kiện bắt đầu | Có quyết định nghỉ việc và ngày kết thúc làm việc. |
| Tiền điều kiện | Nhân viên có hồ sơ đang làm việc; quyết định và ngày hiệu lực được xác định. |
| Hậu điều kiện | Nhân viên ngừng hoạt động đúng mốc; các việc tồn được ghi nhận; lịch sử hồ sơ và bàn giao được giữ. |

### Luồng sự kiện chính

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chuyên viên nhân sự | Tìm và xác nhận nhân viên nghỉ việc, quyết định và ngày kết thúc hiệu lực. |
| 2 | Hệ thống | Liệt kê công việc/nhiệm vụ còn mở, tài sản, hợp đồng và quyền truy cập liên quan trong phạm vi được phép. |
| 3 | Chuyên viên nhân sự / Quản lý | Chỉ định người nhận từng mục bàn giao, thời hạn và trách nhiệm tiếp nhận. |
| 4 | Người nhận bàn giao | Xác nhận các mục đã nhận; ghi rõ mục chưa hoàn tất hoặc cần chuyển người phụ trách. |
| 5 | Hệ thống | Ghi nhận trạng thái từng mục, tài sản chưa hoàn trả và các việc tồn; giữ lịch sử và người chịu trách nhiệm. |
| 6 | Hệ thống / Core | Tới thời điểm thu hồi đã được duyệt, gửi yêu cầu khóa/thu hồi quyền và theo dõi xác nhận từ hệ thống phụ trách. |
| 7 | Chuyên viên nhân sự / Hệ thống | Cập nhật trạng thái nghỉ việc; chỉ đóng các bước đáp ứng điều kiện đã được chốt, lưu hồ sơ và lịch sử theo chính sách. |

### Luồng thay thế

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 4–5 | Bàn giao chưa hoàn tất | Giữ trạng thái chờ/đang bàn giao, liệt kê việc còn tồn, người nhận và hạn xử lý; không che hoặc xóa dữ liệu tồn. |
| Bước 5–6 | Còn tài sản chưa hoàn trả | Ghi nhận tài sản còn thiếu và người chịu trách nhiệm; việc này không tự động trì hoãn mốc thu hồi quyền đã được duyệt. |
| Bước 7 | Có hợp đồng/nhiệm vụ đang mở | Chuyển trách nhiệm cho người phụ trách mới và ghi nhận cần đối soát theo quyết định; không tự đóng hoặc xóa lịch sử. |

### Luồng ngoại lệ

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 6 | Thu hồi quyền thất bại hoặc hệ thống Core chưa xác nhận | Ghi trạng thái lỗi/chờ xác nhận và mã tác vụ; cho phép thử lại an toàn, không báo đã thu hồi khi chưa có phản hồi. |
| Bước 1–7 | Gửi lại thao tác bàn giao/thu hồi | Chống xử lý trùng; không ghi nhận trả tài sản hoặc thu hồi quyền hai lần. |
| Bước 1–7 | Người thao tác không có quyền | Từ chối thay đổi; chỉ hiển thị dữ liệu trong phạm vi được cấp. |

### Quy tắc và lưu ý

- Bàn giao chưa hoàn tất và tài sản chưa trả phải được ghi nhận thành mục tồn có người chịu trách nhiệm, không được bỏ qua.

- Thu hồi quyền theo đúng thời điểm đã duyệt; giữ hồ sơ và lịch sử nghiệp vụ theo chính sách, không hard-delete hàng loạt.

**Tiêu chí chấp nhận:** Tài khoản đã thu hồi không đọc được dữ liệu bảo vệ; việc thử lại không làm nhân đôi tác động; hồ sơ lịch sử vẫn truy vết được đúng quyền.

## 2.6. UC-06 — Trích và chuẩn hóa kỹ năng từ hồ sơ có consent

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | UC-06 |
| Mã yêu cầu / truy vết | HR-FR-06 / HR-MF-06 / HR-AC-06 / HR-AI-01-RQ-01…10 |
| Tác nhân chính | Nhân viên sở hữu hồ sơ |
| Tác nhân phụ | Chuyên viên nhân sự/đào tạo được ủy quyền |
| Thành phần hỗ trợ | Worker AI nội bộ |
| Mục đích | Trích các span kỹ năng từ CV, chứng chỉ và hồ sơ đào tạo được phép; chuẩn hóa theo taxonomy kỹ năng có phiên bản. |
| Điều kiện bắt đầu | Chủ hồ sơ hoặc người được ủy quyền yêu cầu tại luồng tiếp nhận/điều chuyển; batch chỉ chạy theo lịch và phạm vi đã duyệt. |
| Tiền điều kiện | Consent còn hiệu lực; nguồn và người yêu cầu có quyền; schema/cutoff đã chốt; G0/G1 hoàn tất và model có checkpoint nội bộ qua G2. |
| Hậu điều kiện | Job có mã theo dõi; kết quả proposed/abstained/failed hoặc quyết định accepted/rejected được lưu riêng, có nguồn và phiên bản để truy vết. |

### Luồng sự kiện chính

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người dùng | Chọn hồ sơ/phạm vi cần trích xuất; xác định mục đích xử lý trong phạm vi consent. |
| 2 | Hệ thống | Kiểm tra quyền truy cập và consent; chốt snapshot CV/chứng chỉ/đào tạo được phép, phiên bản nguồn, taxonomy, schema, cutoff và checksum. |
| 3 | Hệ thống | Kiểm tra chất lượng/schema, loại trường nhạy cảm không cần thiết; tạo prediction request có `job_id`, idempotency key, input/source/model version và đưa vào queue; trả mã theo dõi. |
| 4 | Worker AI nội bộ | Kiểm tra lại quyền, consent, nguồn và phiên bản trước khi chạy checkpoint do nhóm tự huấn luyện/fine-tune và vận hành nội bộ. |
| 5 | Model / hệ thống | Nhận diện span kỹ năng, liên kết canonical skill ID; tạo kết quả có tên/mã kỹ năng, đoạn bằng chứng và trang, độ tin cậy, input snapshot, cutoff, source/schema version và model version. |
| 6 | Hệ thống | Validate đầu ra theo ngưỡng đã khóa; phân biệt `unknown` (không ánh xạ được kỹ năng), `abstained` (thiếu căn cứ) và `failed` (lỗi xử lý). Trước khi hiển thị, kiểm tra lại quyền, consent và phiên bản nguồn; không công bố kết quả hết hiệu lực. |
| 7 | Người dùng | Xem nguồn gốc, span/trang chứng minh và độ tin cậy; chấp nhận, chỉnh sửa hoặc từ chối kèm lý do. |
| 8 | Hệ thống | Trước khi áp dụng, kiểm tra lại quyền/consent, phiên bản nguồn và validator; chỉ kỹ năng được xác nhận mới được ghi vào hồ sơ theo luồng nghiệp vụ cho phép. Lưu quyết định và artifact/source trace. |

### Luồng thay thế

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 5–6 | Không đủ bằng chứng hoặc model không đủ chắc | Trả `abstained`; không ép tạo kỹ năng. Nếu không tìm được mã chuẩn nhưng có span, ghi `unknown` để người dùng rà soát. |
| Bước 3–4 | Job được gửi lại cùng idempotency key và payload | Trả về job/kết quả hiện có, không tạo tác vụ hoặc hiệu ứng nghiệp vụ trùng. |
| Bước 7 | Người dùng từ chối đề xuất | Lưu `rejected` và lý do; không cập nhật kỹ năng chính thức. |

### Luồng ngoại lệ

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 4/8 | Nguồn thay đổi, phiên bản không còn hiện hành hoặc quyền/consent bị thu hồi | Chặn công bố/áp dụng; đánh dấu kết quả cũ `expired`, yêu cầu chạy lại từ snapshot hợp lệ nếu được phép. |
| Bước 4–6 | Checkpoint/model nội bộ lỗi, timeout hoặc thiếu tài nguyên | Ghi `failed` với mã theo dõi; retry có kiểm soát và chống trùng; không sửa chứng từ gốc. |
| Bước 2–3 | Dữ liệu không hợp lệ hoặc không có quyền sử dụng | Dừng job, ghi lý do an toàn; không đưa dữ liệu vào pipeline AI. |

### Quy tắc và lưu ý

- Không gán kỹ năng chỉ vì nội dung xuất hiện trong mục sở thích; kỹ năng phủ định/chưa học không được biến thành kỹ năng đã có.

- Kết quả AI chỉ là đề xuất. Không dùng để chấm tuyển dụng, hiệu suất hoặc sa thải; không tự động sửa hồ sơ trước xác nhận của người có quyền.

- Checkpoint phải do nhóm tự huấn luyện/fine-tune và vận hành nội bộ; không dùng API AI bên thứ ba để thay phần học/suy luận bắt buộc.

- Phản hồi người dùng chỉ đưa vào dataset phiên bản tiếp theo sau rà soát; không tự động biến mọi thao tác chấp nhận/từ chối thành nhãn huấn luyện.

**Tiêu chí chấp nhận:** Đáp ứng HR-AI-01-RQ-01…10, mục 5 của [SPECIFICATION.md](SPECIFICATION.md) và NFR-AI-01…08: có bằng chứng span/trang, source/model version, job trace, chống trùng, kiểm tra lại quyền và quyết định con người; tối thiểu 30 ca tích hợp, phân tích ≥20 lỗi model, hai baseline và ablation. Ngưỡng là yêu cầu cần đo, không phải kết quả đã đạt.

## 2.7. UC-07 — Gợi ý đào tạo theo kỹ năng còn thiếu

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | UC-07 |
| Mã yêu cầu / truy vết | HR-FR-07 / HR-MF-07 / HR-AC-07 / HR-AI-02-RQ-01…10 |
| Tác nhân chính | Nhân viên sở hữu hồ sơ hoặc chuyên viên được ủy quyền trong phạm vi đồng ý. |
| Tác nhân phụ | Chuyên viên nhân sự/đào tạo được ủy quyền |
| Thành phần hỗ trợ | Worker AI nội bộ |
| Mục đích | Gợi ý tối đa 5 khóa học phù hợp với kỹ năng đã xác nhận và mục tiêu phát triển do nhân viên tự chọn. |
| Điều kiện bắt đầu | Yêu cầu tại HR-MF-02. Chạy theo lô chỉ theo lịch và phạm vi được duyệt. Điểm vào phát triển cá nhân riêng là ĐX. |
| Tiền điều kiện | Có kỹ năng đã xác nhận, mục tiêu tự chọn, catalog khóa học và prerequisite có phiên bản; lịch sử tương tác chỉ dùng khi có consent; G0/G1 hoàn tất và checkpoint nội bộ qua G2. |
| Hậu điều kiện | Có danh sách đề xuất hoặc trạng thái abstained/failed; lựa chọn của nhân viên được lưu như danh sách phát triển tự nguyện, không tự ghi danh. |

### Luồng sự kiện chính

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người yêu cầu | Chọn hồ sơ được phép và mục tiêu do chính nhân viên lựa chọn. |
| 2 | Hệ thống | Xác minh quyền; lấy kỹ năng đã xác nhận, mục tiêu tự chọn, metadata khóa học/prerequisite và lịch sử tương tác trước cutoff chỉ khi có consent. |
| 3 | Hệ thống | Chốt snapshot, source/schema version, cutoff và checksum; kiểm tra dữ liệu. Nếu không có lịch sử tương tác được consent, không suy diễn đó là thiếu kỹ năng hoặc sở thích. |
| 4 | Hệ thống | Tạo job có `job_id`, idempotency key và input/source/model version; đưa vào queue, trả mã theo dõi. |
| 5 | Worker AI nội bộ | Kiểm tra lại quyền, consent và phiên bản nguồn; chạy checkpoint do nhóm tự huấn luyện/fine-tune, kết hợp skill-gap và nội dung/lịch sử được phép. |
| 6 | Hệ thống | Lọc khóa đã đóng và khóa không đủ điều kiện tiên quyết trước khi xếp hạng. |
| 7 | Hệ thống | Xếp hạng các khóa hợp lệ; trước khi công bố kiểm tra lại quyền, consent, phiên bản nguồn và danh mục. Chỉ trả tối đa 5 khóa cùng kỹ năng mục tiêu, điều kiện, lý do, phiên bản model/nguồn và độ tin cậy. Thiếu căn cứ: `abstained`. |
| 8 | Nhân viên | Xem, chọn hoặc từ chối khóa học; phản hồi là tự nguyện và tuân theo consent nếu dùng cho huấn luyện. Chỉ dùng phản hồi đã rà soát trong phiên bản dữ liệu tiếp theo. |
| 9 | Hệ thống | Trước khi lưu lựa chọn, kiểm tra lại quyền, consent, phiên bản nguồn và tính hợp lệ của lựa chọn; lưu danh sách phát triển tự nguyện và trace. Không tự động đăng ký khóa học hoặc thay đổi hợp đồng/lịch làm việc. |

### Luồng thay thế

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 2–3 | Không có lịch sử tương tác hoặc không consent | Không dùng lịch sử tương tác; không suy ra nhân viên thiếu kỹ năng hay không thích khóa học. Chỉ dùng kỹ năng đã xác nhận, mục tiêu tự chọn và metadata khóa học nếu đủ căn cứ. |
| Bước 6–8 | Không có khóa học đủ phù hợp | Trả danh sách rỗng hoặc `abstained` kèm lý do; không ép đủ 5 khóa. |
| Bước 8 | Nhân viên từ chối đề xuất | Lưu phản hồi từ chối nếu được phép; không ghi danh và không đổi dữ liệu kỹ năng chính thức. |

### Luồng ngoại lệ

| Tham chiếu | Tình huống / điều kiện | Cách xử lý |
| --- | --- | --- |
| Bước 5/7/9 | Nguồn đổi, course catalog đổi, quyền hoặc consent bị thu hồi | Chặn công bố/áp dụng; đánh dấu đề xuất cũ `expired` và cần chạy lại nếu còn được phép. |
| Bước 5–7 | Worker/model lỗi hoặc timeout | Ghi `failed` và mã job; retry có kiểm soát, không nhân đôi hiệu ứng. |
| Bước 6–7 | Khóa học đóng hoặc thiếu prerequisite | Loại khóa không hợp lệ; nếu không còn kết quả phù hợp thì trả trạng thái không có đề xuất. |

### Quy tắc và lưu ý

- Lịch sử tương tác chỉ được dùng khi có consent rõ ràng và trong đúng mục đích/phạm vi đã được duyệt.

- Không bắt buộc phải chạy UC-06 trước UC-07; hệ thống sử dụng các kỹ năng đã được xác nhận từ nguồn hợp lệ.

- Không có click/tương tác không đồng nghĩa với thiếu năng lực, thiếu kỹ năng hoặc không có sở thích; không suy diễn các trạng thái này.

- Kết quả là đề xuất; không tự động đăng ký khóa học, thay hợp đồng hoặc lịch làm việc.

- Checkpoint phải do nhóm tự huấn luyện/fine-tune và vận hành nội bộ; có phiên bản, checksum và khả năng truy vết.

**Tiêu chí chấp nhận:** Đáp ứng HR-AI-02-RQ-01…10, mục 5 của [SPECIFICATION.md](SPECIFICATION.md) và NFR-AI-01…08: có job tracking, snapshot/version, consent, kiểm tra lại quyền, lý do đề xuất và xác nhận tự nguyện của nhân viên; tối thiểu 30 ca tích hợp, phân tích ≥20 lỗi model, hai baseline và ablation.

# 3. Chức năng hệ thống dùng chung

**PT cho SYS-01…10.** Xác minh với nền tảng trước khi kết luận đã có; không thay thế kiểm tra quyền nghiệp vụ của Employees.

## SYS-01 — Đăng nhập

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-01 |
| Tác nhân | Người dùng |
| Kích hoạt | Người dùng mở phiên đăng nhập. |
| Kết quả mong đợi | Tạo phiên hợp lệ hoặc từ chối an toàn. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người dùng | Người dùng nhập thông tin xác thực. |
| 2 | ERP.Core / hệ thống | Core xác minh thông tin và trạng thái tài khoản. |
| 3 | ERP.Core / hệ thống | Chỉ tạo phiên khi xác thực thành công; sai thông tin hoặc tài khoản bị khóa thì từ chối an toàn, không tiết lộ tài khoản có tồn tại hay không. |

## SYS-02 — Đăng xuất và hết hạn phiên

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-02 |
| Tác nhân | Người dùng / Core quản lý phiên |
| Kích hoạt | Người dùng đăng xuất hoặc phiên hết hạn. |
| Kết quả mong đợi | Phiên không còn được dùng sau logout/expiry. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người dùng / Core quản lý phiên | Người dùng chọn đăng xuất hoặc Core xác định phiên hết hạn. |
| 2 | ERP.Core / hệ thống | Core vô hiệu hóa phiên tương ứng. |
| 3 | ERP.Core / hệ thống | Yêu cầu tiếp theo tới URL bảo vệ hoặc biểu mẫu cũ phải xác thực lại. |

## SYS-03 — Quên / đặt lại mật khẩu

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-03 |
| Tác nhân | Người dùng |
| Kích hoạt | Người dùng yêu cầu khôi phục mật khẩu. |
| Kết quả mong đợi | Chỉ yêu cầu hợp lệ qua kênh xác minh mới được đặt lại. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người dùng | Người dùng gửi yêu cầu qua chức năng khôi phục. |
| 2 | ERP.Core / hệ thống | Core trả phản hồi trung tính để không tiết lộ tài khoản tồn tại. |
| 3 | ERP.Core / hệ thống | Chỉ cho đặt lại sau khi xác minh qua kênh được duyệt; mã sai, hết hạn hoặc đã dùng phải bị từ chối. |

## SYS-04 — Đổi mật khẩu

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-04 |
| Tác nhân | Người dùng / Core |
| Kích hoạt | Người dùng muốn thay đổi mật khẩu. |
| Kết quả mong đợi | Mật khẩu chỉ đổi khi đáp ứng chính sách và xác minh. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người dùng / Core | Người dùng cung cấp thông tin xác minh và mật khẩu mới. |
| 2 | ERP.Core / hệ thống | Core xác minh danh tính và chính sách mật khẩu. |
| 3 | ERP.Core / hệ thống | Nếu hợp lệ thì cập nhật; nếu thất bại giữ nguyên thông tin xác thực. Cách thu hồi các phiên khác cần được chốt với Core. |

## SYS-05 — Xem / cập nhật thông tin tài khoản

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-05 |
| Tác nhân | Chủ tài khoản |
| Kích hoạt | Chủ tài khoản mở thiết lập tài khoản. |
| Kết quả mong đợi | Chỉ trường tài khoản được phép được thay đổi. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chủ tài khoản | Người dùng mở trang thông tin tài khoản. |
| 2 | ERP.Core / hệ thống | Core chỉ hiển thị trường tài khoản được phép. |
| 3 | ERP.Core / hệ thống | Người dùng cập nhật trường được phép; không tự tăng quyền hoặc thay đổi hồ sơ HR, phân công và hợp đồng. |

## SYS-06 — Khóa / mở tài khoản

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-06 |
| Tác nhân | Quản trị viên |
| Kích hoạt | Có yêu cầu khóa hoặc mở khóa tài khoản. |
| Kết quả mong đợi | Trạng thái tài khoản cập nhật theo thẩm quyền và có dấu vết. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Quản trị viên | Quản trị viên chọn tài khoản và thao tác khóa/mở. |
| 2 | ERP.Core / hệ thống | Core kiểm tra thẩm quyền và lý do, ghi audit. |
| 3 | ERP.Core / hệ thống | Khi khóa, chặn cả phiên đang dùng; mở khóa không tự khôi phục quyền Employees đã bị thu hồi ở UC-05. |

## SYS-07 — Cấp / thu hồi quyền access Employees

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-07 |
| Tác nhân | Quản trị viên |
| Kích hoạt | Có yêu cầu cấp hoặc thu hồi quyền module. |
| Kết quả mong đợi | Quyền module và quyền hành động/bản ghi được phân biệt. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Quản trị viên | Quản trị viên chọn người dùng và quyền `access Employees`. |
| 2 | ERP.Core / hệ thống | Core kiểm tra xác thực, trạng thái module, quyền `access Employees` và policy theo hành động/bản ghi/trường. |
| 3 | ERP.Core / hệ thống | Ghi nhận quyền được cấp/thu hồi; quyền vào module không thay thế quyền phê duyệt nghiệp vụ. |

## SYS-08 — Chặn truy cập trái quyền hoặc module tắt

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-08 |
| Tác nhân | Người dùng / hệ thống |
| Kích hoạt | Người dùng mở URL, tệp hoặc job khi chưa đăng nhập/sai quyền/module tắt. |
| Kết quả mong đợi | Không thể vượt quyền bằng cách mở URL/tệp/job trực tiếp. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người dùng / hệ thống | Yêu cầu truy cập được gửi tới server. |
| 2 | ERP.Core / hệ thống | Server kiểm tra phiên, quyền và trạng thái module cho cả URL trực tiếp, tệp và job. |
| 3 | ERP.Core / hệ thống | Từ chối an toàn, không tiết lộ dữ liệu và không tạo hiệu ứng nghiệp vụ; hướng dẫn đăng nhập hoặc thông báo không được phép. |

## SYS-09 — Kiểm tra CSRF cho thao tác ghi

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-09 |
| Tác nhân | Trình duyệt / Core |
| Kích hoạt | Trình duyệt gửi thao tác ghi sử dụng phiên cookie. |
| Kết quả mong đợi | Yêu cầu ghi thiếu/sai CSRF bị từ chối trước khi có tác động. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Trình duyệt / Core | Trình duyệt gửi biểu mẫu/thao tác ghi kèm bằng chứng CSRF. |
| 2 | ERP.Core / hệ thống | Server xác minh token/bằng chứng CSRF hợp lệ. |
| 3 | ERP.Core / hệ thống | Nếu thiếu hoặc sai, từ chối trước khi ghi dữ liệu. |

## SYS-10 — Tra cứu audit sự kiện tài khoản

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | SYS-10 |
| Tác nhân | Người có quyền kiểm toán |
| Kích hoạt | Người kiểm toán cần đối chiếu sự kiện tài khoản. |
| Kết quả mong đợi | Có thể đối chiếu lịch sử tài khoản mà không lộ bí mật. |

### Luồng sự kiện

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người có quyền kiểm toán | Người có quyền mở chức năng kiểm toán và chọn bộ lọc. |
| 2 | ERP.Core / hệ thống | Core truy xuất sự kiện đăng nhập thành công/thất bại, logout, khóa/mở và đổi quyền theo thời gian/kết quả/chủ thể nếu xác định được. |
| 3 | ERP.Core / hệ thống | Hiển thị dữ liệu đã che; tuyệt đối không lưu/hiển thị mật khẩu hoặc token. |

# 4. Giao diện, tiện ích và hành vi dùng chung

| ID Use Case | Chức năng | Luồng / hành vi cần kiểm tra |
| --- | --- | --- |
| UI-01 / PT | Menu và điều hướng | Khi mở module/chuyển màn: hiển thị menu, tìm kiếm, thông báo và tài khoản theo quyền; module tắt thì không có thao tác khả dụng. |
| UI-02 / ĐX | Dashboard tổng quan | Người có quyền mở dashboard: tổng hợp việc chờ và hợp đồng sắp hạn; chọn chỉ số mở danh sách cùng bộ lọc; loại hồ sơ ngoài quyền khỏi tổng số. |
| UI-03 / PT | Tìm kiếm, lọc, sắp xếp, phân trang | Khi tra cứu: tìm mã/tên được phép, lọc đơn vị/trạng thái/ngày, chỉ sắp xếp theo trường cho phép, giữ thứ tự ổn định khi phân trang; giữ bộ lọc khi đổi trang, giới hạn page size và tính tổng sau phân quyền. |
| UI-04 / B | Tạo, xem, sửa, hủy theo UC | Người dùng thao tác theo trạng thái và quyền; hiển thị căn cứ/bản trước-sau/lý do; xác nhận thao tác không thể hoàn tác; lỗi giữ trường hợp hợp lệ, xung đột yêu cầu tải lại. |
| UI-05 / ĐX | Xóa mềm và khôi phục danh mục | Người có quyền lưu trữ/khôi phục danh mục: kiểm tra tham chiếu, quyền và trùng mã; ẩn mục lưu trữ khỏi lựa chọn mới; không xóa lịch sử hoặc đảo quyết định. |
| UI-06 / B | Thông báo và trạng thái | Khi có kết quả/lỗi/việc chờ: phân biệt loading, empty, error, pending approval và success; thông báo đúng người, nêu bước tiếp theo; mở thông báo phải kiểm tra lại quyền. |
| UI-07 / PT | Responsive và khả năng tiếp cận | Khi dùng màn hình nhỏ/bàn phím: menu, biểu mẫu, bảng vẫn thao tác được; có nhãn, tương phản và lỗi gắn trường; phải kiểm thử thực tế, không suy ra đạt từ thiết kế. |
| UI-08 / ĐX | Nhập / xuất hàng loạt | HR nhập/xuất dữ liệu: kiểm tra mẫu, dòng trùng, dữ liệu sai và quyền từng dòng; xem trước/xác nhận/trả lỗi theo dòng; xuất theo bộ lọc, che trường và kiểm tra quyền khi tải. Chỉ cho phép nhập một phần sau khi quy tắc xử lý đã được duyệt. |
| UI-09 / B | Tải lên / tải xuống tài liệu | Khi tải tệp: xác minh quyền và phiên bản lúc lưu/mở, kiểm tra loại/dung lượng theo cấu hình; không công khai URL tệp hoặc thay bản đã ký. |
| UI-10 / B | Theo dõi job | Sau khi gửi tác vụ nền: tra bằng job ID, hiển thị chờ/đang chạy/hoàn tất/thất bại/hết hiệu lực; chỉ retry lỗi tạm thời khi đúng quyền và không nhân đôi hiệu ứng. |
| UI-11 / ĐX | Tra cứu audit log | Người có thẩm quyền lọc lịch sử theo hồ sơ/hành động/thời gian; chỉ hiển thị thay đổi đã che dữ liệu; màn hình tra cứu không thay nghĩa vụ lưu vết. |

Áp dụng [SRS §8.2](SPECIFICATION.md), [API 2.0.0](API.md) và [Contract](CONTRACT.md) cho dữ liệu, phân quyền, lỗi và tích hợp. Chức năng ĐX phải được duyệt riêng.

# 5. Ca sử dụng mở rộng — đề xuất chờ duyệt

## EXT-01 — HR quản trị tổ chức và danh mục

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-01 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Chuyên viên nhân sự / quản trị danh mục |
| Điều kiện bắt đầu | Cần tạo hoặc cập nhật cơ cấu/danh mục. |
| Kết quả mong đợi / giới hạn | Không công bố danh mục gây vòng lặp hoặc làm hỏng tham chiếu. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chuyên viên nhân sự / quản trị danh mục | Tạo phiên bản sơ đồ tổ chức, chức danh hoặc loại nghỉ. |
| 2 | Hệ thống / người có thẩm quyền | Kiểm tra vòng quan hệ quản lý và tham chiếu đang sử dụng. |
| 3 | Hệ thống / người có thẩm quyền | Chỉ công bố phiên bản sau khi vượt kiểm tra và được duyệt theo quy định. |

## EXT-02 — Nhân viên tự phục vụ cập nhật hồ sơ

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-02 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Nhân viên; HR xét duyệt |
| Điều kiện bắt đầu | Nhân viên đề nghị sửa thông tin liên hệ. |
| Kết quả mong đợi / giới hạn | Nhân viên không tự sửa trường nhạy cảm hoặc dữ liệu HR ngoài quyền. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Nhân viên; HR xét duyệt | Nhân viên gửi đề nghị sửa liên hệ kèm bằng chứng cần thiết. |
| 2 | Hệ thống / người có thẩm quyền | Hệ thống lưu đề nghị riêng, không ghi đè ngay hồ sơ đang dùng. |
| 3 | Hệ thống / người có thẩm quyền | HR xem xét; nếu duyệt thì cập nhật bản mới và lưu lịch sử, nếu từ chối thì giữ bản hiện hành. |

## EXT-03 — HR quản lý vòng đời mở rộng

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-03 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Chuyên viên nhân sự |
| Điều kiện bắt đầu | Cần lập kế hoạch thử việc hoặc tái tiếp nhận. |
| Kết quả mong đợi / giới hạn | Không xóa hoặc thay thế lịch sử nhân viên cũ. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chuyên viên nhân sự | HR lập mốc thử việc/tái tiếp nhận và liên kết hồ sơ cũ. |
| 2 | Hệ thống / người có thẩm quyền | Hệ thống kiểm tra lịch sử, trạng thái và xung đột hồ sơ. |
| 3 | Hệ thống / người có thẩm quyền | Người có thẩm quyền xác nhận; tái tiếp nhận không tự khôi phục tài khoản/quyền cũ. |

## EXT-04 — Người duyệt quản lý ủy quyền

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-04 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Người duyệt / quản trị được phép |
| Điều kiện bắt đầu | Người duyệt vắng mặt hoặc cần người thay thế có thời hạn. |
| Kết quả mong đợi / giới hạn | Không mở quyền rộng hơn phạm vi hoặc thời hạn đã duyệt. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người duyệt / quản trị được phép | Người có quyền thiết lập người thay thế, phạm vi và khoảng thời gian ủy quyền. |
| 2 | Hệ thống | Trước mỗi quyết định, kiểm tra lại phạm vi, loại hành động và thời hạn ủy quyền. |
| 3 | Hệ thống / người có thẩm quyền | Khi hết hạn, ủy quyền tự kết thúc; mọi quyết định lưu người thực tế thực hiện và căn cứ ủy quyền. |

## EXT-05 — Người dùng cấu hình thông báo

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-05 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Người dùng |
| Điều kiện bắt đầu | Người dùng muốn đổi kênh hoặc tần suất nhắc. |
| Kết quả mong đợi / giới hạn | Cấu hình thông báo không làm lộ thông tin riêng tư. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người dùng | Người dùng chọn kênh, tần suất và loại thông báo được phép. |
| 2 | Hệ thống / người có thẩm quyền | Hệ thống kiểm tra kênh và quyền sử dụng; không chuyển nội dung nhạy cảm ra kênh ngoài. |
| 3 | Hệ thống / người có thẩm quyền | Ghi nhận kết quả gửi; lỗi gửi có trạng thái và hướng xử lý/thử lại phù hợp. |

## EXT-06 — HR lập báo cáo định kỳ

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-06 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Chuyên viên nhân sự được cấp quyền |
| Điều kiện bắt đầu | HR tạo báo cáo và lịch gửi. |
| Kết quả mong đợi / giới hạn | Không gửi dữ liệu ngoài phạm vi của người nhận; lịch báo cáo không tạo quyền mới. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Chuyên viên nhân sự được cấp quyền | HR chọn chỉ tiêu, bộ lọc, kỳ dữ liệu và lịch thực hiện. |
| 2 | Hệ thống / người có thẩm quyền | Hệ thống áp dụng phân quyền và che trường theo từng người nhận tại thời điểm tạo/xuất. |
| 3 | Hệ thống / người có thẩm quyền | Tạo báo cáo hoặc thông báo lỗi; lưu lịch chạy và người nhận theo quyền. |

## EXT-07 — Người quản trị AI theo dõi model

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-07 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Người quản trị AI được ủy quyền |
| Điều kiện bắt đầu | Cần kiểm tra phiên bản, sai lệch hoặc yêu cầu chuyển phiên bản. |
| Kết quả mong đợi / giới hạn | Không bỏ qua gate AI hoặc tự truy cập dữ liệu nguồn. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Người quản trị AI được ủy quyền | Người quản trị xem phiên bản, checksum, chỉ số và cảnh báo sai lệch đã được phép. |
| 2 | Hệ thống / người có thẩm quyền | Gửi đề nghị chuyển model/checkpoint kèm bằng chứng và phiên bản mục tiêu. |
| 3 | Hệ thống / người có thẩm quyền | Chỉ chuyển sau khi đáp ứng các cổng G0–G4 và được phê duyệt; không mở quyền xem dữ liệu gốc trái phép. |

## EXT-08 — Vận hành quản trị tích hợp

| Thuộc tính | Nội dung |
| --- | --- |
| ID Use Case | EXT-08 |
| Mức áp dụng | ĐX — đề xuất chờ duyệt |
| Tác nhân | Vận hành hệ thống / người được ủy quyền |
| Điều kiện bắt đầu | Có lỗi hoặc sự kiện liên module cần đối soát. |
| Kết quả mong đợi / giới hạn | Không thay thế xác nhận của hệ thống nhận hoặc tạo hiệu ứng trùng. |

### Luồng sự kiện dự kiến (chỉ sau khi được duyệt)

| Bước | Tác nhân | Mô tả sự kiện |
| --- | --- | --- |
| 1 | Vận hành hệ thống / người được ủy quyền | Tra cứu mã sự kiện, module gửi/nhận, phiên bản và trạng thái xác nhận. |
| 2 | Vận hành | Phân loại lỗi. Chỉ thử lại lỗi tạm thời, giữ `event_id` và bộ khóa chống trùng theo [Contract §2.2, §4](CONTRACT.md). |
| 3 | Hệ thống / người có thẩm quyền | Chỉ ghi thành công khi bên nhận xác nhận; lưu lịch sử thử lại và kết quả. |

# 6. Quy tắc nghiệp vụ chung và tích hợp

| Mã quy tắc | Nội dung |
| --- | --- |
| BR-01 — Phân quyền | Server kiểm tra xác thực, trạng thái module, quyền thao tác, đơn vị, bản ghi và trường nhạy cảm cho giao diện, URL trực tiếp, tải tệp, xuất dữ liệu và job nền. Không coi ẩn menu là kiểm soát truy cập. |
| BR-02 — Kiểm tra dữ liệu | Mọi đầu vào được kiểm tra phía máy chủ; chỉ nhận trường cho phép, kiểm tra khóa nghiệp vụ, tham chiếu và phiên bản trước khi ghi. |
| BR-03 — Chống xử lý trùng | Cùng mã yêu cầu/idempotency key và cùng payload không tạo hiệu ứng lần hai; cùng key nhưng payload khác phải bị từ chối (409), không ghi đè. |
| BR-04 — Lịch sử và phiên bản | Lưu người thao tác, thời điểm, lý do, trạng thái trước/sau và liên kết bản gốc khi thay đổi, hủy hoặc điều chỉnh. Không ghi đè hợp đồng đã ký hoặc hard-delete lịch sử nghỉ việc. |
| BR-05 — Phê duyệt theo từng luồng | Chỉ yêu cầu người duyệt tại bước và phạm vi đã xác định trong từng UC/contract được duyệt. Không diễn giải thành mọi thay đổi quan trọng đều cần một quy trình duyệt mới. |
| BR-06 — Tích hợp liên module | Sự kiện có mã nguồn, mã yêu cầu và phiên bản; bên nhận chống trùng. Planning nhận mốc hiệu lực/khả dụng; Timesheets/Project nhận metadata được phép; Documents/Sign trao đổi tham chiếu và phiên bản tệp. |
| BR-07 — Job nền | Job có mã theo dõi và trạng thái chờ/đang chạy/hoàn tất/thất bại/hết hiệu lực; retry an toàn, không phát sinh hiệu ứng trùng. Không báo thành công toàn bộ khi hệ thống nhận chưa xác nhận. |
| BR-08 — AI | Model phải do nhóm tự huấn luyện/fine-tune và vận hành nội bộ. Kết quả chỉ là đề xuất; phải có snapshot/version/evidence và xác nhận của người có quyền trước khi áp dụng. |
| BR-09 — Consent và dữ liệu | Chỉ xử lý dữ liệu đúng mục đích và consent. UC-07 chỉ dùng lịch sử tương tác khi có consent; thiếu dữ liệu tương tác không đồng nghĩa thiếu kỹ năng hoặc sở thích. |
| BR-10 — Giới hạn chính sách | Chính sách về giấy tờ, cấp duyệt, hợp đồng giao nhau, tính phép, hủy nghỉ, đóng bàn giao, trường nhạy cảm và retention phải được chủ nghiệp vụ xác nhận; tài liệu không tự tạo chính sách mặc định. |
| BR-11 — Giao dịch | Khóa hoặc kiểm tra phiên bản trước khi ghi. Ghi dữ liệu, lịch sử và bản ghi chờ tích hợp trong cùng giao dịch; lỗi thì rollback, chỉ phát tác động bên ngoài sau commit. |

## 6.1. Các nội dung cần xác nhận trước triển khai

| Nhóm | Nội dung còn cần xác nhận |
| --- | --- |
| Onboarding | Danh mục giấy tờ bắt buộc, cấp xác nhận tiếp nhận, mốc kích hoạt và ranh giới cấp tài khoản. |
| Movement | Loại biến động, ngày hiệu lực hồi tố/tương lai, cấp duyệt, cách xử lý xung đột và đồng bộ Planning. |
| Contract | Loại hợp đồng, mẫu/điều khoản được phép, chính sách phát hiện giao nhau, quy trình ký và thời hạn lưu. |
| Leave | Loại nghỉ, cách tính số dư/điều kiện, múi giờ, quy trình hủy nghỉ và đối soát ca đã công bố. |
| Offboarding | Điều kiện đóng hồ sơ, danh mục tài sản/công việc, mốc thu hồi quyền và thời hạn giữ hồ sơ. |
| AI-06/07 | Mục đích/consent, nguồn và nhãn dữ liệu, cutoff, taxonomy/catalog version, ngưỡng G0–G4 và người xác nhận kết quả. |
| ERP.Core | Phiên, CSRF, quyền module, cấp/thu hồi quyền và audit cần đối chiếu mã nguồn/config/test thật. |
| EXT | Chủ nghiệp vụ phê duyệt từng đề xuất EXT trước khi chuyển thành phạm vi bắt buộc. |
