# DEVELOPMENT_STANDARDS — Employees

**Phạm vi:** `Modules/Employees/`, bao gồm PHP/Laravel và Python AI.

Đây là **Source of Truth cho các tiêu chuẩn phát triển** của module Employees. [CONTRIBUTING.md](CONTRIBUTING.md) hướng dẫn thao tác; [GLOSSARY.md](GLOSSARY.md) thống nhất thuật ngữ; [AGENTS.md](AGENTS.md) quy định quyền và quy trình dành cho agent.

Các quy định dưới đây là tiêu chuẩn phải đáp ứng, không phải bằng chứng rằng code, test, CI, cấu hình GitHub hoặc model AI đã được triển khai.

## Coding Standard

### Nguyên tắc chung

- Ưu tiên code rõ ràng, dễ review, kiểm thử và debug. Không viết nhiều tác vụ hoặc biểu thức lồng nhau khó đọc trên một dòng.
- Tên biến, hàm, class và file phải diễn đạt nghiệp vụ. Tránh viết tắt mơ hồ, ngoại trừ biến vòng lặp trong phạm vi nhỏ.
- Mỗi hàm thực hiện một nhiệm vụ; tách service/helper khi logic dài hoặc cần kiểm thử độc lập.
- Không tạo abstraction, interface, factory hoặc dependency nếu chưa có nhu cầu thực tế. Không sao chép nghiệp vụ giữa các controller.
- Không hardcode URL, secret, tên module, hạn mức hoặc feature flag; dùng cấu hình và xử lý trường hợp thiếu cấu hình.
- Không trộn thay đổi định dạng diện rộng với thay đổi nghiệp vụ.
- Chỉ viết code trong `Modules/Employees/`. Không ghi đè thay đổi của người khác.

### PHP / Laravel

- Tuân thủ PSR-12 và khai báo kiểu PHP 8.3. Dùng `declare(strict_types=1)` khi đã thống nhất cho file mới. Khai báo kiểu tham số, giá trị trả về và docblock khi kiểu phức tạp.
- PSR-4: `Modules\Employees\App\...` tương ứng `App/...`. Class dùng PascalCase; method và biến dùng camelCase; hằng dùng UPPER_SNAKE_CASE; bảng dùng snake_case số nhiều với tiền tố `hr_`.
- Sắp xếp import theo nhóm và alphabet; bỏ import thừa, tránh wildcard không có lý do.
- Comment giải thích **vì sao** đối với quy tắc nghiệp vụ phức tạp, invariant hoặc cảnh báo bảo mật. Dùng `@param`, `@return`, `@throws` khi cần.

| Thành phần | Trách nhiệm |
|---|---|
| Controller | Nhận request, gọi Request/Service, trả response; không chứa truy vấn phức tạp, transaction hoặc gọi mạng trực tiếp |
| Form Request | Whitelist trường, validation rõ ràng; không mass assign `$request->all()` |
| Policy | Quyết định quyền theo hành động, bản ghi và trường; không tin quyền hoặc đơn vị do client khai |
| Service | Điều phối transaction, idempotency, kiểm tra phiên bản, audit; nhận DTO hoặc giá trị đã validate; trả kết quả hoặc ném exception nghiệp vụ |
| Model | Khai báo quan hệ, cast, scope và accessor hợp lý; không chứa quyết định phê duyệt hoặc gọi dịch vụ ngoài trong accessor |

- Kiểm tra `module.active` và permission hiện có.
- Dùng `DB::transaction`, ràng buộc unique và kiểm tra phiên bản. Chỉ phát job/event có tác động bên ngoài sau commit bằng cơ chế phù hợp.
- Ưu tiên Schema Builder và Eloquent/Query Builder. Tránh SQL phụ thuộc driver, ENUM đặc thù; đặt tên index và khóa ngoại ngắn gọn.
- Không sửa migration đã chạy production. Tạo migration tiếp theo theo quy trình duyệt.
- Tránh N+1 bằng `with`/`load`, chỉ chọn cột cần thiết, giới hạn phân trang và không tải toàn bảng lớn vào bộ nhớ.
- Không lạm dụng `eval`/`exec`, không nuốt exception, không trả thành công khi chưa được bên nhận xác nhận.

