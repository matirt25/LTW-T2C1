# Employees — Hướng dẫn làm việc nhóm và push code

Áp dụng cho developer, reviewer, trưởng nhóm và AI agent làm việc trong `Modules/Employees/`. Đây là quy trình chung của nhóm, **không phải lệnh cho phép agent thao tác Git**. Đọc cùng [AGENT_CONTRACT.md](AGENT_CONTRACT.md), [kiến trúc](Docs/ACHITECHTURE.md) và [yêu cầu nghiệp vụ](REQUIREMENTS.md).

> **Một nhánh cho một task, một PR cho một mục đích.** Push nhánh task lên `matirt25/LTW-T2C1`, sau đó mở Pull Request (PR). Không push trực tiếp vào `main` hoặc `develop`, kể cả khi GitHub chưa chặn.

## 1. Xác định đúng nơi làm việc

- Gốc module: `D:\WebEmployees\Modules\Employees`. Gốc Git: `D:\WebEmployees`. Chạy các ví dụ dưới đây bằng **Git Bash từ gốc Git**, không chạy `git init` trong module.
- Repo được phép: `https://github.com/matirt25/LTW-T2C1.git` hoặc SSH tương đương `git@github.com:matirt25/LTW-T2C1.git`.
- **Tuyệt đối không push tới `ChienNguyensrdn/project-php-hk1-2026`** qua bất kỳ giao thức, alias hay remote nào. Nếu URL sai, có nhiều đích push hoặc không xác định được đích, dừng và báo trưởng nhóm. Không tự đổi remote.
- Các lệnh ví dụ dùng issue `42` và nhánh `feature/42-employee-onboarding`. Thay bằng task thực tế. Không chạy nguyên hướng dẫn như một script.

## 2. Chọn nhánh và cách hợp nhất

Nhóm dùng **Simplified Git Flow**. `main` chứa bản ổn định; `develop` dùng để tích hợp và kiểm thử. Cả hai tồn tại lâu dài, chỉ nhận thay đổi qua PR. Không dùng nhánh cố định theo tên thành viên.

| Công việc | Tách từ | Nhánh nguồn PR → nhánh đích | Cách merge |
|---|---|---|---|
| Tính năng, sửa lỗi thường, tái cấu trúc, tài liệu, kiểm thử | `develop` | `feature/*`, `fix/*`, `refactor/*`, `docs/*`, `test/*` → `develop` | Squash and Merge |
| Phát hành thông thường | — | `develop` → `main` | Merge Commit |
| Ổn định bản phát hành nếu cần | `develop` | `release/v1.0.0` → `main` | Merge Commit, sau đó PR `main` → `develop` |
| Lỗi khẩn cấp trên bản ổn định | `main` | `hotfix/*` → `main` | Merge Commit, sau đó PR `main` → `develop` |
| Đồng bộ bản sửa về nhánh tích hợp | — | `main` → `develop` | Merge Commit |

Tên nhánh task: `<type>/<issue-id>-<mo-ta-ngan>`; dùng chữ thường không dấu, phân cách bằng `-`. Ví dụ `fix/51-leave-balance`, `docs/62-update-use-case`, `test/73-contract-renewal`. Không đặt `dev-an`, `final-v2`, `code-moi`. Không squash giữa hai nhánh dài hạn. Không tạo tính năng mới trên nhánh release.

**Nếu chưa có `develop`:** dừng quy trình task. Trưởng nhóm kiểm tra trên GitHub và khởi tạo `develop` một lần từ bản `main` đã xác nhận ổn định, thiết lập bảo vệ rồi thông báo cho nhóm. Không tự chuyển PR sang `main`, không tạo `develop` từ local có thay đổi chưa duyệt.

## 3. Từ Issue đến push đầu tiên

### Bước 1 — Nhận task và kiểm tra trước khi sửa

Ghi vào Issue: mục tiêu, mã `HR-FR/HR-MF/HR-AC` nếu có, file phụ trách, tiêu chí nghiệm thu, người review và phụ thuộc. Thống nhất interface ở mục 7 trước khi nhiều người cùng làm.

```bash
cd /d/WebEmployees
git rev-parse --show-toplevel
git status --short --branch
git remote get-url origin
git remote get-url --push --all origin
```

