@extends('layout')

@section('title', 'Lộ trình đào tạo nội bộ — Nhân sự')

@section('content')
<div class="hr-shell space-y-5">
    @include('employees::components.module-nav')

    <div
        id="employees-react-training"
        data-react-mock="training"
        data-props='@json($reactContext ?? [])'
    >
        <div class="hr-card p-6 text-sm text-slate-600">
            Đang tải trang <strong>Lộ trình đào tạo nội bộ</strong>...
        </div>
    </div>
</div>
<script type="module" src="{{ route('modules.employees.assets', 'employees-mocks.js') }}"></script>
@endsection
