## 1. use case
1. **UC-01 Tiếp nhận nhân viên mới**

@startuml
left to right direction
skinparam packageStyle rectangle

actor "Chuyên viên nhân sự" as HR
actor "Quản lý / Người duyệt" as MGR

rectangle "UC-01: Tiếp nhận nhân viên mới" {
  usecase "Tạo hồ sơ và kiểm tra mã trùng" as S1
  usecase "Ghi thông tin làm việc\nvà ngày bắt đầu" as S2
  usecase "Thu thập hồ sơ bắt buộc\ntheo danh mục" as S3
  usecase "Trình xác nhận tiếp nhận" as S4
  usecase "Kích hoạt hồ sơ và\nbàn giao cấp quyền" as S5

  usecase "Giữ trạng thái\nChờ tiếp nhận" as E1
  usecase "Đối chiếu trước khi tạo\n(Trùng định danh)" as E2

  usecase "UC-01: Tiếp nhận nhân viên mới" as UC01
}

HR --> UC01
MGR --> S4

UC01 ..> S1 : <<include>>
UC01 ..> S2 : <<include>>
UC01 ..> S3 : <<include>>
UC01 ..> S4 : <<include>>
UC01 ..> S5 : <<include>>

E1 .> S3 : <<extend>>\n[Thiếu hồ sơ]
E2 .> S1 : <<extend>>\n[Trùng định danh]
@enduml

2. **UC-02 — Điều chuyển / Thay đổi hồ sơ công việc**

@startuml
left to right direction
skinparam packageStyle rectangle

actor "Chuyên viên nhân sự" as HR
actor "Quản lý / Người duyệt" as MGR

rectangle "UC-02: Điều chuyển / Thay đổi hồ sơ" {
  usecase "Tạo quyết định điều chuyển\nvà ngày hiệu lực" as S1
  usecase "Duyệt thay đổi cơ cấu\ntheo thẩm quyền" as S2
  usecase "Lưu lịch sử phân công\ntrước / sau" as S3
  usecase "Cập nhật cơ cấu và quyền\ntheo ngày hiệu lực" as S4

  usecase "UC-02: Điều chuyển /\nThay đổi hồ sơ công việc" as UC02
}

HR --> UC02
MGR --> S2

UC02 ..> S1 : <<include>>
UC02 ..> S2 : <<include>>
UC02 ..> S3 : <<include>>
UC02 ..> S4 : <<include>>
@enduml

3. **UC-03 — Lập và gia hạn hợp đồng lao động**

@startuml
left to right direction
skinparam packageStyle rectangle

actor "Chuyên viên nhân sự" as HR
actor "Quản lý / Người duyệt" as MGR

rectangle "UC-03: Lập và gia hạn hợp đồng" {
  usecase "Chọn ký mới hoặc gia hạn\ntừ bản gốc" as S1
  usecase "Nhập thời hạn và điều khoản\ntheo mẫu được phép" as S2
  usecase "Kiểm tra mốc ngày &\nphát hiện giao nhau" as S3
  usecase "Trình duyệt và chuyển ký" as S4
  usecase "Lưu phiên bản, tham chiếu tài liệu,\nkết quả ký & lịch hiệu lực" as S5
  usecase "Nhắc thời hạn theo cấu hình" as S6

  usecase "UC-03: Lập và gia hạn\nhợp đồng lao động" as UC03
}

HR --> UC03
MGR --> S4

UC03 ..> S1 : <<include>>
UC03 ..> S2 : <<include>>
UC03 ..> S3 : <<include>>
UC03 ..> S4 : <<include>>
UC03 ..> S5 : <<include>>
S6 .> S5 : <<extend>>
@enduml

4. **UC-04 — Duyệt nghỉ phép và cập nhật khả dụng**

@startuml
left to right direction
skinparam packageStyle rectangle

actor "Nhân viên" as EMP
actor "Chuyên viên nhân sự" as HR
actor "Quản lý / Người duyệt" as MGR

rectangle "UC-04: Duyệt nghỉ phép & cập nhật khả dụng" {
  usecase "Gửi yêu cầu nghỉ phép" as S1
  usecase "Kiểm tra điều kiện\nvà duyệt yêu cầu" as S2
  usecase "Phản ánh khoảng nghỉ\ntrên lịch nguồn lực" as S3

  usecase "Từ chối có lý do\n(Không đủ điều kiện)" as E1
  usecase "Đối soát lịch trước khi thay đổi\n(Hủy nghỉ đã duyệt)" as E2

  usecase "UC-04: Duyệt nghỉ phép\nvà cập nhật khả dụng" as UC04
}

EMP --> S1
HR --> UC04
MGR --> S2

