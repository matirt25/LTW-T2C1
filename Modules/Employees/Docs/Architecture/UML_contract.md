# UML Contract — Employees

**Bản nháp — chưa duyệt.** Quy ước để vẽ và rà soát sơ đồ Use Case của module Employees. Đối chiếu [yêu cầu gốc](../../REQUIREMENTS.md), [đặc tả §1–5](SPECIFICATION.md) và [hợp đồng tích hợp §2–4](CONTRACT.md). [Các ảnh hiện có](use_case.md) là hình tham khảo, không thay thế đặc tả.

## 1. Tệp và mã sơ đồ

Tệp nguồn chỉnh sửa: [Employees.drawio](image/Employees.drawio). Mở bằng draw.io Desktop hoặc File → Open from → Device trên diagrams.net. Bản này dùng association để thể hiện mục tiêu của từng vai trò; không bắt buộc dùng `«include»` hay `«extend»`. Dùng 15 trang theo bảng dưới: 8 sơ đồ Use Case (UCD-00…07) và 7 sơ đồ Activity (AD-01…07). `UCD-00` là trang tổng quan, tương ứng ảnh ghi “UC-0”, không phải ca nghiệp vụ thứ tám. Ảnh UCD: `image.png` (tổng quan), `image-1.png`…`image-7.png`; ảnh Activity: `AD-01.png`…`AD-07.png`.

- Đặt tên trang `UCD-XX — Tên luồng`. Trên tổng quan, mỗi ellipse ghi `UC-XX` và mục tiêu dạng động từ + đối tượng. Trên trang chi tiết, giữ mã cha ở tiêu đề; chỉ tách mục tiêu có ý nghĩa với Actor, dùng `UC-XX.nn`, ví dụ `UC-04.01 — Gửi đơn nghỉ`. Số con không chỉ thứ tự chạy và không tự tạo quan hệ UML.
- Ghi chú truy vết trên từng trang chi tiết: `UC-XX → HR-FR-XX → HR-MF-XX → RQ → HR-AC-XX`. Thay `XX` bằng số ca cha; dùng `HR-RQ-CORE-01`…`05` tương ứng UC-01…05, `HR-AI-01-RQ-01…10` cho UC-06 và `HR-AI-02-RQ-01…10` cho UC-07. Ca con tham chiếu mã cha và RQ áp dụng, không đặt mã yêu cầu mới.

## 2. Ký pháp UML

| Thành phần | Cách vẽ và đọc |
|---|---|
| Biên và Actor | Vẽ một khung **Employees** bao quanh các ca sử dụng. Đặt vai trò người dùng và hệ thống tích hợp trực tiếp bên ngoài khung. Không biến bảng dữ liệu, job, model hay bước kiểm tra nội bộ thành Actor. |
| Association | Nét liền **không mũi tên** nối Actor với ca mà họ tham gia; không biểu thị chiều gửi dữ liệu hay cấp quyền. |
| `«include»` | Nét đứt, mũi tên mở từ ca gọi **đến ca được bao gồm** khi hành vi dùng chung là bắt buộc tại điểm gọi. Không dùng để nối bước trước với bước sau. |
| `«extend»` | Nét đứt, mũi tên mở từ ca mở rộng **về ca cơ sở**. Ghi `[điều kiện]` và điểm mở rộng trong ca cơ sở; ca cơ sở phải hoàn chỉnh khi không mở rộng. |
| Generalization | Nét liền, tam giác rỗng hướng từ Actor/ca chuyên biệt về Actor/ca tổng quát cùng loại. Chỉ dùng khi vai trò hoặc hành vi con thay thế được cha, không suy từ cấp bậc quản lý. |

Đưa thứ tự, nhánh và luồng song song sang **Activity**; thông điệp, xác nhận và thử lại sang **Sequence**; vòng đời, điều kiện chuyển trạng thái và mốc hiệu lực sang **State Machine**. Trên Use Case chỉ ghi ràng buộc ngắn cạnh ca liên quan.

## 3. Nội dung các trang

| Trang / ca | Actor chính và bên phối hợp | Ràng buộc cần thể hiện |
|---|---|---|
| UCD-00 — Tổng quan | Vai trò người dùng của bảy ca; hệ thống ngoài đặt ở trang chi tiết | Chỉ vẽ UC-01…07, không nối thành chuỗi thời gian. HR đối soát là vai trò chuyên biệt tại UC-04; người nhận bàn giao được tách riêng tại UC-05. |
| UCD-01 / UC-01 — Tiếp nhận nhân viên | HR, quản lý | Đủ hồ sơ mới trình. Duyệt sớm giữ `pending_onboarding` + giai đoạn `approved`; đúng `start_date` mới chuyển `active` và gửi yêu cầu cấp quyền, không tự cấp tài khoản. |
| UCD-02 / UC-02 — Điều chuyển hoặc thay đổi công việc | HR, quản lý; bên nhận thay đổi tổ chức theo CONTRACT §2.4 | So sánh trước/sau, chặn chồng lấn. Chỉ áp dụng bản đã duyệt và phát sự kiện tại `effective_date`; không đổi quyền, phạm vi quản lý hay báo cáo sớm. |
| UCD-03 / UC-03 — Lập và gia hạn hợp đồng | HR, người duyệt; Documents / Sign | Kiểm tra khoảng hiệu lực, tách duyệt, ký và hiệu lực. Giữ phiên bản đã ký; thiếu xác nhận thì chờ đối soát. |
| UCD-04 / UC-04 — Xin nghỉ, duyệt nghỉ và cập nhật khả dụng | Nhân viên, quản lý/người duyệt, HR đối soát; Planning | Đơn chờ duyệt hoặc đang hủy giữ `approver_id` gốc nếu người duyệt còn `active`, cùng công ty và đủ quyền. Nếu không, giữ mã cũ và lý do chờ HR chỉ định lại. Đối soát số dư và lịch; không xóa ca đã công bố. |
| UCD-05 / UC-05 — Nghỉ việc và bàn giao | HR, quản lý, người nhận bàn giao | Yêu cầu thu hồi quyền đúng mốc đã duyệt dù còn nợ tài sản. Kiểm tra kết quả, xử lý lại khi lỗi; chỉ đóng khi đủ điều kiện, giữ lịch sử. Cơ chế xác nhận với Core/tài sản còn cần chốt. |
| UCD-06 / UC-06 — Trích và chuẩn hóa kỹ năng | Chủ hồ sơ hoặc chuyên viên được phép tại UC-01/02 | Cần đồng ý hợp lệ (consent), nguồn được phép và model nội bộ qua G2. Đề xuất kèm bằng chứng, độ tin cậy; kiểm tra lại quyền và phiên bản, chỉ ghi kỹ năng được xác nhận. |
| UCD-07 / UC-07 — Gợi ý đào tạo | Chủ hồ sơ hoặc chuyên viên được phép tại UC-02 | Dùng kỹ năng đã xác nhận, mục tiêu tự chọn và dữ liệu được phép. Không bắt buộc UC-06. Gợi ý tối đa 5 khóa kèm lý do, có thể không có kết quả; không tự ghi danh. |

