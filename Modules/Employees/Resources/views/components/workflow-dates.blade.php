@foreach([$startField => 'Ngày bắt đầu', $endField => 'Ngày kết thúc'] as $field => $label)
<div class="workflow-date">
    <label for="{{ $field }}">{{ $label }}</label>
    <input id="{{ $field }}" name="{{ $field }}" type="text" value="{{ old($field, $dates[$field] ?? null) }}"
           placeholder="dd/mm/yyyy" pattern="[0-9]{2}/[0-9]{2}/[0-9]{4}" title="dd/mm/yyyy"
           maxlength="10" autocomplete="off" @required($field === $startField)
           @if($field === $endField) aria-describedby="workflow-end-hint" @endif>
    <span hidden>
        <input type="date" tabindex="-1" aria-hidden="true">
        <button type="button" aria-label="Chọn {{ mb_strtolower($label) }}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>
            </svg>
        </button>
    </span>
</div>
@endforeach
<small id="workflow-end-hint">{{ $endHint }}</small>
<script>
    for (const group of document.querySelectorAll('.hr-flow .workflow-date')) {
        const text = group.querySelector('input[type=text]');
        const picker = group.querySelector('input[type=date]');
        if (!picker.showPicker) continue;

        picker.parentElement.hidden = false;
        group.querySelector('button').addEventListener('click', () => {
            const iso = value => value.split('/').reverse().join('-');
            const first = iso(text.form.elements.namedItem(@json($startField)).value);
            picker.min = text.name === @json($endField) ? first : '';
            picker.value = iso(text.value);
            if (picker.validity.rangeUnderflow) picker.value = '';
            picker.showPicker();
        });
        picker.addEventListener('change', () => {
            text.value = picker.value.split('-').reverse().join('/');
            text.focus();
        });
    }
</script>