UC04 ..> S1 : <<include>>
UC04 ..> S2 : <<include>>
UC04 ..> S3 : <<include>>

E1 .> S2 : <<extend>>\n[Không đủ điều kiện]
E2 .> S3 : <<extend>>\n[Hủy nghỉ đã duyệt]
@enduml

5. **Thực hiện nghỉ việc và bàn giao**

@startuml
left to right direction
skinparam packageStyle rectangle

actor "Chuyên viên nhân sự" as HR
actor "Quản lý / Người duyệt" as MGR

rectangle "UC-05: Thực hiện nghỉ việc và bàn giao" {
  usecase "Mở hồ sơ nghỉ việc\n(Có quyết định & ngày kết thúc)" as S1
  usecase "Thực hiện và tiếp nhận\nbàn giao công việc" as S2
  usecase "Chốt trạng thái nghỉ việc\nvà giữ nguyên lịch sử" as S3

  usecase "UC-05: Nghỉ việc và bàn giao" as UC05
}

HR --> UC05
MGR --> S2

UC05 ..> S1 : <<include>>
UC05 ..> S2 : <<include>>
UC05 ..> S3 : <<include>>
@enduml

6. **UC-06 — Trích và chuẩn hóa kỹ năng từ hồ sơ có consent**

@startuml
left to right direction
skinparam packageStyle rectangle

actor "Nhân viên" as EMP
actor "Chuyên viên nhân sự/đào tạo\nđược ủy quyền" as AUTH

rectangle "UC-06: Trích và chuẩn hóa kỹ năng (AI)" {
  usecase "Xác minh quyền & consent,\nchốt snapshot hồ sơ" as S1
  usecase "Tạo job bất đồng bộ\nvới idempotency key" as S2
  usecase "Chạy model NER / Entity Linker\n(trả span, canonical_id, confidence)" as S3
  usecase "Hiển thị bằng chứng và\nmức độ chắc chắn" as S4
  usecase "Xác nhận / Sửa / Từ chối\nđề xuất kỹ năng" as S5

  usecase "Trả trạng thái abstained\n(Thiếu căn cứ)" as E1
  usecase "Đánh dấu expired\n(Nguồn/quyền thay đổi)" as E2
  usecase "Ghi nhận job failed\n(Model timeout/down/OOM)" as E3

  usecase "UC-06: Trích & chuẩn hóa\nkỹ năng từ hồ sơ" as UC06
}

EMP --> UC06
EMP --> S5
AUTH --> UC06

UC06 ..> S1 : <<include>>
UC06 ..> S2 : <<include>>
UC06 ..> S3 : <<include>>
UC06 ..> S4 : <<include>>
UC06 ..> S5 : <<include>>

E1 .> S3 : <<extend>>
E2 .> S1 : <<extend>>
E3 .> S3 : <<extend>>
@enduml

7. **UC-07 — Gợi ý đào tạo theo kỹ năng còn thiếu**

@startuml
left to right direction
skinparam packageStyle rectangle

actor "Nhân viên" as EMP
actor "Chuyên viên nhân sự/đào tạo\nđược ủy quyền" as AUTH

rectangle "UC-07: Gợi ý đào tạo (AI)" {
  usecase "Chốt snapshot kỹ năng đã xác nhận,\nmục tiêu tự chọn & khóa học" as S1
  usecase "Kiểm tra schema & tính feature\ntại cutoff" as S2
  usecase "Tạo job gợi ý với idempotency key" as S3
  usecase "Chạy hybrid skill-gap &\nuser-course recommender" as S4
  usecase "Tạo đề nghị Top-5 khóa học,\nprerequisite & lý do phù hợp" as S5
  usecase "So sánh, sửa, chấp nhận hoặc\ntừ chối có lý do" as S6
  usecase "Lưu quyết định & đưa feedback\nvào review dữ liệu" as S7

  usecase "Trả abstained\n(Không đủ chắc chắn)" as E1
  usecase "Đánh dấu expired\n(Thu hồi quyền/đổi nguồn)" as E2
  usecase "Ghi nhận job failed\n(Model timeout/down/OOM)" as E3

  usecase "UC-07: Gợi ý đào tạo theo\nkỹ năng còn thiếu" as UC07
}

EMP --> UC07
EMP --> S6
AUTH --> UC07

UC07 ..> S1 : <<include>>
UC07 ..> S2 : <<include>>
UC07 ..> S3 : <<include>>
UC07 ..> S4 : <<include>>
UC07 ..> S5 : <<include>>
UC07 ..> S6 : <<include>>
UC07 ..> S7 : <<include>>

E1 .> S4 : <<extend>>
E2 .> S1 : <<extend>>
E3 .> S4 : <<extend>>
@enduml

## 2. Đặc tả
