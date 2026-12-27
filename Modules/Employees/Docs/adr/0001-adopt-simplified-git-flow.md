# ADR-0001: Áp dụng Simplified Git Flow cho module Employees

- **Status:** Accepted
- **Date:** 2026-12-25
- **Related:** `DEVELOPMENT_STANDARDS.md` (Git Workflow), `CONTRIBUTING.md`

## Context

Nhóm có 5 thành viên và nhiều AI Agent cùng tham gia; cần nhánh tích hợp ổn định cho `main` nhưng không muốn quy trình Git Flow đầy đủ với nhiều nhánh release dài hạn gây phức tạp.

## Alternatives

- GitHub Flow (chỉ `main` + nhánh task).
- Git Flow đầy đủ (main/develop/feature/release/hotfix).
- Simplified Git Flow (main/develop + nhánh task ngắn hạn).

## Decision

Dùng **Simplified Git Flow**: `main` là bản ổn định, `develop` là nhánh tích hợp; nhánh task ngắn hạn `feature/*`, `fix/*`, `refactor/*`, `docs/*`, `test/*`, `hotfix/*`; không code trực tiếp trên `main`/`develop`. Squash and Merge cho PR vào `develop`; Merge Commit cho `develop` → `main`, hotfix → `main` và đồng bộ `main` → `develop`.

## Rationale

- Có nhánh tích hợp để kiểm thử trước khi phát hành.
- Giảm phức tạp quản lý release so với Git Flow đầy đủ.
- Phù hợp nhóm nhỏ, nhiều agent làm việc song song; mỗi nhánh gắn một Issue/task.

## Consequences

- Cần bảo vệ `main` và `develop`, tách nguồn nhánh rõ ràng.
- Phải đồng bộ `develop` thường xuyên và xử lý conflict theo `DEVELOPMENT_STANDARDS.md` (Git Workflow).
- Nếu nhóm chuyển sang phát hành liên tục quy mô nhỏ hơn, có thể xem xét lại quyết định này bằng ADR mới.
