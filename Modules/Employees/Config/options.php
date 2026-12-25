<?php

declare(strict_types=1);

return [
    /*
    |--------------------------------------------------------------------------
    | Employees Module Options (HR-FR-01 / HR-MF-01)
    |--------------------------------------------------------------------------
    | TODO(G0): Danh mục hồ sơ bắt buộc, giới hạn tệp và chính sách lưu trữ
    | phải được chủ nghiệp vụ xác nhận trước khi chốt production.
    */
    'page_size' => 15,

    // Private local disk — NEVER store resumes/PII on public disk or Resources/
    'document_disk' => 'local',
    'document_directory' => 'employees/private',
    'max_document_kb' => 5120,
    'allowed_document_mimes' => ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'],

    // TODO(G0): Danh mục checklist tiếp nhận mặc định chờ chủ nghiệp vụ phê duyệt.
    'required_checklist_items' => [
        ['code' => 'PROFILE_VERIFIED', 'label' => 'Xác minh hồ sơ cá nhân & thông tin liên hệ', 'is_required' => true],
        ['code' => 'ID_DOCUMENT', 'label' => 'Thu thập giấy tờ định danh hợp lệ', 'is_required' => true],
        ['code' => 'WORK_ASSIGNMENT', 'label' => 'Xác nhận đơn vị, vị trí và quản lý trực tiếp', 'is_required' => true],
        ['code' => 'ACCESS_REVIEW', 'label' => 'Rà soát danh mục quyền và tài khoản cần bàn giao', 'is_required' => true],
    ],

    // TODO(G0): Target modules for access provisioning handoff upon activation.
    'activation_handoff_targets' => [
        [
            'target_module' => 'IdentityAccess',
            'handoff_type' => 'account_access_provisioning',
            'reason' => 'TODO(G0): Phân hệ cấp tài khoản/quyền đích chưa cấu hình consumer; giữ trạng thái pending để đối soát.',
        ],
        [
            'target_module' => 'Planning',
            'handoff_type' => 'resource_effective_date_sync',
            'reason' => 'TODO(G0): Consumer đồng bộ ngày hiệu lực Planning chưa kích hoạt; giữ trạng thái pending để đối soát.',
        ],
    ],

    // TODO(G0): Target modules for movement synchronization upon application (HR-MF-02).
    'movement_handoff_targets' => [
        [
            'target_module' => 'Planning',
            'handoff_type' => 'organization_movement_sync',
            'reason' => 'TODO(G0): Consumer đồng bộ biến động cơ cấu Planning chưa kích hoạt; giữ trạng thái pending để đối soát.',
        ],
    ],

    // TODO(G0): Số ngày tối đa cho phép điều chuyển hồi tố chờ chủ nghiệp vụ chốt (null = không giới hạn số ngày nhưng luôn bắt buộc duyệt/đối soát riêng).
    'retroactive_movement_max_days' => null,

    'permissions' => [
        'module' => 'access Employees',
        'onboarding_view' => 'employees.onboarding.view',
        'onboarding_create' => 'employees.onboarding.create',
        'onboarding_submit' => 'employees.onboarding.submit',
        'onboarding_approve' => 'employees.onboarding.approve',
        'pii_view' => 'employees.pii.view',
        'pii_manage' => 'employees.pii.manage',
        'documents_download' => 'employees.documents.download',
        'movements_view' => 'employees.movements.view',
        'movements_create' => 'employees.movements.create',
        'movements_approve' => 'employees.movements.approve',
        'movements_approve_retroactive' => 'employees.movements.approve_retroactive',
        'movements_apply' => 'employees.movements.apply',
        'reports_history' => 'employees.reports.history',
    ],
];
