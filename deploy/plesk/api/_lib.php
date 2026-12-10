<?php
/**
 * Hulpjes voor de formulier-eindpunten op Plesk.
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
/** Hetzelfde nummer zonder nul, voor WhatsApp en voor de belknop. */
const SCHOOL_WHATSAPP = '31611361374';
const SCHOOL_URL = 'https://tennisschoolvandenbroek.com';
const SCHOOL_ADDRESS = 'Gerbrandystraat 89, 4384 ND Vlissingen';
const SCHOOL_SLOGAN = 'Elke slag met een plan.';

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

/** Leest een JSONL-bestand met inzendingen, oudste eerst. */
function read_rows(string $name): array
{
    try {
        $file = data_dir() . '/' . $name . '.jsonl';
        if (!is_file($file)) {
            return [];
        }
        $rows = [];
        foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
            $row = json_decode($line, true);
            if (is_array($row)) {
                $rows[] = $row;
            }
        }
        return $rows;
    } catch (Throwable $error) {
        error_log('Inzendingen niet gelezen: ' . $error->getMessage());
        return [];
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

/**
 * Adres waarop deze site draait, met https behalve lokaal. Links in mails
 * gebruiken dit adres, zodat ze ook werken voordat het eigen domein live is.
 */
function site_base_url(): string
{
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $host = preg_replace('/[^a-z0-9.\-:]/i', '', $host) ?: '';
    if ($host === '') {
        return SCHOOL_URL;
    }
    $bare = strtolower(explode(':', $host)[0]);
    $local = $bare === 'localhost' || str_starts_with($bare, '127.0.0.1') || str_ends_with($bare, '.test');
    return ($local ? 'http://' : 'https://') . $host;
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

require __DIR__ . '/_mail.php';
