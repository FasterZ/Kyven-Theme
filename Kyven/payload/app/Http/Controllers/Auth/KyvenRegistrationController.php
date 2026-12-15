<?php

namespace Pterodactyl\Http\Controllers\Auth;

use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Rules\Username;
use Pterodactyl\Services\Users\UserCreationService;

class KyvenRegistrationController extends Controller
{
    public function index(): View
    {
        return view('templates/auth.core');
    }

    public function store(Request $request, UserCreationService $creationService): JsonResponse
    {
        if (!(bool) config('kyven_auth.registration_enabled', true)) {
            return response()->json([
                'errors' => [['detail' => 'Registration is currently disabled.']],
            ], 403);
        }

        $email = $request->input('email');
        $username = $request->input('username');
        $firstName = $request->input('firstname');
        $lastName = $request->input('lastname');

        $values = [
            'email' => is_string($email) ? mb_strtolower(trim($email)) : $email,
            'username' => is_string($username) ? mb_strtolower(trim($username)) : $username,
            'firstname' => is_string($firstName) ? trim($firstName) : $firstName,
            'lastname' => is_string($lastName) ? trim($lastName) : $lastName,
        ];

        $validator = Validator::make($values, [
            'email' => ['required', 'string', 'email:strict', 'max:191', 'unique:users,email'],
            'username' => ['required', 'string', 'min:3', 'max:191', 'unique:users,username', new Username()],
            'firstname' => ['required', 'string', 'max:191'],
            'lastname' => ['required', 'string', 'max:191'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => collect($validator->errors()->all())
                    ->map(static fn (string $message): array => ['detail' => $message])
                    ->values(),
            ], 422);
        }

        $data = $validator->validated();
        $creationService->handle([
            'email' => $data['email'],
            'username' => $data['username'],
            'name_first' => $data['firstname'],
            'name_last' => $data['lastname'],
            'root_admin' => false,
        ]);

        return response()->json([
            'data' => [
                'message' => 'Your account has been created. A secure password setup link has been sent to your email address.',
            ],
        ], 201);
    }
}
