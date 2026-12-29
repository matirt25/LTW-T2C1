<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Modules\Employees\App\Services\Dashboard\EmployeesDashboardQueryService;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

final class EmployeesHubController extends Controller
{
    public function __construct(
        private readonly EmployeesDashboardQueryService $dashboardQueries,
    ) {}

    /**
     * UI-02: ACL-scoped Employees Overview Dashboard & UC-01..UC-07 Navigation Hub.
     */
    public function dashboard(Request $request): View
    {
        return view('employees::dashboard.index', [
            'metrics' => $this->dashboardQueries->summaryForUser($request->user()),
        ]);
    }

    /**
     * Week 2 Unified ReactJS + Tailwind UX/UI Prototype Studio (UC-01..UC-07 & UI-01..UI-11).
     * Strictly read-only client-state interactive prototype; no DB mutations or fake AI claims.
     */
    public function uxStudioMock(Request $request): View
    {
        return view('employees::mocks.studio', [
            'reactContext' => $this->reactContext($request),
        ]);
    }

    /**
     * UC-05 (HR-FR-05 / HR-MF-05): ReactJS UX/UI Mock for Offboarding & Handover.
     * Strictly read-only specification prototype; no DB mutations or fake revocations.
     */
    public function offboardingMock(Request $request): View
    {
        return view('employees::mocks.offboarding', [
            'reactContext' => $this->reactContext($request),
        ]);
    }

    /**
     * UC-06 (HR-FR-06 / HR-AI-01): ReactJS UX/UI Mock for AI Skill Extraction.
     * Strictly read-only specification prototype; never fabricates G0-G4 AI model results.
     */
    public function skillsAiMock(Request $request): View
    {
        return view('employees::mocks.skills-ai', [
            'reactContext' => $this->reactContext($request),
        ]);
    }

    /**
     * UC-07 (HR-FR-07 / HR-AI-02): ReactJS UX/UI Mock for AI Course Recommendation.
     * Strictly read-only specification prototype; never fabricates G0-G4 AI model results.
     */
    public function trainingAiMock(Request $request): View
    {
        return view('employees::mocks.training-ai', [
            'reactContext' => $this->reactContext($request),
        ]);
    }

    /**
     * Serve compiled Vite/React assets strictly inside Modules/Employees/Resources/js/dist/.
     */
    public function asset(string $file): BinaryFileResponse
    {
        $allowlist = [
            'employees-mocks.js' => 'application/javascript; charset=UTF-8',
        ];
        abort_unless(isset($allowlist[$file]), 404);

        $path = base_path('Modules/Employees/Resources/js/dist/'.$file);
        abort_unless(is_file($path), 404);

        return response()->file($path, [
            'Content-Type' => $allowlist[$file],
            'Cache-Control' => 'no-store, max-age=0',
        ]);
    }

    /**
     * Minimal non-sensitive viewer context passed to React mock components.
     *
     * @return array<string, string|null>
     */
    private function reactContext(Request $request): array
    {
        $user = $request->user();

        return [
            'actorName' => $user?->name,
        ];
    }
}
