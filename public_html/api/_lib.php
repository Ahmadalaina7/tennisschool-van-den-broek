<?php
/**
 * Hulpjes voor de twee formulier-eindpunten op Plesk.
 *
 * Op deze hosting draait geen Worker, dus handelt PHP de inzendingen af:
 * controleren, op de server bewaren en per mail doorsturen. De reacties lijken
 * op die van de Worker, zodat de site in beide gevallen hetzelfde werkt.
 *
 * Aanpassen: TRAINER_EMAIL hieronder is het adres dat de seintjes ontvangt.
 */

declare(strict_types=1);

const SCHOOL_NAME = 'Tennisschool R.W. van den Broek';
const TRAINER_EMAIL = 'vdbroek2026@outlook.com';
const MAX_PARTICIPANTS = 6;

const EXPERIENCE_LABELS = [
    'nog_nooit' => 'Nog nooit tennis gespeeld',
    'beginnend' => 'Net begonnen',
    'gemiddeld' => 'Speel al een tijdje',
    'gevorderd' => 'Ervaren speler',
];

const COURT_LABELS = [
    'binnen' => 'Binnenbaan (overdekt)',
    'buiten' => 'Buitenbaan',
    'geen_voorkeur' => 'Geen voorkeur',
];

const SLOT_LABELS = [
    'ochtend' => 'Ochtend',
    'middag' => 'Middag',
    'avond' => 'Avond',
    'geen_voorkeur' => 'Geen voorkeur',
];

/** Het adres van de school: afzender van de bevestiging en reply-to daarvan. */
const SCHOOL_EMAIL = TRAINER_EMAIL;
const SCHOOL_PHONE = '06 11 36 13 74';
const SCHOOL_URL = 'https://tennisschoolvandenbroek.nl';
const SCHOOL_ADDRESS = 'Gerbrandystraat 89, 4384 ND Vlissingen';
const SCHOOL_SLOGAN = 'Elke slag met een plan.';

/**
 * Teksten van de bevestigingsmail aan de bezoeker, per taal. Dezelfde teksten
 * als in src/worker/mail.ts, zodat de mail op Plesk en op de Worker gelijk is.
 */