Kiểm tra cả URL fetch và **tất cả** URL push. Nếu có thay đổi chưa rõ chủ sở hữu, file bị xóa hàng loạt hoặc file đã stage từ task khác, dừng và thống nhất cách tách việc. Không dùng `reset --hard`, `clean`, tự stash, restore hay stage để làm sạch hộ người khác. Nếu đã lỡ sửa trên `main`, không commit tại đó; báo người phụ trách để chuyển phần việc sang nhánh đúng.

### Bước 2 — Tạo nhánh từ nguồn mới nhất

Khi đúng repo và working tree sạch:

```bash
git fetch origin
git branch -r --list origin/develop
git ls-remote --exit-code --heads origin refs/heads/develop
```

Chỉ tiếp tục khi `origin/develop` tồn tại và lệnh kiểm tra trả về SHA của nhánh. Nếu lỗi mạng hoặc thiếu quyền, không kết luận nhánh chưa tồn tại. Tạo thẳng từ ref vừa fetch để không mang theo commit riêng của `develop` local:

```bash
git switch --no-track -c feature/42-employee-onboarding origin/develop
git status --short --branch
```

Nếu nhánh đã tồn tại, kiểm tra chủ sở hữu và lịch sử; không dùng `-C` để ghi đè. Với hotfix đã được duyệt, thay `origin/develop` bằng `origin/main` và dùng tên `hotfix/...` trong toàn bộ quy trình.

### Bước 3 — Thay đổi nhỏ, kiểm thử và commit đúng phạm vi

Chỉ stage file của task. Ví dụ dưới đây giả định đã tạo service tương ứng. Với file có thay đổi đan xen, dùng `git add -p -- <đường-dẫn>` và kiểm tra từng phần; không dùng `git add .`, `git add -A` toàn repo hoặc `git commit -a`.

```bash
git status --short
git diff -- Modules/Employees/
git add -- Modules/Employees/App/Services/Onboarding/OnboardingService.php
git diff --cached --name-status
git diff --cached --check
git diff --cached
```

Đọc **toàn bộ** phần staged, kể cả đường dẫn ngoài module. Dừng nếu thấy file ngoài task, xóa bất ngờ, `.env`, token, thông tin nhân sự, CV, dataset, checkpoint, log hoặc cấu hình agent cá nhân. Không dựa riêng vào `.gitignore`. Chạy kiểm tra phù hợp ở mục 5 trước khi commit.

```bash
git commit -m "feat(onboarding): prevent duplicate employee intake"
```

