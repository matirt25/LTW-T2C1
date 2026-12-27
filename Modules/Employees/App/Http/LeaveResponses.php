<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

final class LeaveResponses
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->is('api/*')) {
            $request->headers->set('Accept', 'application/json');
        }
        $response = $next($request);
        $status = $response->getStatusCode();
        if ($status < 400 || $status >= 500 && $status !== 503) {
            return $response;
        }
        $messages = [
            403 => 'Bạn không có quyền thực hiện thao tác này.',
            404 => 'Không tìm thấy hồ sơ.',
            409 => 'Dữ liệu đã thay đổi. Tải lại hồ sơ để đối soát.',
            422 => 'Kiểm tra dữ liệu đã nhập.',
            503 => 'Dịch vụ tạm thời gián đoạn.',
        ];
        $message = $messages[$status] ?? 'Không thể xử lý yêu cầu.';
        $exception = $response->exception ?? null;
        if ($exception instanceof \Symfony\Component\HttpKernel\Exception\HttpException
            && in_array($status, [409,422,503]) && $exception->getMessage() !== '') {
            $message = $exception->getMessage();
        }
        if ($request->expectsJson()) {
            return response()->json(['error' => [
                'code' => 'HR_LEAVE_'.$status, 'message' => $message,
                'fields' => $exception instanceof \Illuminate\Validation\ValidationException ? $exception->errors() : (object) [],
                'trace_id' => (string) Str::uuid(), 'retryable' => $status === 503,
            ]], $status);
        }
        if ($request->isMethod('post') && in_array($status, [409,422,503])) {
            return back()->withErrors([$message])->withInput(
                $request->only(['start_date', 'end_date', 'type_code', 'request_reason'])
            );
        }
        return $response;
    }
}