const MAIL_COPY = [
    'nl' => [
        'subject' => 'Je aanvraag {ref} is ontvangen',
        'greeting' => 'Hallo {name},',
        'intro' => 'Je aanvraag is binnen bij de tennisschool. Hieronder staat wat je hebt doorgegeven.',
        'reference' => 'Aanvraagnummer',
        'kind' => 'Soort',
        'training' => 'Training',
        'who' => 'Deelnemer',
        'court' => 'Baan',
        'day' => 'Voorkeursdag',
        'slot' => 'Voorkeursmoment',
        'next_title' => 'Wat gebeurt er nu?',
        'next' => 'De trainer bekijkt je aanvraag en neemt binnen één werkdag contact op over de indeling, de baan en het definitieve moment. Je voorkeursdag is nog geen bevestigde afspraak.',
        'questions' => 'Vragen? Antwoord op deze e-mail of bel {phone}. Noem je aanvraagnummer erbij.',
        'kinds' => ['proefles' => 'Training', 'inschrijving' => 'Inschrijving'],
        'courts' => COURT_LABELS,
        'slots' => SLOT_LABELS,
        'none' => 'Nog niet bekend',
        'months' => ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    ],
    'en' => [
        'subject' => 'Your request {ref} has been received',
        'greeting' => 'Hello {name},',
        'intro' => 'Your request has arrived at the tennis school. Below is what you sent us.',
        'reference' => 'Request number',
        'kind' => 'Type',
        'training' => 'Training',
        'who' => 'Participant',
        'court' => 'Court',
        'day' => 'Preferred day',
        'slot' => 'Preferred time',
        'next_title' => 'What happens next?',
        'next' => 'The coach reviews your request and contacts you within one working day about the group, the court and the final time. Your preferred day is not a confirmed appointment yet.',
        'questions' => 'Questions? Reply to this email or call {phone}. Mention your request number.',
        'kinds' => ['proefles' => 'Training', 'inschrijving' => 'Enrolment'],
        'courts' => ['binnen' => 'Indoor court', 'buiten' => 'Outdoor court', 'geen_voorkeur' => 'No preference'],
        'slots' => ['ochtend' => 'Morning', 'middag' => 'Afternoon', 'avond' => 'Evening', 'geen_voorkeur' => 'No preference'],
        'none' => 'Not known yet',
        'months' => ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ],
    'de' => [
        'subject' => 'Deine Anfrage {ref} ist eingegangen',
        'greeting' => 'Hallo {name},',
        'intro' => 'Deine Anfrage ist bei der Tennisschule eingegangen. Unten steht, was du übermittelt hast.',
        'reference' => 'Anfragenummer',
        'kind' => 'Art',
        'training' => 'Training',
        'who' => 'Teilnehmer',
        'court' => 'Platz',
        'day' => 'Wunschtag',
        'slot' => 'Wunschzeit',
        'next_title' => 'Wie geht es weiter?',
        'next' => 'Der Trainer prüft deine Anfrage und meldet sich innerhalb eines Werktags zu Einteilung, Platz und endgültigem Termin. Dein Wunschtag ist noch keine bestätigte Verabredung.',
        'questions' => 'Fragen? Antworte auf diese E-Mail oder rufe {phone} an. Nenne dabei deine Anfragenummer.',
        'kinds' => ['proefles' => 'Training', 'inschrijving' => 'Anmeldung'],
        'courts' => ['binnen' => 'Hallenplatz', 'buiten' => 'Außenplatz', 'geen_voorkeur' => 'Keine Präferenz'],
        'slots' => ['ochtend' => 'Morgen', 'middag' => 'Nachmittag', 'avond' => 'Abend', 'geen_voorkeur' => 'Keine Präferenz'],
        'none' => 'Noch nicht bekannt',
        'months' => ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ],
];

/** Stuurt een JSON-antwoord en stopt. */
function respond(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Leest de JSON-body; null als het geen object is. */
function request_body(): ?array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || $raw === '') {
        return null;
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : null;
}

/**
 * Formulieren mogen alleen vanaf deze site komen. Een browser stuurt bij een
 * POST altijd een Origin; die moet bij dit domein horen.
 */
function same_origin(): bool
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin === '') {
        return false;
    }
    $parts = parse_url($origin);
    $host = $parts['host'] ?? '';
    $port = isset($parts['port']) ? ':' . $parts['port'] : '';
    $requestHost = $_SERVER['HTTP_HOST'] ?? '';
    return $host !== '' && strcasecmp($host . $port, $requestHost) === 0;
}

function client_ip(): string
{
    return $_SERVER['REMOTE_ADDR'] ?? 'onbekend';
}

/** Eén regel tekst, zonder dubbele spaties. */
function clean_line($value, int $max = 200): string
{
    $text = is_string($value) ? preg_replace('/\s+/u', ' ', $value) : '';
    return mb_substr(trim((string) $text), 0, $max);
}

/** Meerdere regels blijven bewaard. */
function clean_multiline($value, int $max = 2000): string
{
    if (!is_string($value)) {
        return '';
    }
    $text = str_replace("\r\n", "\n", $value);
    return mb_substr(trim($text), 0, $max);
}

function is_email(string $value): bool
{
    return (bool) filter_var($value, FILTER_VALIDATE_EMAIL);
}

function is_phone(string $value): bool
{
    return (bool) preg_match('/^[0-9+()\s.\-]{6,25}$/', $value);
}

/** Referentie in de vorm PL-261117-ABCD, net als bij de Worker. */
function reference(string $prefix): string
{
    $alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    $code = '';
    for ($i = 0; $i < 4; $i++) {
        $code .= $alphabet[random_int(0, strlen($alphabet) - 1)];
    }
    return $prefix . '-' . date('ymd') . '-' . $code;
}