**Điểm cần đối chiếu:** UC-02 trong SPECIFICATION §3 nêu thông báo Planning, còn CONTRACT §2.4 nêu Timesheets / Project cho thay đổi tổ chức. Phân biệt theo loại thông điệp; ghi chú đích cần xác nhận nếu chưa rõ, không tự đồng nhất các bên nhận.

## 4. Checklist review

- [ ] Đủ 15 trang: mỗi UCD có Actor, `«include»`/`«extend»` khi cần và mỗi luồng có Activity kèm điều kiện rẽ nhánh; ca con truy được về FR/MF/RQ/AC và Actor của ca cha.
- [ ] Actor ngoài biên, đường nối đúng loại và chiều; mỗi `«extend»` có điều kiện và điểm mở rộng. Không dùng `«include»` để phân rã trang hay mô tả trình tự.
- [ ] Ghi rõ tiền điều kiện module bật, phiên hợp lệ, quyền và phạm vi dữ liệu; đối chiếu cả luồng từ chối, lỗi tích hợp và trường hợp chưa có xác nhận.
- [ ] Kiểm tra mốc kích hoạt, điều chuyển, ký, duyệt nghỉ và thu hồi quyền theo bảng; không nhầm yêu cầu đã gửi với kết quả thành công.
- [ ] Không cần phối màu, chỉ cần 2 màu đen trắng
- [ ] Hai ca AI dùng model nội bộ, tôn trọng quyền sử dụng dữ liệu và lựa chọn của người dùng; không tự quyết định nhân sự hoặc coi sơ đồ là bằng chứng đạt G0–G4.


## 5. Activity — trình tự và rẽ nhánh

Mỗi Activity Diagram mô tả bước thực hiện (hình chữ nhật bo góc), phê duyệt/kiểm tra (hình thoi), điều kiện trên nhánh (`[Có]`/`[Không]` hoặc lý do cụ thể), điểm bắt đầu/kết thúc và đường quay lại bước sửa/chờ. Ghi chú ngắn chỉ xuất hiện tại mốc dễ hiểu sai (ví dụ: chờ `start_date`, chờ ký, không xóa ca công bố, chờ đến mốc hiệu lực). Không lặp lại mô tả Use Case trong sơ đồ.

| Trang | Trình tự chính và nhánh đáng chú ý |
|---|---|
| AD-01 | Trùng định danh → sửa/đối chiếu; thiếu giấy tờ → bổ sung; từ chối → lý do; chưa tới `start_date` → chờ; thiếu xác nhận cấp quyền → đối soát |
| AD-02 | Chồng lấn → sửa; hồi tố → đối soát; từ chối → giữ bản cũ; hủy hợp lệ → kết thúc; chưa hiệu lực → chờ; đủ ngày → áp dụng và gửi Planning |
| AD-03 | Gia hạn → chọn bản gốc; mốc sai/giao nhau → sửa; từ chối → lý do; thiếu ký → chờ; chưa hiệu lực → chờ; đủ xác nhận và ngày → ghi hiệu lực |
| AD-04 | Thiếu phép/trùng → sửa đơn; giao ca công bố → cảnh báo không xóa ca; mất quyền người duyệt → HR chỉ định lại; từ chối → lý do; hủy đã duyệt → đối soát, hoàn phép một lần |
| AD-05 | Bàn giao thiếu → xử lý tồn; tới mốc thu hồi bất kể còn nợ; chưa xác nhận thu hồi → đối soát/thử lại; chưa đủ điều kiện đóng → xử lý mục tồn |
| AD-06 | Thiếu đồng ý → dừng; lỗi AI → giữ hồ sơ; thiếu căn cứ → không đề xuất; nguồn/quyền hết hiệu lực → không công bố; từ chối đề xuất → không ghi kỹ năng |
| AD-07 | Thiếu quyền/đồng ý/kỹ năng → dừng hoặc bổ sung; không khóa phù hợp → báo không có kết quả; nguồn/quyền hết hiệu lực → không công bố; phản hồi → lưu lựa chọn/từ chối, không tự ghi danh |
