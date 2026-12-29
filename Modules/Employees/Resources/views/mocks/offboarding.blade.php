@extends('layout')

@section('title', 'Nghỉ việc & Bàn giao — Nhân sự')

@section('content')
<div class="hr-shell space-y-5">
    @include('employees::components.module-nav')

    <div
        id="employees-react-offboarding"
        data-react-mock="offboarding"
        data-props='@json($reactContext ?? [])'
    >
        <div class="hr-card p-6 text-sm text-slate-600">
            Đang tải trang <strong>Nghỉ việc &amp; Bàn giao</strong>...
        </div>
    </div>
</div>
<script type="module" src="{{ route('modules.employees.assets', 'employees-mocks.js') }}"></script>
@endsection
