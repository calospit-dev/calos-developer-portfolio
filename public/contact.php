<?php
header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Metodo non consentito']);
    exit;
}

// Read raw JSON or form-encoded POST
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    $data = $_POST;
}

// Honeypot bot protection
if (!empty($data['website_trap'])) {
    // Bot detected, pretend success
    echo json_encode(['success' => true, 'message' => 'Messaggio inviato']);
    exit;
}

$nome = trim(strip_tags($data['nome'] ?? ''));
$email = trim(filter_var($data['email'] ?? '', FILTER_SANITIZE_EMAIL));
$ambito = trim(strip_tags($data['ambito'] ?? 'Generale'));
$messaggio = trim(strip_tags($data['messaggio'] ?? ''));

if (empty($nome) || empty($email) || empty($messaggio)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Tutti i campi obbligatori devono essere compilati.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Indirizzo email non valido.']);
    exit;
}

$to = getenv('CONTACT_TO_EMAIL') ?: 'contact@example.com';
$fromEmail = getenv('CONTACT_FROM_EMAIL') ?: 'no-reply@example.com';
$siteDomain = getenv('SITE_DOMAIN') ?: 'portfolio.example.com';
$subject = "Nuovo Contatto da {$siteDomain}: [{$ambito}] - {$nome}";

$emailBody = "Hai ricevuto un nuovo messaggio dal modulo contatti di {$siteDomain}:\n\n";
$emailBody .= "Nome / Azienda: {$nome}\n";
$emailBody .= "Email: {$email}\n";
$emailBody .= "Ambito: {$ambito}\n";
$emailBody .= "Data / Ora: " . date('Y-m-d H:i:s') . "\n\n";
$emailBody .= "Messaggio:\n";
$emailBody .= str_repeat('-', 40) . "\n";
$emailBody .= $messaggio . "\n";
$emailBody .= str_repeat('-', 40) . "\n";
$emailBody .= "IP Richiedente: " . ($_SERVER['REMOTE_ADDR'] ?? 'sconosciuto') . "\n";

$headers = [
    'From' => $fromEmail,
    'Reply-To' => $email,
    'X-Mailer' => 'PHP/' . phpversion(),
    'Content-Type' => 'text/plain; charset=UTF-8'
];

$mailSent = @mail($to, $subject, $emailBody, $headers);

// Log to internal file if possible
$logDir = __DIR__ . '/../logs';
if (!is_dir($logDir)) {
    @mkdir($logDir, 0755, true);
}
@file_put_contents(
    $logDir . '/contact_requests.log',
    "[" . date('Y-m-d H:i:s') . "] {$nome} ({$email}) - {$ambito}\n",
    FILE_APPEND
);

echo json_encode([
    'success' => true,
    'message' => 'Messaggio inviato con successo! Ti risponderò al più presto.',
    'mailSent' => $mailSent
]);
