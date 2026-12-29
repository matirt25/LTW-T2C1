@extends('layout')

@section('title', 'Phân tích & Chuẩn hóa kỹ năng — Nhân sự')

@section('content')
<div class="hr-shell space-y-5">
    @include('employees::components.module-nav')

    <div
        id="employees-react-skills"
        data-react-mock="skills"
        data-props='@json($reactContext ?? [])'
    >
        <div class="hr-card p-6 text-sm text-slate-600">
            Đang tải trang <strong>Phân tích &amp; Chuẩn hóa kỹ năng</strong>...
        </div>
    </div>
</div>
<script type="module" src="{{ route('modules.employees.assets', 'employees-mocks.js') }}"></script>
@endsection
