<?php
/**
 * POST /api/public/messages op Plesk.
 *
 * Contactberichten worden bewaard in api/data/messages.jsonl en per mail naar de
 * trainer gestuurd, met het adres van de bezoeker als reply-to.
 */

declare(strict_types=1);

require __DIR__ . '/../_lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    respond(405, ['error' => 'method', 'message' => 'Alleen POST wordt ondersteund.']);
}
if (!same_origin()) {
    respond(403, ['error' => 'cross_origin', 'message' => 'Verzoek vanaf een andere origin geweigerd.']);
}

$body = request_body();
if ($body === null) {
    respond(400, ['error' => 'invalid_body', 'message' => 'Het formulier kon niet worden gelezen. Probeer het opnieuw.']);
}
if (clean_line($body['website'] ?? '') !== '') {
    respond(400, ['error' => 'invalid_body', 'message' => 'Het formulier kon niet worden verwerkt.']);
}
if (!allow_submission('message')) {
    respond(429, ['error' => 'rate_limited', 'message' => 'Je hebt net al een bericht verstuurd. Probeer het over tien minuten opnieuw.']);
}

$errors = [];

$name = clean_line($body['name'] ?? '', 80);
if (mb_strlen($name) < 2) {
    $errors['name'] = 'Vul je naam in.';
}

$email = strtolower(clean_line($body['email'] ?? '', 160));
if ($email === '') {
    $errors['email'] = 'Vul een e-mailadres in.';
} elseif (!is_email($email)) {
    $errors['email'] = 'Vul een geldig e-mailadres in.';
}

$phone = clean_line($body['phone'] ?? '', 25);
if ($phone !== '' && !is_phone($phone)) {
    $errors['phone'] = 'Vul een telefoonnummer met alleen cijfers, spaties of een +.';
}

$subject = clean_line($body['subject'] ?? '', 120);
if (mb_strlen($subject) < 3) {
    $errors['subject'] = 'Waar gaat je bericht over?';
}

$text = clean_multiline($body['body'] ?? '', 2000);
if (mb_strlen($text) < 10) {
    $errors['body'] = 'Schrijf je vraag in minimaal 10 tekens.';
}

if (empty($body['privacyAccepted'])) {
    $errors['privacyAccepted'] = 'Je moet akkoord gaan met de privacyverklaring.';
}

if ($errors !== []) {
    respond(400, ['error' => 'validation', 'errors' => $errors]);
}

$ref = reference('MB');
$stamp = date('c');

$mailed = send_mail(
    TRAINER_EMAIL,
    'Nieuw contactbericht ' . $ref . ' · ' . $subject,
    notification_html('Nieuw contactbericht', $subject, $ref, [
        'Referentie' => $ref,
        'Onderwerp' => $subject,
        'Naam' => $name,
        'E-mail' => $email,
        'Telefoon' => $phone !== '' ? $phone : 'Niet opgegeven',
        'Bericht' => $text,
    ]),
    $email
);

store('messages', [
    'reference' => $ref,
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'subject' => $subject,
    'body' => $text,
    'created_at' => $stamp,
    'notified' => $mailed,
]);

respond(201, ['message' => ['reference' => $ref]]);
