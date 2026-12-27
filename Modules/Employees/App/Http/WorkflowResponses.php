<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http;

use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Resources\Json\ResourceCollection;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/**
 * Contract 2.0.0 response envelope for HR-FR-01…HR-FR-04 (see Docs/Architecture/API.md §1):
 * success `{ data, meta: { request_id, version } }`
 * error   `{ error: { code, message, fields, trace_id, retryable } }`
 */
abstract class WorkflowResponses
{
    public const CONTRACT_VERSION = '2.0.0';

    protected const PREFIX = 'HR';

    protected const FORM_FIELDS = [];

    /**
     * Semantic error codes: never derived from the HTTP status alone (API.md §4).
     */
    protected const ERROR_CODES = [
        400 => 'BAD_REQUEST',
        401 => 'UNAUTHENTICATED',
        403 => 'FORBIDDEN',
        404 => 'NOT_FOUND',
        405 => 'METHOD_NOT_ALLOWED',
        409 => 'CONFLICT',
        422 => 'VALIDATION_FAILED',
        429 => 'RATE_LIMITED',
        500 => 'SERVER_ERROR',
        503 => 'SERVICE_UNAVAILABLE',
    ];

    /**
     * @return array{request_id: string, version: string}
     */
    public static function meta(): array
    {
        return ['request_id' => (string) Str::uuid(), 'version' => self::CONTRACT_VERSION];
    }

    public static function success(mixed $data, array $meta = []): JsonResponse
    {
        return response()->json(['data' => $data, 'meta' => $meta + self::meta()]);
    }

    /**
     * Single resource: keeps every resource field, adds the shared `meta` block.
     */
    public static function resource(JsonResource $resource, int $status = 200): JsonResponse
    {
        return $resource->additional(['meta' => self::meta()])->response()->setStatusCode($status);
    }

    /**
     * Resource collection: keeps resource fields (and pagination meta when paginated).
     */
    public static function collection(ResourceCollection $collection): JsonResponse
    {
        return $collection->additional(['meta' => self::meta()])->response();
    }

    /**
     * @param  array<string, mixed>  $fields  field-level errors, empty when none
     * @param  array<string, string>  $headers
     */
    public static function error(
        string $code,
        string $message,
        array $fields = [],
        int $status = 422,
        bool $retryable = false,
        array $headers = [],
    ): JsonResponse {
        return response()->json(['error' => [
            'code' => $code,
            'message' => $message,
            'fields' => $fields === [] ? (object) [] : $fields,
            'trace_id' => (string) Str::uuid(),
            'retryable' => $retryable,
        ]], $status, $headers);
    }

    public static function errorCodeFor(int $status): string
    {
        $semantic = self::ERROR_CODES[$status] ?? 'REQUEST_FAILED';

        return static::PREFIX.'_'.$semantic;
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
            return self::error(
                code: static::errorCodeFor($status),
                message: $message,
                fields: $exception instanceof \Illuminate\Validation\ValidationException ? $exception->errors() : [],
                status: $status,
                retryable: in_array($status, [429, 503], true),
                headers: $headers,
            );
        }
        if ($request->isMethod('post') && in_array($status, [409,422,503])) {
            return back()->withErrors([$message])->withInput(
                $request->only(static::FORM_FIELDS)
            );
        }
        return $response;
    }
}