Quy ước commit và tiêu đề PR: `<type>(<scope>): <mô tả ngắn>`. Type: `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `style`, `build`, `ci`, `chore`. Scope nên gắn nghiệp vụ, ví dụ `fix(leave): prevent duplicate balance deductions`, `docs(employees): update onboarding use case`. Mỗi commit giải quyết một thay đổi có ý nghĩa.

### Bước 4 — Đồng bộ trước khi push

Kiểm tra đang ở nhánh task, cây làm việc sạch và không còn thao tác Git dở dang. Chọn **một** cách:

```bash
git fetch origin
# Nhánh cá nhân chưa công bố:
git rebase origin/develop
```

```bash
# Hoặc nhánh dùng chung / đã công bố, tránh viết lại lịch sử:
git merge origin/develop
```

Nếu conflict, xử lý theo mục 4. Sau đồng bộ, chạy lại kiểm thử và kiểm tra toàn bộ chênh lệch PR, không chỉ commit cuối.

### Bước 5 — Kiểm tra lần cuối và push đúng nhánh

```bash
git branch --show-current
git remote get-url --push --all origin
git status --short --branch
git log --oneline origin/develop..HEAD
git diff --name-status origin/develop...HEAD
git diff --check origin/develop...HEAD
```

Chỉ tiếp tục nếu tên nhánh hiện tại **đúng chính xác** `feature/42-employee-onboarding` trong ví dụ, đích duy nhất là repo nhóm, lịch sử và danh sách file chỉ chứa task được giao. Nếu không có khác biệt thì không cần push. Dùng refspec tường minh để tránh dựa vào upstream cũ:

```bash
git push --dry-run origin refs/heads/feature/42-employee-onboarding:refs/heads/feature/42-employee-onboarding
```

Đọc kết quả dry-run. Nếu đúng đích và được phép push:

```bash
git push -u origin refs/heads/feature/42-employee-onboarding:refs/heads/feature/42-employee-onboarding
git rev-parse HEAD
git ls-remote --heads origin refs/heads/feature/42-employee-onboarding
```

Hai SHA phải khớp. Push thành công **không có nghĩa PR đã được tạo hoặc merge**. Khi cập nhật PR, lặp lại kiểm tra và push cùng nhánh; không mở PR trùng.

## 4. Xử lý conflict và push bị từ chối

- Xem `git status` và `git diff --name-only --diff-filter=U`. Đọc cả hai phía, hỏi người phụ trách nếu xung đột nghiệp vụ hoặc schema. Không chọn hàng loạt `ours`/`theirs`.
- Sau khi sửa từng file: `git add -- <file-đã-xử-lý>`. Với rebase dùng `git rebase --continue`; với merge dùng `git merge --continue`. Muốn hủy thao tác của chính mình dùng `git rebase --abort` hoặc `git merge --abort` tương ứng. Không hủy thao tác do người khác khởi tạo.
- Nếu push bị từ chối vì `non-fast-forward`, fetch và đối chiếu nhánh task trên remote. Không tự ghi đè commit mới. Ưu tiên tích hợp thay đổi rồi push thường.
- Cấm `git push --force`. Chỉ chủ nhánh cá nhân đã công bố, sau khi được đồng ý viết lại lịch sử và kiểm tra SHA remote **trước khi rebase**, mới cân nhắc `--force-with-lease=refs/heads/<nhánh>:<SHA-đã-xác-minh>` cho đúng nhánh đó. Không áp dụng trên nhánh chung, `main` hoặc `develop`. Agent phải có ủy quyền riêng cho thao tác này. Nếu lease thất bại, dừng.
- Nếu bị chặn bởi bảo vệ nhánh, quyền hoặc CI, xử lý nguyên nhân qua PR. Không đổi remote, tắt bảo vệ hoặc bỏ qua hook để lách lỗi.

## 5. Pull Request và nghiệm thu

Trên GitHub chọn **base `develop`**, **compare nhánh task** theo bảng mục 2. Đọc lại tab *Files changed*. Tạo Draft nếu còn đang làm. Dùng mẫu sau:

```text
Issue / mã yêu cầu:
Mục đích và phạm vi:
Base / compare / SHA đã kiểm tra:
Thay đổi API, schema, quyền, sự kiện hoặc model:
Kiểm tra đã chạy và kết quả:
Chưa kiểm tra / lý do:
Bằng chứng giao diện đã ẩn dữ liệu nhạy cảm (nếu có):
Rủi ro, migration và cách hoàn tác:
Reviewer cần thiết:
```

- PHP: kiểm tra cú pháp file thay đổi (`php -l <file>`), test nghiệp vụ tương ứng, kiểm tra phân quyền, gửi trùng và đồng thời nếu liên quan. Xác nhận bộ test thật sự được phát hiện; không lấy kết quả mẫu ERP 24 module thay cho test Employees.
- UI: kiểm tra luồng chính, lỗi và quyền. Tài liệu: kiểm tra đường dẫn, ví dụ và diff. AI: báo rõ dữ liệu được phép, phiên bản và chỉ số thực đo; không đính kèm dữ liệu riêng tư.
- Ít nhất một người khác duyệt. Tác giả và agent của tác giả không tự approve. Giải quyết hết nhận xét, không còn conflict, cập nhật base, các kiểm tra bắt buộc phải đạt. Không coi test chưa chạy là đạt. Sau thay đổi mới phải review lại.
- Người có quyền merge chọn phương thức ở mục 2. Với Squash, sửa tiêu đề commit cuối theo Conventional Commits và giữ liên kết Issue/PR.

## 6. Sau khi merge

Xác nhận PR có trạng thái **Merged**, đúng base và không còn công việc chưa push. Khi working tree sạch, chuyển sang `develop` và cập nhật bằng `git pull --ff-only origin develop` sau `git switch develop`. Nếu chưa có nhánh local, `git fetch origin` rồi `git switch --track origin/develop`. Nếu phân kỳ, dừng đối chiếu, không reset.

Xóa nhánh task local bằng `git branch -d feature/42-employee-onboarding` sau xác nhận. Sau Squash, `-d` có thể từ chối: kiểm tra lại PR, SHA và commit chưa tích hợp; không tự động dùng `-D`. Nhóm có thể bật tự xóa nhánh nguồn tạm trên GitHub sau merge; luôn bảo vệ `main` và `develop`. Agent không tự xóa nhánh.

## 7. Phân công và phòng tránh conflict

| Khu vực trong Employees | Người cần review |
|---|---|
| `App/Services`, `App/Models`, `App/Policies` | Phụ trách nghiệp vụ và quyền liên quan |
| `Database/Migrations`, `Config`, `Providers`, `Routes` | Trưởng nhóm và người phụ trách tích hợp |
| `Resources`, `App/Http` | Frontend và backend của luồng |
| `AI`, `App/Services/AI`, `App/Contracts` | Người phụ trách model và phía gọi API |
| `Docs`, `AGENT_CONTRACT.md`, `CONTRIBUTING.md` | Người phụ trách tài liệu và trưởng nhóm |

Chỉ định tên reviewer thật trong Issue. Trước khi làm song song, thống nhất input/output, trạng thái lỗi, quyền, phiên bản và cách tương thích ngược. Mỗi file chung có một người điều phối ghi tại một thời điểm. Không sửa migration đã triển khai để giải quyết conflict; tạo migration tiếp theo theo quy trình duyệt. Giữ PR nhỏ, đồng bộ thường xuyên và tránh trộn format diện rộng với sửa nghiệp vụ.

## 8. Quy tắc riêng cho AI coding agent

1. Đọc [AGENT_CONTRACT.md](AGENT_CONTRACT.md) và quy tắc cục bộ nếu có. Nêu task, branch, file dự kiến và phần việc có sẵn cần giữ. Không để nhiều agent cùng đổi branch hoặc ghi vào cùng working tree.
2. Chỉ thực hiện thao tác được giao. **Yêu cầu viết code không bao gồm commit; yêu cầu commit không bao gồm push; yêu cầu push không bao gồm tạo PR, merge hoặc xóa nhánh.** Không tự rebase, đổi remote hoặc sửa cấu hình GitHub.
3. Nếu đang trên nhánh bảo vệ, thiếu `develop`, sai remote, chưa rõ Issue/đích push, có file ngoài phạm vi hoặc kiểm thử thất bại, dừng và báo người giao việc. Không suy đoán quyền từ ví dụ trong file này.
4. Trước push, xác minh lại URL, nhánh nguồn/đích, SHA, diff và kết quả kiểm thử. Sau push báo repo, nhánh, SHA local/remote, trạng thái PR nếu có và việc còn lại. Không ghi token hoặc dữ liệu cá nhân vào báo cáo.

## 9. Thiết lập dành cho quản trị viên GitHub

Đây là **checklist cấu hình**, không phải xác nhận GitHub đã bật các quy tắc. Tại **Settings → Rules → Rulesets**, áp dụng cho cả `main` và `develop`:

- [ ] Bắt buộc PR, không push trực tiếp.
- [ ] Tối thiểu một approval độc lập.
- [ ] Hủy approval cũ khi có commit mới.
- [ ] Bắt buộc các status check lint, test, build phù hợp **sau khi CI đã chạy ổn định**.
- [ ] Yêu cầu nhánh cập nhật với base trước khi merge khi đã có CI phù hợp.
- [ ] Giải quyết toàn bộ thảo luận review.
- [ ] Chặn force push.
- [ ] Chặn xóa nhánh bảo vệ.

Cho phép cả Squash và Merge Commit; không bật yêu cầu lịch sử tuyến tính trên nhánh cần Merge Commit. Khi có danh sách thành viên, quản trị viên có thể đề xuất `.github/CODEOWNERS`, review bắt buộc theo chủ sở hữu và CI tại gốc repo trong một task riêng. File này không tự kích hoạt bất kỳ cấu hình GitHub nào.