/**
 * Map met inzendingen. Bij voorkeur buiten de webroot, zodat de bestanden nooit
 * via een URL te openen zijn. Lukt dat niet (open_basedir of rechten), dan
 * blijft de map binnen de site staan en wordt hij hard dichtgezet.
 *
 * Volgorde: TENNISSCHOOL_DATA_DIR uit de omgeving, dan één map boven de
 * webroot, dan api/data.
 */
function data_dir(): string
{
    static $resolved = null;
    if ($resolved !== null) {
        return $resolved;
    }

    $docroot = realpath($_SERVER['DOCUMENT_ROOT'] ?? '') ?: '';
    $candidates = [];

    $configured = trim((string) getenv('TENNISSCHOOL_DATA_DIR'));
    if ($configured !== '') {
        $candidates[] = $configured;
    }
    if ($docroot !== '') {
        $candidates[] = dirname($docroot) . '/tennisschool-inzendingen';
    }
    $candidates[] = __DIR__ . '/data';

    foreach ($candidates as $dir) {
        if (!is_dir($dir) && !@mkdir($dir, 0700, true)) {
            continue;
        }
        if (!is_writable($dir)) {
            continue;
        }
        protect_dir($dir);
        return $resolved = rtrim($dir, '/\\');
    }

    throw new RuntimeException('Geen schrijfbare map voor inzendingen gevonden.');
}

/**
 * Zet de map dicht: geen HTTP-toegang, geen mapindex en bestanden alleen
 * leesbaar voor de gebruiker van de site. Werkt ook als de map onverhoopt
 * binnen de webroot staat.
 */
function protect_dir(string $dir): void
{
    $guard = $dir . '/.htaccess';
    if (!is_file($guard)) {
        file_put_contents($guard, "Require all denied\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n");
        @chmod($guard, 0600);
    }
    $index = $dir . '/index.html';
    if (!is_file($index)) {
        file_put_contents($index, "<!doctype html><meta charset=\"utf-8\"><title>403</title><p>Geen toegang.</p>\n");
        @chmod($index, 0600);
    }
    @chmod($dir, 0700);
}

