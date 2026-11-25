<?php
/**
 * POST /api/public/requests op Plesk.
 *
 * Zelfde invoer als de Worker-versie, zodat de site niet hoeft te weten op welke
 * hosting hij draait. De aanvraag wordt bewaard in api/data/requests.jsonl en per
 * mail naar de trainer gestuurd.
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
// Honeypot: onzichtbaar veld dat een mens nooit invult.
if (clean_line($body['website'] ?? '') !== '') {
    respond(400, ['error' => 'invalid_body', 'message' => 'Het formulier kon niet worden verwerkt.']);
}
if (!allow_submission('request')) {
    respond(429, ['error' => 'rate_limited', 'message' => 'Je hebt net al een aanvraag verstuurd. Probeer het over tien minuten opnieuw.']);
}

$errors = [];

$type = in_array($body['type'] ?? '', ['proefles', 'inschrijving'], true) ? (string) $body['type'] : null;
if ($type === null) {
    $errors['type'] = 'Kies of je een training wilt plannen of je wilt inschrijven.';
}

$programmeId = clean_line($body['programmeId'] ?? '', 80);
if ($programmeId === '') {
    $errors['programmeId'] = 'Kies een training uit het aanbod.';
}
$programmeTitle = clean_line($body['programmeTitle'] ?? '', 120) ?: 'Training';

$input = is_array($body['participants'] ?? null) ? $body['participants'] : [];
$participants = [];
if (count($input) === 0) {
    $errors['participants'] = 'Geef aan met hoeveel personen je komt tennissen.';
} elseif (count($input) > MAX_PARTICIPANTS) {
    $errors['participants'] = 'Vul maximaal ' . MAX_PARTICIPANTS . ' personen in; voor een grotere groep kun je contact opnemen.';
}
foreach (array_slice($input, 0, MAX_PARTICIPANTS) as $index => $person) {
    $name = clean_line(is_array($person) ? ($person['name'] ?? '') : '', 80);
    if (mb_strlen($name) < 2) {
        $errors['participants.' . $index . '.name'] = 'Vul de naam van deze persoon in.';
    }

    // De site stuurt de leeftijd als getal, een ouder formulier als tekst.
    $rawAge = is_array($person) ? ($person['age'] ?? '') : '';
    $rawAge = is_int($rawAge) || is_float($rawAge) ? (string) (int) $rawAge : clean_line($rawAge, 3);
    $age = null;
    if ($rawAge === '') {
        $errors['participants.' . $index . '.age'] = 'Vul de leeftijd in.';
    } elseif (!preg_match('/^\d{1,3}$/', $rawAge) || (int) $rawAge < 3 || (int) $rawAge > 100) {
        $errors['participants.' . $index . '.age'] = 'Vul een leeftijd tussen 3 en 100 jaar in.';
    } else {
        $age = (int) $rawAge;
    }

    $experience = clean_line(is_array($person) ? ($person['experience'] ?? '') : '', 20);
    if (!isset(EXPERIENCE_LABELS[$experience])) {
        $errors['participants.' . $index . '.experience'] = 'Kies de speelervaring van deze persoon.';
    }

    $participants[] = ['name' => $name, 'age' => $age, 'experience' => $experience];
}

$locationName = clean_multiline($body['locationName'] ?? '', 160);
$courtType = clean_line($body['courtType'] ?? '', 20) ?: 'geen_voorkeur';
if (!isset(COURT_LABELS[$courtType])) {
    $errors['courtType'] = 'Kies een binnenbaan, een buitenbaan of geen voorkeur.';
}

$preferredDate = clean_line($body['preferredDate'] ?? '', 10);
$date = DateTime::createFromFormat('!Y-m-d', $preferredDate);
if ($preferredDate === '') {
    $errors['preferredDate'] = 'Kies een gewenste startdatum in de agenda.';
} elseif (!$date || $date->format('Y-m-d') !== $preferredDate) {
    $errors['preferredDate'] = 'Deze datum bestaat niet. Kies een datum in de agenda.';
} else {
    $today = new DateTime('today');
    $max = (new DateTime('today'))->modify('+120 days');
    if ($date < $today) {
        $errors['preferredDate'] = 'Kies een datum vanaf vandaag.';
    } elseif ($date > $max) {
        $errors['preferredDate'] = 'Kies een datum binnen vier maanden.';
    }
}

$preferredSlot = clean_line($body['preferredSlot'] ?? '', 20);
if (!isset(SLOT_LABELS[$preferredSlot])) {
    $errors['preferredSlot'] = 'Kies een voorkeursmoment of "Geen voorkeur".';
}

$message = clean_multiline($body['message'] ?? '', 1000);

$contactName = clean_line($body['contactName'] ?? '', 80);
if (mb_strlen($contactName) < 2) {
    $errors['contactName'] = 'Vul de naam van de contactpersoon in.';
}

$contactEmail = strtolower(clean_line($body['contactEmail'] ?? '', 160));
if ($contactEmail === '') {
    $errors['contactEmail'] = 'Vul een e-mailadres in.';
} elseif (!is_email($contactEmail)) {
    $errors['contactEmail'] = 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.';
}

$contactPhone = clean_line($body['contactPhone'] ?? '', 25);
if ($contactPhone !== '' && !is_phone($contactPhone)) {
    $errors['contactPhone'] = 'Vul een telefoonnummer met alleen cijfers, spaties of een +.';
}

$isGuardian = !empty($body['isGuardian']);
foreach ($participants as $person) {
    if ($person['age'] !== null && $person['age'] < 18 && !$isGuardian) {
        $errors['isGuardian'] = 'Vul de gegevens van een ouder of verzorger in voor een deelnemer onder 18 jaar.';
        break;
    }
}

if (empty($body['privacyAccepted'])) {
    $errors['privacyAccepted'] = 'Je moet akkoord gaan met de privacyverklaring.';
}

if ($errors !== [] || $type === null) {
    respond(400, ['error' => 'validation', 'errors' => $errors]);
}

$ref = reference($type === 'proefles' ? 'PL' : 'IN');
$stamp = date('c');

$people = [];
foreach ($participants as $person) {
    $details = [];
    if ($person['age'] !== null) {
        $details[] = $person['age'] . ' jaar';
    }
    if (isset(EXPERIENCE_LABELS[$person['experience']])) {
        $details[] = EXPERIENCE_LABELS[$person['experience']];
    }
    $people[] = $details === [] ? $person['name'] : $person['name'] . ' (' . implode(', ', $details) . ')';
}

$court = trim(($locationName !== '' ? $locationName . ' · ' : '') . COURT_LABELS[$courtType], ' ·');
$subject = ($type === 'inschrijving' ? 'Nieuwe inschrijving ' : 'Nieuwe aanvraag ') . $ref . ' · ' . $programmeTitle;

$rows = [
    'Aanvraagnummer' => $ref,
    'Soort' => $type === 'inschrijving' ? 'Inschrijving' : 'Proefles / training',
    'Training' => $programmeTitle,
    'Deelnemers' => implode("\n", $people),
    'Baan' => $court,
    'Voorkeursdag' => format_date($preferredDate) ?? 'Nog niet bekend',
    'Voorkeursmoment' => SLOT_LABELS[$preferredSlot],
    'Contactpersoon' => $contactName,
    'E-mail' => $contactEmail,
    'Telefoon' => $contactPhone !== '' ? $contactPhone : 'Niet opgegeven',
    'Ouder of verzorger' => $isGuardian ? 'Ja' : 'Nee',
    'Toelichting' => $message !== '' ? $message : 'Geen',
];

$mailed = send_mail(
    TRAINER_EMAIL,
    $subject,
    notification_html('Nieuwe aanvraag', $programmeTitle, $ref, $rows),
    $contactEmail
);

$confirmation = request_confirmation([
    'reference' => $ref,
    'type' => $type,
    'programmeTitle' => $programmeTitle,
    'participants' => $participants,
    'locationName' => $locationName,
    'courtType' => $courtType,
    'preferredDate' => $preferredDate,
    'preferredSlot' => $preferredSlot,
    'contactName' => $contactName,
    'locale' => clean_line($body['locale'] ?? 'nl', 5),
]);
$confirmationSent = send_mail($contactEmail, $confirmation['subject'], $confirmation['html'], SCHOOL_EMAIL);

store('requests', [
    'reference' => $ref,
    'type' => $type,
    'programme_id' => $programmeId,
    'programme_title' => $programmeTitle,
    'participants' => $participants,
    'location_name' => $locationName,
    'court_type' => $courtType,
    'preferred_date' => $preferredDate,
    'preferred_slot' => $preferredSlot,
    'message' => $message,
    'contact_name' => $contactName,
    'contact_email' => $contactEmail,
    'contact_phone' => $contactPhone,
    'is_guardian' => $isGuardian,
    'locale' => clean_line($body['locale'] ?? 'nl', 2),
    'created_at' => $stamp,
    'notified' => $mailed,
    'confirmation_sent' => $confirmationSent,
]);

respond(201, [
    'request' => [
        'reference' => $ref,
        'type' => $type,
        'status' => 'nieuw',
        'programmeTitle' => $programmeTitle,
        'studentName' => $participants[0]['name'] ?? $contactName,
        'participants' => $participants,
        'locationName' => $locationName !== '' ? $locationName : null,
        'courtType' => $courtType,
        'preferredDate' => $preferredDate,
        'preferredSlot' => $preferredSlot,
        'contactEmail' => $contactEmail,
        // De bevestiging gaat direct mee; lukt de mail niet, dan zegt de site dat.
        'confirmationEmail' => $confirmationSent ? 'sent' : 'failed',
    ],
]);
