# ADR-0003: Ranh giới AI nội bộ cho hai chức năng HR-AI-01/HR-AI-02

- **Status:** Accepted (định hướng; model chưa được huấn luyện/triển khai)
- **Date:** 2026-12-25
- **Related:** `AI_REQUIREMENTS_STANDARD.md`, `Docs/Architecture/CONTRACT.md`, `Docs/Architecture/DATA_SCHEMA.md`, `Docs/Architecture/SPECIFICATION.md`

## Context

Employees phải cung cấp hai chức năng AI tự huấn luyện: trích kỹ năng từ hồ sơ có consent và gợi ý đào tạo. Dữ liệu nhân sự nhạy cảm; yêu cầu cấm dùng API bên thứ ba thay phần học và yêu cầu bằng chứng G0–G4.

## Alternatives

- Gọi API LLM/embedding/OCR bên thứ ba.
- Dùng validator/rule/fixture mẫu gọi là AI.
- Tự huấn luyện model nội bộ và giao tiếp qua adapter/model server do nhóm vận hành.

## Decision

1. PHP (`App/Services/AI`) chỉ xác minh quyền, consent, phiên bản, đóng gói dữ liệu tối thiểu và tiếp nhận đề xuất.
2. Model Python nội bộ trong `AI/SkillExtraction` và `AI/CourseRecommendation` thực hiện training/evaluation/inference; serving nội bộ trong `AI/Serving`.
3. Kết quả AI lưu riêng ở dạng đề xuất có nguồn/confidence/model_version/abstain; chỉ ghi kỹ năng chính thức sau khi người có quyền xác nhận.
4. Không gọi API bên thứ ba trong luồng học/suy luận; hạ tầng nội bộ phải có allowlist/mạng và bằng chứng phù hợp.
5. Chưa có dữ liệu đủ hoặc chưa qua G0–G4 thì dừng tác vụ AI liên quan, ghi rõ trạng thái chưa triển khai; không dựng số liệu để đạt cổng.

## Rationale

- Bảo vệ dữ liệu nhân sự và consent.
- Đáp ứng yêu cầu học thuật/nghiệm thu tự huấn luyện, có baseline/ablation/benchmark.
- Tách rõ trách nhiệm giữa Laravel và mô hình, cho phép kiểm thử độc lập.

## Consequences

- Cần chuẩn bị dataset hợp lệ, taxonomy kỹ năng, manifest, checkpoint và môi trường serving.
- Job AI phải idempotent, retry an toàn, kiểm tra lại quyền/consent/phiên bản trước khi công bố.
- Chưa triển khai model hoặc API AI thật trong đợt tài liệu này; roadmap G4 phụ thuộc điều kiện dữ liệu.