Đối chiếu [kiến trúc](Docs/Architecture/ARCHITECTURE.md), [cấu trúc](Docs/Architecture/PROJECT_STRUCTURE.md) và [contract](Docs/Architecture/CONTRACT.md).

### Python / AI

- Tuân thủ PEP 8, type hints cho hàm public, dataclass/schema rõ ràng. Biến, hàm, module dùng snake_case; class dùng PascalCase.
- Tách trách nhiệm `training/`, `evaluation/`, `inference/`; không trộn serving với script thí nghiệm. Lưu seed, config và phiên bản để tái lập.
- Không hardcode đường dẫn dataset/model tuyệt đối. Không commit dữ liệu thật hoặc checkpoint; kiểm tra quy tắc loại trừ của `AI/.gitignore`.
- Validate input/output, xử lý `abstain` hoặc `unknown` thay vì đoán. Không log CV hoặc PII.
- Kiểm thử bằng fixture tổng hợp; không lấy output model làm nhãn.
- Tuân thủ mục 13 của [REQUIREMENTS.md](REQUIREMENTS.md). Không thay model nội bộ bằng API bên thứ ba, validator hoặc fixture.

## Git Workflow

### Repository và an toàn

- Repository làm việc: `https://github.com/matirt25/LTW-T2C1.git` hoặc SSH tương đương.
- **Tuyệt đối không push tới `ChienNguyensrdn/project-php-hk1-2026` dưới bất kỳ hình thức nào**, kể cả qua alias, SSH hoặc remote khác.
- Thành viên commit trên fork; **chỉ Leader được ghi/tích hợp vào repo gốc ERP.Core**. Quyền Leader không tạo ngoại lệ cho lệnh cấm push trên.
- Với repo làm việc của nhóm, chỉ người được Sadowiz ủy quyền tích hợp mới được hợp nhất vào nhánh bảo vệ. Thành viên không push trực tiếp `main`/`develop`.
- Sadowiz phê duyệt quyết định vượt phạm vi hoặc quyền hạn. Không tự commit, push hoặc đổi remote. Agent phải tuân thủ thêm giới hạn Git trong `AGENTS.md`.
- Gốc Git là `D:\WebEmployees`; không chạy `git init` trong module.
- Trước thao tác được phép, kiểm tra URL fetch, tất cả URL push, nhánh, thay đổi có sẵn và file staged. Nếu đích không xác định, dừng xác nhận.
- Stage đúng phạm vi; không dùng `git add -A` toàn repo. Không đưa `.env`, secrets, dataset hoặc checkpoint vào Git.
- Không force push, reset hoặc clean làm mất thay đổi. Không dùng ngoại lệ để lách bảo vệ nhánh.

### Simplified Git Flow

Nhánh dài hạn: `main` ổn định/phát hành; `develop` tích hợp và kiểm thử.

Nhánh tạm: `feature/*`, `fix/*`, `refactor/*`, `docs/*`, `test/*`, `hotfix/*`; `release/vX.Y.Z` khi cần.

Tên nhánh task theo `<type>/<issue-id>-<mo-ta-ngan>`, chữ thường không dấu, phân cách bằng `-`. Ví dụ: `feature/42-employee-onboarding`. Không tạo nhánh cố định theo tên thành viên.

| Luồng | Nguồn → đích | Cách merge |
|---|---|---|
| Feature/fix/refactor/docs/test | `develop` → nhánh task → `develop` | Squash and Merge |
| Phát hành thường | `develop` → `main` | Merge Commit |
| Release ổn định | `develop` → `release/*` → `main` → `develop` | Merge Commit |
| Hotfix | `main` → `hotfix/*` → `main` → `develop` | Merge Commit |

Không squash giữa hai nhánh dài hạn. Không phát triển tính năng mới trên nhánh release. Nếu chưa có `develop`, dừng quy trình task và báo Leader khởi tạo từ bản `main` ổn định đã xác nhận.

### Quy trình task và Pull Request

