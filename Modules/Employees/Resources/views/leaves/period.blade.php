@php
    $zone = $period->timezone ?? config('app.timezone');
    $start = \Carbon\CarbonImmutable::parse($period->starts_at, 'UTC')->setTimezone($zone);
    $end = \Carbon\CarbonImmutable::parse($period->ends_at, 'UTC')->setTimezone($zone);
    $last = $end->subSecond();
@endphp
@if(isset($period->timezone) && (!$start->isStartOfDay() || !$end->isStartOfDay()))
    {{-- Preserve the exact duration for existing partial-day requests. --}}
    {{ $start->format('d/m/Y H:i') }} – {{ $end->format($start->isSameDay($end) ? 'H:i' : 'd/m/Y H:i') }}
@else
    {{ $start->format('d/m/Y') }}{{ $start->isSameDay($last) ? '' : ' – '.$last->format('d/m/Y') }}
@endif
