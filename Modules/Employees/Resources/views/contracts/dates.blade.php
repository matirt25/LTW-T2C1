@include('employees::components.workflow-dates', [
    'startField' => 'valid_from',
    'endField' => 'valid_to',
    'endHint' => 'Để trống ngày kết thúc nếu hợp đồng không xác định thời hạn.',
])