1. Nhận Issue, xác định người phụ trách và người đánh giá độc lập, mã yêu cầu, acceptance criteria và contract liên quan.
2. Đồng bộ nguồn bằng `git fetch origin`; tạo nhánh từ `origin/develop` hoặc `origin/main` cho hotfix đã duyệt, sử dụng `git switch --no-track -c` với tên nhánh và nguồn phù hợp.
3. Commit nhỏ, có ý nghĩa. Trước khi commit kiểm tra `git diff --cached --name-status`, toàn bộ diff, secrets và phạm vi.
4. Đồng bộ nguồn trước khi mở/cập nhật PR. Rebase nhánh cá nhân chưa công bố; merge nếu là nhánh dùng chung đã công bố. Giải quyết conflict theo nghiệp vụ và kiểm thử lại.
5. Push nhánh task bằng refspec tường minh. Mở PR tới `develop`, hoặc `main` cho hotfix/release. Ghi thay đổi, mã yêu cầu, bằng chứng test, rủi ro, migration và reviewer.
6. Review theo [Code Review](#code-review). Chỉ merge khi test/CI bắt buộc pass, conflict được giải quyết và approval hợp lệ. Không tự approve.
7. Sau khi xác nhận PR đã merge, người có quyền mới xóa nhánh tạm. Không xóa nhánh bảo vệ.

Xem ví dụ thao tác tại [CONTRIBUTING.md](CONTRIBUTING.md). Hướng dẫn không tự cấp quyền Git cho agent.

### Conventional Commits

Định dạng commit và tiêu đề PR: `<type>(<scope>): <description ngắn>`.

- Type: `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `style`, `build`, `ci`, `chore`.
- Scope theo nghiệp vụ: `onboarding`, `leave`, `contract`, `ai`, ...
- Ví dụ: `fix(leave): prevent duplicate balance deduction`.
- Khi Squash Merge, chỉnh tiêu đề cuối đúng convention và giữ liên kết Issue/PR.

### Branch Protection

Checklist quản trị GitHub áp dụng cho `main` và `develop`:

- [ ] Bắt buộc Pull Request và ít nhất một approval độc lập.
- [ ] Dismiss approval cũ khi có commit mới.
- [ ] Require status checks cho lint/test/build sau khi CI ổn định.
- [ ] Require branch up to date và conversation resolution.
- [ ] Chặn force push, hạn chế xóa nhánh.
- [ ] Cho phép Squash và Merge Commit; không bắt buộc linear history trên nhánh cần Merge Commit.

Quản trị viên phải cấu hình các quy tắc này. Tài liệu không xác nhận GitHub đã bật chúng.

### Conflict và tình huống khẩn cấp

- Xem file conflict bằng `git diff --name-only --diff-filter=U`. Đọc cả hai phía, không chọn hàng loạt `ours`/`theirs`. Hỏi người phụ trách khi xung đột nghiệp vụ/schema.
- Sau khi sửa và kiểm tra, dùng `git add <file>` rồi `git rebase --continue` hoặc `git merge --continue` tương ứng. Chỉ abort thao tác do chính mình khởi tạo.
- Khi push bị từ chối non-fast-forward, fetch, kiểm tra commit remote, tích hợp và push thường. Không ghi đè mù.
- Ngoại lệ `--force-with-lease` chỉ dành cho người được ủy quyền riêng trên nhánh cá nhân sau khi xác minh SHA; cấm trên `main`, `develop`, nhánh chung và đối với agent.
- Không bỏ qua hook, CI hoặc tắt bảo vệ nhánh để lách lỗi.

## Testing

Đây là quy định kiểm thử, không phải báo cáo test đã chạy thành công.

### Phân loại

| Loại | Vị trí | Phạm vi |
|---|---|---|
| Unit | `Tests/Unit` | Quy tắc nghiệp vụ, chuyển trạng thái, DTO/validation thuần, helper AI |
| Feature | `Tests/Feature` | HTTP, route, authentication, permission, validation, response, upload/download |
| Integration | `Tests/Integration` | Transaction, database, queue/job, adapter phụ thuộc |
| Fixtures | `Tests/Fixtures` | Dữ liệu giả, ca lỗi, xung đột, idempotency |

Không dùng kết quả test của ERP.Core 24 module làm bằng chứng cho bản local chỉ có Employees.

### Nguyên tắc

- Mỗi test có mục tiêu rõ, dữ liệu tối thiểu và độc lập thứ tự chạy. Chỉ dùng dữ liệu giả.
- Đối chiếu `HR-AC-01..07` khi liên quan. Kiểm tra quyền trái phép, gửi trùng, xung đột phiên bản, trạng thái lỗi và phụ thuộc bị tắt hoặc gặp sự cố.
- Không viết test chỉ để code hiện tại pass. Không mock che mất lỗi bảo mật hoặc transaction.
- Cố định thời gian và seed khi cần để tránh kết quả thiếu ổn định.
- AI phải kiểm tra schema, validation, abstain và bằng chứng offline. Không bịa metric.
- Test phải tái lập được từ checkout sạch. Ghi rõ lệnh, môi trường, phiên bản và kết quả `pass`/`fail`/`skip`.

### Lệnh kiểm tra dự kiến

- PHP syntax: `php -l <file>` với file PHP thay đổi.
- PHPUnit/Laravel: kiểm tra cấu hình test thực tế trước khi chạy. `php artisan test --filter=Employees` chỉ là ví dụ nếu môi trường hỗ trợ; chưa xác nhận khả năng phát hiện bộ test Employees.
- Python AI: dự kiến dùng pytest khi môi trường và dependency đã được chốt.

### Điều kiện và bằng chứng

Không có test liên quan bị fail; mọi skip phải có lý do. Báo cáo file test, lệnh, môi trường, kết quả, phần chưa kiểm tra và rủi ro. Không sửa acceptance criteria để test pass. Báo blocker kèm bằng chứng khi lỗi môi trường; không ghi đè kết quả thất bại hoặc tuyên bố pass khi chưa chạy.

## Code Review

Chưa phân công cố định theo thành viên. Ghi người phụ trách (owner) và ít nhất một người đánh giá độc lập (reviewer) khác tác giả trong Issue/PR. Nếu chưa có reviewer, giữ PR ở trạng thái chờ review. Tác giả và agent của tác giả không tự approve.

### Checklist review

- [ ] PR gắn Issue/mã yêu cầu, đúng phạm vi và không ghi đè thay đổi của người khác.
- [ ] Đã đối chiếu acceptance criteria và Definition of Done.
- [ ] Kiến trúc, Service, Policy và vị trí file đúng tài liệu thiết kế.
- [ ] Không phá contract; interface/schema/event thay đổi có phiên bản, phương án tương thích và tài liệu cập nhật.
- [ ] Nghiệp vụ nhiều bước có transaction, idempotency, kiểm tra phiên bản và audit.
- [ ] Không tạo dependency vòng hoặc truy cập trực tiếp bảng của module khác.
- [ ] Code dễ đọc/debug, đúng Coding Standard; không N+1, query thừa hoặc ghi đè lịch sử.
- [ ] Test phù hợp, có kết quả thực tế; không chỉ dựa vào lời báo.
- [ ] Error handling và logging an toàn; không nuốt exception hoặc lộ dữ liệu.
- [ ] Kiểm tra quyền server-side, module active, phạm vi bản ghi và trường nhạy cảm, kể cả tải file, xuất báo cáo, job.
- [ ] Diff/log không chứa secret, `.env`, CV thật, PII, token hoặc checkpoint.
- [ ] AI kiểm tra consent, phiên bản, abstain; không gọi API ngoài hoặc tự ghi dữ liệu chính thức từ dự đoán.

### Phản hồi review

- Phân loại `blocking` (phải sửa), `should` (nên sửa), `nit` (tùy chọn). Nêu lý do và đường dẫn/dòng khi có; không chỉ trích cá nhân.
- Request changes nếu còn lỗi logic, bảo mật, contract hoặc test fail. Chỉ approve khi đáp ứng điều kiện.
- Kiểm tra lại diff mới sau khi tác giả sửa; approval cũ có thể bị dismiss.
- Ghi rõ bất đồng trong Issue/PR và xin quyết định của người có thẩm quyền; nếu chưa xác định, hỏi Sadowiz; ghi ADR khi cần cho quyết định kiến trúc.

## Error Handling

Lỗi phải rõ ràng, an toàn và có thể đối soát. Không che giấu lỗi hoặc báo thành công giả.

| Loại | Ví dụ | Xử lý |
|---|---|---|
| Validation | Thiếu trường, ngày không hợp lệ, số dư phép âm | 422, lỗi từng trường; không ghi dữ liệu |
| Xác thực/phân quyền | Chưa đăng nhập, thiếu permission, trái đơn vị | 401/403; không tiết lộ bản ghi ngoài phạm vi |
| Xung đột | Phiên bản cũ, cùng key khác nội dung, chồng lấn hiệu lực | 409, hướng dẫn tải lại/đối chiếu; không ghi đè |
| Nghiệp vụ | Không đủ điều kiện nghỉ, thiếu hồ sơ, model thiếu căn cứ | Mã lỗi và mô tả nghiệp vụ; giữ trạng thái đối soát được |
| Phụ thuộc tạm thời | Queue/model/Planning timeout, DB tạm lỗi | Retry an toàn theo policy; trả chờ/thất bại |
| Không xác định | Lỗi code hoặc hệ thống | Log có `trace_id`; trả lỗi chung, không lộ stack trace/PII |

- Dùng exception nghiệp vụ có mã và map response thống nhất tại handler. Ví dụ mã: `EMPLOYEE_DUPLICATE`, `LEAVE_BALANCE_INSUFFICIENT`, `STALE_VERSION`, `CONSENT_REQUIRED`, `AI_ABSTAINED`.
- Chỉ bắt exception tại nơi xử lý được. Không `catch` rỗng hoặc đổi lỗi validation/quyền thành HTTP 200.
- Rollback transaction khi lỗi. Không phát job/event tác động ngoài trước commit. Giữ nguyên idempotency key khi retry.
- Không retry lỗi validation, quyền hoặc lỗi vĩnh viễn. Lỗi tạm thời cần backoff, giới hạn số lần thử và ghi trace.
- Thông báo người dùng nêu bước tiếp theo; chi tiết kỹ thuật chỉ ở log nội bộ.
- AI thiếu consent/quyền, nguồn lỗi thời, model down hoặc thiếu căn cứ phải trả `abstained` hoặc lỗi rõ ràng, không bịa kết quả.

**Kiểm thử tối thiểu:** validation, 401/403, 404/ngoài phạm vi, 409, gửi trùng cùng key, queue/model timeout, rollback và không lộ dữ liệu trong response/log.

## Logging

Log đủ để điều tra và đối soát, không làm lộ dữ liệu hoặc cho phép ghi đè lịch sử.

### Nội dung được ghi

- Thời điểm, môi trường, module/service, mức `info`/`warning`/`error`, mã sự kiện/tác vụ, `trace_id`/`request_id`, route/command không kèm query string nhạy cảm.
- ID người thao tác đã kiểm soát. Hành động nhạy cảm phải có audit riêng: ai, khi nào, trạng thái trước/sau, lý do, bản ghi và phiên bản.
- Job: chờ, đang chạy, hoàn tất, thất bại hoặc hết hiệu lực; số lần thử và mã lỗi chuẩn hóa.
- Tích hợp: mã sự kiện, bên gửi/nhận, `source_version`, kết quả và đối soát; không log toàn bộ payload chứa PII.

### Nội dung cấm ghi

- Mật khẩu, token, API key, cookie/session, `.env`, khóa riêng.
- CV thô, giấy tờ định danh, hợp đồng, dữ liệu y tế, chi tiết nghỉ phép hoặc thông tin liên hệ đầy đủ.
- Output AI nhạy cảm; khi cần debug chỉ dùng hash, mã tham chiếu và dữ liệu đã lọc.
- Toàn bộ request/response body của form nhân sự.

### Vận hành và kiểm thử

- Dùng Laravel logger và structured log. Có correlation ID xuyên request → job → tích hợp.
- Log lỗi kèm exception class/mã lỗi; không lộ stack trace ra client.
- Người dùng thường không được sửa/xóa audit log. Retention theo chính sách chủ dữ liệu, chưa mặc định số ngày.
- Không đặt log ở webroot công khai; giới hạn quyền đọc.
- Nếu log chứa dữ liệu nhạy cảm, dừng và báo người phụ trách theo [Security](#security). Không tự xóa bằng chứng.
- Kiểm tra cả luồng chính và luồng lỗi: không có dữ liệu nhạy cảm, audit đúng hành động và `trace_id` liên kết được request với job.

## Security

Mặc định từ chối, kiểm tra ở server, tối thiểu hóa dữ liệu. Mọi ngoại lệ cần người có thẩm quyền phê duyệt.

### Phân quyền

- Kiểm tra đăng nhập, permission `access Employees`, module active và Policy theo hành động/bản ghi/trường cho mọi route, API, tải file, xuất báo cáo và job.
- Không tin ID đơn vị, chủ hồ sơ, trạng thái duyệt hoặc role do client gửi; lấy từ server/session.
- Quản lý trực tiếp không mặc nhiên xem toàn bộ hồ sơ nhạy cảm. Nhân viên chỉ xem trường được phép của mình.
- Khi tắt module phải chặn truy cập mới; job đang chạy phải truy vết được và kiểm tra lại quyền trước khi công bố.

### Dữ liệu nhân sự và AI

- Phân loại, hạn chế hiển thị, log và xuất dữ liệu liên hệ, giấy tờ, hợp đồng, CV, lương nếu có.
- Chỉ xử lý dữ liệu AI khi có consent hợp lệ, đúng mục đích và phiên bản. Kiểm tra lại consent/quyền trước khi công bố.
- Không dùng AI để chấm tuyển dụng, hiệu suất hoặc sa thải. Kết quả phải chờ người xác nhận.
- Không gửi dữ liệu tới API AI/OCR/embedding/rerank bên thứ ba. Model nội bộ cần allowlist mạng và bằng chứng offline.
- Không commit dataset hoặc checkpoint. Kiểm tra `.gitignore` và quét secret trước khi push; `.gitignore` không bảo vệ file đã được theo dõi.

### Secrets và sự cố

- Secret chỉ qua biến môi trường hoặc secret store. Không hardcode hoặc đưa vào tài liệu, log, prompt, ảnh chụp, fixture hay báo cáo.
- Không đọc/in `.env` khi không cần. Agent tuân thủ lệnh cấm truy cập secret trong `AGENTS.md`.
- Khi lộ secret, thông báo người phụ trách, thu hồi/rotate, kiểm tra phạm vi truy cập và ghi nhận sự cố. Không chỉ xóa commit.
- Khi phát hiện lỗ hổng, dừng triển khai phần liên quan, báo trưởng nhóm và ghi rõ phạm vi, ảnh hưởng.

### Upload, dependency và vận hành

- Kiểm tra license, phiên bản và bảo mật theo [Dependencies](#dependencies).
- Upload lưu ngoài webroot/public. Kiểm tra loại, kích thước và tên file; không thực thi nội dung người dùng. Tải xuống qua controller kiểm tra quyền.
- Validate input, escape output, dùng Eloquent và CSRF cho form ghi để phòng XSS, SQL injection và CSRF.
- Dùng HTTPS/TLS khi triển khai; không bật debug lộ stack trace ở production.
- Backup, restore, retention và xóa dữ liệu theo chính sách chủ dữ liệu; thao tác phá hủy cần duyệt riêng.

**Kiểm thử tối thiểu:** truy cập trực tiếp trái quyền, ID bản ghi khác đơn vị, tải file trái phép, request trùng, model down, XSS/CSRF cơ bản và kiểm tra log không chứa PII/secret.

## Dependencies

### Nguyên tắc

- Chỉ thêm/cập nhật dependency khi cần thiết và chưa có giải pháp phù hợp trong ERP.Core. Ưu tiên thư viện phổ biến, được bảo trì tốt.
- Không tự nâng phiên bản PHP/Laravel hoặc dependency lớn. Thay đổi cần phê duyệt và cập nhật `Docs/Architecture/TECH_STACK.md` khi được giao.
- Không commit `vendor`, `node_modules`, secret, dataset hoặc checkpoint. Giữ lockfile phù hợp.
- Không thêm thư viện gọi API AI/OCR/embedding/rerank bên thứ ba để thay model nội bộ.

### Quy trình đề xuất

1. Ghi Issue về lý do, chức năng, phương án thay thế, license, phiên bản và tác động bảo mật/hiệu năng.
2. Kiểm tra tương thích PHP/Laravel/DB, quyền hạn và phạm vi module. Không tự sửa dependency dùng chung.
3. Khi được duyệt và đúng phạm vi, cập nhật manifest/lockfile tương ứng của Composer hoặc Python; cố định phiên bản phù hợp.
4. Chạy kiểm tra cú pháp và test liên quan. Ghi lệnh, kết quả, rủi ro và rollback; cập nhật mục này, `Docs/Architecture/TECH_STACK.md` hoặc `CHANGELOG.md` khi ảnh hưởng và được giao.
5. Reviewer kiểm tra tính cần thiết, license, bảo mật và phiên bản trước khi approve.

### Phiên bản và kiểm tra tối thiểu

- Không dùng tùy tiện phiên bản `dev-*` hoặc `*` trong production. Tránh dependency trùng chức năng.
- Không xóa dependency của người khác khi chưa kiểm tra toàn bộ tham chiếu.
- Với Python AI, chốt phiên bản Python, PyTorch, thư viện, seed và môi trường. Không suy diễn dependency đã được cài chỉ từ tài liệu.
- Khi có môi trường, xác minh cài đặt từ checkout sạch, không lỗi autoload/resolve và không làm hỏng test hiện có.
- Không đưa dữ liệu nhạy cảm vào dependency hoặc fixture.

## Definition of Done

Một task chỉ được coi là hoàn thành khi đáp ứng các điều kiện áp dụng và có bằng chứng. Không tự hạ tiêu chuẩn hoặc báo hoàn thành chỉ vì đã viết code/tài liệu.

### Checklist bắt buộc — 11 mục

1. [ ] Đáp ứng toàn bộ acceptance criteria của task.
2. [ ] Source code tuân thủ Coding Standard hoặc tài liệu tuân thủ chuẩn tài liệu đã duyệt.
3. [ ] Không có thay đổi ngoài phạm vi task.
4. [ ] Không vi phạm module contract.
5. [ ] Unit test và integration test liên quan đã pass (hoặc ghi rõ lý do chưa thể chạy và phần còn thiếu).
6. [ ] Lint, formatter và type checker đã pass (khi công cụ được cấu hình).
7. [ ] Không đưa secrets hoặc file không cần thiết vào Git.
8. [ ] Tài liệu liên quan đã được cập nhật.
9. [ ] Các giới hạn và lỗi còn tồn tại đã được báo cáo.
10. [ ] Pull Request đã được review và phê duyệt (khi quy trình PR được áp dụng).
11. [ ] CI đã pass và PR đã được merge (khi quy trình CI/PR được áp dụng).

### Bổ sung cho tài liệu

- [ ] Issue/PR ghi rõ người phụ trách và người đánh giá độc lập; không tự duyệt.
- [ ] Có mục đích, phạm vi, đối tượng đọc, nguồn và liên kết hợp lệ; không còn tên file cũ (`AGENT_CONTRACT`, `ACHITECHTURE`, `YeuCauChucNang`) trong tham chiếu hiện hành.
- [ ] Không chép lặp quy định thuộc Source of Truth khác; ghi rõ phần đề xuất/chưa triển khai.
- [ ] Reviewer xác nhận không mâu thuẫn và cập nhật `CHANGELOG.md` nếu cần.

### Bổ sung cho AI (HR-AI-01/02)

- [ ] Có manifest dữ liệu/consent/cutoff, split chống rò rỉ, baseline, ablation và báo cáo metric theo chuẩn AI.
- [ ] Có checkpoint/checksum/version, khả năng tái lập, trạng thái abstain và kiểm tra quyền trước khi công bố.
- [ ] Không dùng API bên thứ ba thay phần học; chưa đủ điều kiện thì ghi rõ chưa đạt cổng AI G0–G4, không bịa số liệu.
- [ ] Có test/demo chấp nhận, từ chối, rút consent/mất quyền, model down và ≥20 lỗi model được phân tích khi nghiệm thu.

### Báo cáo bàn giao tối thiểu

Nêu: phạm vi/mã yêu cầu, file thay đổi, quyết định/interface ảnh hưởng, kiểm tra đã chạy và kết quả, phần chưa kiểm tra/rủi ro, việc tiếp theo cần duyệt, trạng thái Git thực tế.

