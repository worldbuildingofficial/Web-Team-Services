<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

// Configure your Hostinger domain email address here (e.g. contact@yourdomain.com)
$TO_EMAIL = getenv('ENQUIRY_TO_EMAIL') ?: '';
$FROM_EMAIL = getenv('ENQUIRY_FROM_EMAIL') ?: ('noreply@' . preg_replace('/[^a-zA-Z0-9.-]/', '', $_SERVER['HTTP_HOST'] ?? 'webteamservices.com'));

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request payload.']);
    exit;
}

$fullName = trim((string)($data['fullName'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$company = trim((string)($data['company'] ?? ''));
$service = trim((string)($data['service'] ?? ''));
$budget = trim((string)($data['budget'] ?? ''));
$description = trim((string)($data['description'] ?? ''));
$website = trim((string)($data['website'] ?? ''));
$formStartedAt = $data['formStartedAt'] ?? null;

// Anti-spam honeypot & submission timing check
if ($website !== '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Submission rejected by spam protection.']);
    exit;
}

if (is_numeric($formStartedAt)) {
    $elapsedMs = (microtime(true) * 1000) - (float)$formStartedAt;
    if ($elapsedMs < 1200) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Submission was sent too quickly. Please review your details and submit again.']);
        exit;
    }
}

$allowedServices = [
    'Software Development',
    'Mobile App Development',
    'Website Development',
    'Digital Marketing',
    'SEO',
    'AI Cinematic Ads',
    'Other',
];

$fieldErrors = [];

if (mb_strlen($fullName) < 2 || mb_strlen($fullName) > 100) {
    $fieldErrors['fullName'] = 'Please enter your full name (2 to 100 characters).';
}

$phoneDigits = preg_replace('/\D/', '', $phone);
if (!preg_match('/^[+\d\s()-]+$/', $phone) || strlen($phoneDigits) < 8 || strlen($phoneDigits) > 15) {
    $fieldErrors['phone'] = 'Please enter a valid phone number (8 to 15 digits).';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 160) {
    $fieldErrors['email'] = 'Please enter a valid email address.';
}

if (!in_array($service, $allowedServices, true)) {
    $fieldErrors['service'] = 'Please select the required service.';
}

if (mb_strlen($description) < 15 || mb_strlen($description) > 2000) {
    $fieldErrors['description'] = 'Please describe your project (15 to 2000 characters).';
}

if (!empty($fieldErrors)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'error' => 'Please review the highlighted fields and try again.',
        'fieldErrors' => $fieldErrors,
    ]);
    exit;
}

// Simple file-based rate limiting per IP (max 5 submissions / 15 mins)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ipHash = hash('sha256', $ip);
$rateDir = dirname(__DIR__) . '/data';
$saved = false;

if (!is_dir($rateDir)) {
    @mkdir($rateDir, 0750, true);
}

$dataHtaccess = $rateDir . '/.htaccess';
if (is_dir($rateDir) && !file_exists($dataHtaccess)) {
    @file_put_contents($dataHtaccess, "Order allow,deny\nDeny from all\n");
}

$rateFile = $rateDir . '/rate_' . $ipHash . '.json';
$now = time();
$windowStart = $now - 900;
$timestamps = [];

if (file_exists($rateFile)) {
    $existing = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($existing)) {
        foreach ($existing as $ts) {
            if (is_int($ts) && $ts >= $windowStart) {
                $timestamps[] = $ts;
            }
        }
    }
}

if (count($timestamps) >= 5) {
    http_response_code(429);
    echo json_encode([
        'ok' => false,
        'error' => 'Too many enquiries sent from your network. Please wait a few minutes or contact us directly on WhatsApp.',
    ]);
    exit;
}

$timestamps[] = $now;
@file_put_contents($rateFile, json_encode($timestamps));

$enquiryId = 'WTS-' . strtoupper(bin2hex(random_bytes(4)));
$record = [
    'id' => $enquiryId,
    'receivedAt' => gmdate('c'),
    'fullName' => $fullName,
    'phone' => $phone,
    'email' => $email,
    'company' => $company !== '' ? $company : null,
    'service' => $service,
    'budget' => $budget !== '' ? $budget : null,
    'description' => $description,
];

$delivered = [];

$logFile = $rateDir . '/enquiries.jsonl';
if (is_dir($rateDir) && @file_put_contents($logFile, json_encode($record, JSON_UNESCAPED_SLASHES) . "\n", FILE_APPEND | LOCK_EX) !== false) {
    $delivered[] = 'server-storage';
}

if ($TO_EMAIL !== '' && filter_var($TO_EMAIL, FILTER_VALIDATE_EMAIL)) {
    $safeSubjectService = str_replace(["\r", "\n"], '', $service);
    $safeReplyTo = str_replace(["\r", "\n"], '', $email);
    $subject = "[Web Team Services] New {$safeSubjectService} Enquiry ({$enquiryId})";
    $body = implode("\n", [
        "Enquiry ID: {$enquiryId}",
        "Received: {$record['receivedAt']}",
        "Full Name: {$fullName}",
        "Phone: {$phone}",
        "Email: {$email}",
        "Company: " . ($company !== '' ? $company : 'Not provided'),
        "Required Service: {$service}",
        "Project Budget: " . ($budget !== '' ? $budget : 'Not specified'),
        "",
        "Project Description:",
        $description,
    ]);
    $headers = implode("\r\n", [
        "From: Web Team Services <{$FROM_EMAIL}>",
        "Reply-To: {$safeReplyTo}",
        "Content-Type: text/plain; charset=UTF-8",
    ]);
    if (@mail($TO_EMAIL, $subject, $body, $headers)) {
        $delivered[] = 'email';
    }
}

if (empty($delivered)) {
    http_response_code(503);
    echo json_encode([
        'ok' => false,
        'error' => 'Enquiry delivery service is currently unavailable. Please send your project details directly via WhatsApp using the button below.',
    ]);
    exit;
}

http_response_code(200);
echo json_encode([
    'ok' => true,
    'id' => $enquiryId,
    'message' => 'Thank you. Your project enquiry has been received by Web Team Services. Our team will reach out shortly.',
]);
