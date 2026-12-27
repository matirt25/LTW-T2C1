@include('employees::components.workflow-dates', [
    'startField' => 'start_date',
    'endField' => 'end_date',
    'endHint' => 'Để trống nếu chỉ nghỉ một ngày. Chỉ tính ngày có ca làm, mỗi ngày tối đa một ngày phép.',
])