/** Bewaart de inzending als regel in een JSONL-bestand, als achtervang naast de mail. */
function store(string $name, array $row): void
{
    try {
        $file = data_dir() . '/' . $name . '.jsonl';
        $line = json_encode($row, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
        file_put_contents($file, $line, FILE_APPEND | LOCK_EX);
        @chmod($file, 0600);
    } catch (Throwable $error) {
        // De mail is belangrijker dan de kopie: nooit de inzending laten klappen.
        error_log('Inzending niet bewaard: ' . $error->getMessage());
    }
}

/** Hooguit $max inzendingen per IP per tien minuten. */
function allow_submission(string $bucket, int $max = 6): bool
{
    try {
        $dir = data_dir() . '/rate';
        if (!is_dir($dir)) {
            mkdir($dir, 0700, true);
        }
        $file = $dir . '/' . sha1($bucket . '|' . client_ip()) . '.txt';
        $now = time();
        $recent = [];
        if (is_file($file)) {
            foreach (explode("\n", (string) file_get_contents($file)) as $line) {
                $stamp = (int) $line;
                if ($stamp > $now - 600) {
                    $recent[] = $stamp;
                }
            }
        }
        if (count($recent) >= $max) {
            return false;
        }
        $recent[] = $now;
        file_put_contents($file, implode("\n", $recent), LOCK_EX);
        @chmod($file, 0600);
        return true;
    } catch (Throwable $error) {
        // Zonder teller liever doorlaten dan een echte bezoeker blokkeren.
        error_log('Rate limit niet beschikbaar: ' . $error->getMessage());
        return true;
    }
}

function escape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Datum als "3 december 2026", zonder tijdzone-verschuiving. */
function format_date(string $value): ?string
{
    $date = DateTime::createFromFormat('!Y-m-d', $value);
    if (!$date || $date->format('Y-m-d') !== $value) {
        return null;
    }
    $months = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
    return $date->format('j') . ' ' . $months[(int) $date->format('n') - 1] . ' ' . $date->format('Y');
}

/** Taal van de bevestigingsmail: Nederlands, Engels of Duits. */
function mail_locale($value): string
{
    $code = strtolower(substr(clean_line($value, 5), 0, 2));
    return $code === 'en' || $code === 'de' ? $code : 'nl';
}

/** Datum als "3 december 2026" / "3 December 2026" / "3. Dezember 2026". */
function format_date_locale(string $value, string $locale): ?string
{
    $date = DateTime::createFromFormat('!Y-m-d', $value);
    if (!$date || $date->format('Y-m-d') !== $value) {
        return null;
    }
    $months = MAIL_COPY[$locale]['months'] ?? MAIL_COPY['nl']['months'];
    $day = $date->format('j') . ($locale === 'de' ? '.' : '');
    return $day . ' ' . $months[(int) $date->format('n') - 1] . ' ' . $date->format('Y');
}

/**
 * Bevestiging aan de bezoeker, in de taal van het formulier, met de gegevens van
 * de aanvraag. Los van het versturen opgebouwd, net als in de Worker-versie.
 */
function request_confirmation(array $request): array
{
    $locale = mail_locale((string) ($request['locale'] ?? 'nl'));
    $copy = MAIL_COPY[$locale];

    $people = [];
    foreach ($request['participants'] as $person) {
        $age = isset($person['age']) && $person['age'] !== null ? ' (' . (int) $person['age'] . ')' : '';
        $people[] = $person['name'] . $age;
    }

    $location = (string) ($request['locationName'] ?? '');
    $court = trim(
        ($location !== '' ? $location . ' · ' : '')
        . ($copy['courts'][$request['courtType']] ?? $copy['courts']['geen_voorkeur']),
        ' ·'
    );

    $rows = [
        $copy['reference'] => (string) $request['reference'],
        $copy['kind'] => $copy['kinds'][$request['type']] ?? $copy['kinds']['proefles'],
        $copy['training'] => (string) $request['programmeTitle'],
        $copy['who'] => implode(', ', $people),
        $copy['court'] => $court,
        $copy['day'] => format_date_locale((string) $request['preferredDate'], $locale) ?? $copy['none'],
        $copy['slot'] => $copy['slots'][$request['preferredSlot']] ?? $copy['slots']['geen_voorkeur'],
    ];

    $subject = strtr($copy['subject'], ['{ref}' => (string) $request['reference']]);
    $greeting = strtr($copy['greeting'], ['{name}' => (string) $request['contactName']]);
    $questions = strtr($copy['questions'], ['{phone}' => SCHOOL_PHONE]);

    $lines = [$greeting, '', $copy['intro'], ''];
    foreach ($rows as $label => $value) {
        $lines[] = $label . ': ' . $value;
    }
    $lines[] = '';
    $lines[] = $copy['next_title'];
    $lines[] = $copy['next'];
    $lines[] = '';
    $lines[] = $questions;
    $lines[] = '';
    $lines[] = SCHOOL_SLOGAN;
    $lines[] = SCHOOL_NAME;
    $lines[] = SCHOOL_ADDRESS;
    $lines[] = SCHOOL_URL;

    $cells = '';
    foreach ($rows as $label => $value) {
        $cells .= '<tr>'
            . '<td style="padding:9px 12px 9px 0;color:#5b6b5f;vertical-align:top;white-space:nowrap;">' . escape((string) $label) . '</td>'
            . '<td style="padding:9px 0;font-weight:600;color:#123f2d;">' . escape((string) $value) . '</td>'
            . '</tr>';
    }

    $html = '<!doctype html><html lang="' . escape($locale) . '"><body style="margin:0;padding:0;background:#f2f4ee;color:#123f2d;font-family:system-ui,-apple-system,\'Segoe UI\',sans-serif;">'
        . '<div style="max-width:560px;margin:0 auto;padding:28px 18px 36px;">'
        . '<p style="margin:0 0 18px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#5b6b5f;">TENNISSCHOOL</p>'
        . '<div style="border-radius:24px;background:#ffffff;padding:26px 24px;border:1px solid #dfe4d8;">'
        . '<h1 style="margin:0 0 14px;font-size:22px;line-height:1.25;color:#123f2d;">' . escape($subject) . '</h1>'
        . '<p style="margin:0 0 18px;font-size:15px;line-height:1.6;">' . escape($greeting) . '</p>'
        . '<p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#3c4a3f;">' . escape($copy['intro']) . '</p>'
        . '<table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">' . $cells . '</table>'
        . '<div style="margin:22px 0 0;border-top:1px solid #e6eadd;padding-top:18px;">'
        . '<p style="margin:0 0 6px;font-size:14px;font-weight:600;">' . escape($copy['next_title']) . '</p>'
        . '<p style="margin:0;font-size:14px;line-height:1.6;color:#3c4a3f;">' . escape($copy['next']) . '</p>'
        . '</div>'
        . '<p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:#3c4a3f;">' . escape($questions) . '</p>'
        . '</div>'
        . '<p style="margin:20px 4px 0;font-size:13px;line-height:1.6;color:#5b6b5f;">'
        . escape(SCHOOL_SLOGAN) . '<br />' . escape(SCHOOL_NAME) . '<br />'
        . escape(SCHOOL_ADDRESS) . '<br />'
        . '<a href="' . escape(SCHOOL_URL) . '" style="color:#123f2d;">' . escape(preg_replace('#^https://#', '', SCHOOL_URL)) . '</a>'
        . '</p></div></body></html>';

    return ['subject' => $subject, 'html' => $html, 'text' => implode("\n", $lines)];
}

/**
 * Mailt via de mailserver van de hosting. De afzender staat op het eigen domein,
 * zodat de mail niet meteen als spam wordt gezien; antwoorden gaan naar de
 * bezoeker via de Reply-To.
 */
function send_mail(string $to, string $subject, string $html, string $replyTo): bool
{
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    $host = preg_replace('/[^a-z0-9.\-]/i', '', explode(':', $host)[0]) ?: 'localhost';
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: ' . SCHOOL_NAME . ' <no-reply@' . $host . '>',
        'Reply-To: ' . $replyTo,
    ];
    $encoded = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    return @mail($to, $encoded, $html, implode("\r\n", $headers));
}

