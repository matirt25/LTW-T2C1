<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

abstract class WorkflowResponses
{
    protected const PREFIX = 'HR';
    protected const FORM_FIELDS = [];

    public static function success(mixed $data, array $meta = []): \Illuminate\Http\JsonResponse
    {
        return response()->json(['data' => $data, 'meta' => $meta + [
            'request_id' => (string) Str::uuid(), 'version' => '1.0.0',
        ]]);
    }

    public function handle(Request $request, Closure $next): Response
    {
        if ($request->is('api/*')) {
            $request->headers->set('Accept', 'application/json');
        }
        $response = $next($request);
        $status = $response->getStatusCode();
        if ($status < 400) {
            return $response;
        }
        $messages = [
            401 => 'Cần đăng nhập.',
            429 => 'Quá nhiều yêu cầu. Vui lòng thử lại sau.',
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
            $headers = $response->headers->has('Retry-After')
                ? ['Retry-After' => $response->headers->get('Retry-After')] : [];
            return response()->json(['error' => [
                'code' => static::PREFIX.'_'.$status, 'message' => $message,
                'fields' => $exception instanceof \Illuminate\Validation\ValidationException ? $exception->errors() : (object) [],
                'trace_id' => (string) Str::uuid(), 'retryable' => in_array($status, [429, 503], true),
            ]], $status, $headers);
        }
        if ($request->isMethod('post') && in_array($status, [409,422,503])) {
            return back()->withErrors([$message])->withInput(
                $request->only(static::FORM_FIELDS)
            );
        }
        return $response;
    }
}
