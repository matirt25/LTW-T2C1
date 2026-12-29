@extends('layout')

@section('title', 'Cổng Nhân sự — ERP.Core')

@section('content')
<div class="hr-shell space-y-5">
    @include('employees::components.module-nav')

    <div
        id="employees-react-week2-studio"
        data-react-mock="week2-studio"
        data-props='@json($reactContext ?? [])'
    >
        <div class="hr-card p-6 text-sm text-slate-600">
            Đang tải <strong>Cổng Quản trị Nhân sự</strong>...
        </div>
    </div>
</div>
<script type="module" src="{{ route('modules.employees.assets', 'employees-mocks.js') }}"></script>
@endsection