/** Interne mail: één kaart met de gegevens en een knop naar het beheer. */
function notification_html(string $kicker, string $title, string $reference, array $rows): string
{
    $cells = '';
    foreach ($rows as $label => $value) {
        $cells .= '<tr>'
            . '<td style="padding:8px 12px 8px 0;color:#5b6b5f;vertical-align:top;white-space:nowrap;">' . escape($label) . '</td>'
            . '<td style="padding:8px 0;color:#123f2d;font-weight:600;">' . nl2br(escape((string) $value)) . '</td>'
            . '</tr>';
    }

    return '<!doctype html><html lang="nl"><body style="margin:0;padding:0;background:#f2f4ee;color:#123f2d;font-family:system-ui,-apple-system,\'Segoe UI\',sans-serif;">'
        . '<div style="max-width:560px;margin:0 auto;padding:26px 18px 34px;">'
        . '<p style="margin:0 0 16px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#5b6b5f;">TENNISSCHOOL &middot; VIA DE WEBSITE</p>'
        . '<div style="border-radius:24px;background:#ffffff;padding:24px;border:1px solid #dfe4d8;">'
        . '<p style="margin:0 0 6px;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#b2441f;">' . escape($kicker) . '</p>'
        . '<h1 style="margin:0 0 18px;font-size:21px;line-height:1.3;color:#123f2d;">' . escape($title)
        . ' <span style="color:#5b6b5f;font-weight:400;">&middot; ' . escape($reference) . '</span></h1>'
        . '<table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">' . $cells . '</table>'
        . '<p style="margin:18px 0 0;font-size:13px;line-height:1.6;color:#5b6b5f;">Antwoorden op deze mail gaat rechtstreeks naar de bezoeker.</p>'
        . '</div></div></body></html>';
}
