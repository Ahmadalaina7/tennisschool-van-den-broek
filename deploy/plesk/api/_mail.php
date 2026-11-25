<?php
/**
 * De bevestigingsmail die de bezoeker na een aanvraag krijgt.
 *
 * Dezelfde teksten als in src/worker/mail.ts, zodat de mail op Plesk en op de
 * Worker gelijk blijft. Het logo komt uit /images/logo-mail.png; dat bestand
 * staat in public/ en gaat mee in de build.
 *
 * De opmaak is één kolom die op een breed scherm 560 pixels breed is en op een
 * telefoon meeschaalt: de media-query onderaan verkleint de randen, het logo en
 * de titel en zet de knoppen onder elkaar. Alle opmaak staat ook inline, zodat
 * een mailprogramma dat geen <style> leest dezelfde kaart blijft tonen.
 */

declare(strict_types=1);

const MAIL_COPY = [
    'nl' => [
        'kicker' => 'Aanvraag ontvangen',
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
        'next' => 'De trainer bekijkt je aanvraag en neemt binnen één werkdag contact op over de indeling, de baan en het definitieve moment.',
        'contact_title' => 'Kun je niet, of gaat de training niet door?',
        'contact_note' => 'Laat het de trainer weten per e-mail, WhatsApp of telefoon. Noem je aanvraagnummer erbij, dan zoekt hij het zo op.',
        'contact_mail' => 'Mail de trainer',
        'contact_app' => 'App de trainer',
        'contact_call' => 'Bel de trainer',
        'whatsapp_text' => 'Hallo, het gaat over mijn aanvraag {ref}.',
        'questions' => 'Vragen? Antwoord op deze e-mail of bel {phone}.',
        'footer_note' => 'Je krijgt deze e-mail omdat je een aanvraag deed via de site van de tennisschool.',
        'kinds' => ['proefles' => 'Training', 'inschrijving' => 'Inschrijving'],
        'courts' => COURT_LABELS,
        'slots' => SLOT_LABELS,
        'none' => 'Nog niet bekend',
        'months' => ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    ],
    'en' => [
        'kicker' => 'Request received',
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
        'next' => 'The coach reviews your request and contacts you within one working day about the group, the court and the final time.',
        'contact_title' => 'Cannot make it, or is the training not going ahead?',
        'contact_note' => 'Let the coach know by email, WhatsApp or phone. Mention your request number so he can look it up straight away.',
        'contact_mail' => 'Email the coach',
        'contact_app' => 'WhatsApp the coach',
        'contact_call' => 'Call the coach',
        'whatsapp_text' => 'Hello, this is about my request {ref}.',
        'questions' => 'Questions? Reply to this email or call {phone}.',
        'footer_note' => 'You receive this email because you sent a request through the tennis school website.',
        'kinds' => ['proefles' => 'Training', 'inschrijving' => 'Enrolment'],
        'courts' => ['binnen' => 'Indoor court', 'buiten' => 'Outdoor court', 'geen_voorkeur' => 'No preference'],
        'slots' => ['ochtend' => 'Morning', 'middag' => 'Afternoon', 'avond' => 'Evening', 'geen_voorkeur' => 'No preference'],
        'none' => 'Not known yet',
        'months' => ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ],
    'de' => [
        'kicker' => 'Anfrage eingegangen',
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
        'next' => 'Der Trainer prüft deine Anfrage und meldet sich innerhalb eines Werktags zu Einteilung, Platz und endgültigem Termin.',
        'contact_title' => 'Kannst du nicht, oder findet das Training nicht statt?',
        'contact_note' => 'Sag es dem Trainer per E-Mail, WhatsApp oder Telefon. Nenne deine Anfragenummer, dann findet er sie sofort.',
        'contact_mail' => 'E-Mail an den Trainer',
        'contact_app' => 'WhatsApp an den Trainer',
        'contact_call' => 'Trainer anrufen',
        'whatsapp_text' => 'Hallo, es geht um meine Anfrage {ref}.',
        'questions' => 'Fragen? Antworte auf diese E-Mail oder rufe {phone} an.',
        'footer_note' => 'Du erhältst diese E-Mail, weil du eine Anfrage über die Website der Tennisschule gesendet hast.',
        'kinds' => ['proefles' => 'Training', 'inschrijving' => 'Anmeldung'],
        'courts' => ['binnen' => 'Hallenplatz', 'buiten' => 'Außenplatz', 'geen_voorkeur' => 'Keine Präferenz'],
        'slots' => ['ochtend' => 'Morgen', 'middag' => 'Nachmittag', 'avond' => 'Abend', 'geen_voorkeur' => 'Keine Präferenz'],
        'none' => 'Noch nicht bekannt',
        'months' => ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    ],
];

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

/** Het logo bovenaan de mail. */
function logo_url(): string
{
    return site_base_url() . '/images/logo-mail.png';
}

/**
 * De opmaakregels die een telefoon gebruikt. Mailprogramma's die geen <style>
 * lezen, houden de inline opmaak van de mail zelf.
 */
function email_styles(): string
{
    return '<style>'
        . '@media only screen and (max-width:430px){'
        . '.mail-pad{padding:16px 10px 26px !important;}'
        . '.mail-head{padding:20px 18px 0 !important;}'
        . '.mail-body{padding:18px 18px 22px !important;}'
        . '.mail-logo{width:170px !important;height:49px !important;}'
        . '.mail-title{font-size:20px !important;line-height:1.32 !important;}'
        . '.mail-ref{padding:12px 14px !important;}'
        . '.mail-ref-value{font-size:18px !important;}'
        . '.mail-contact{padding:14px 16px !important;}'
        . '.mail-button{display:block !important;width:100% !important;box-sizing:border-box !important;text-align:center !important;margin:0 0 10px 0 !important;}'
        /* De gegevens staan op een telefoon onder elkaar: label boven, waarde eronder. */
        . '.mail-label,.mail-value{display:block !important;width:100% !important;}'
        . '.mail-label{padding:10px 0 0 !important;border-bottom:0 !important;white-space:normal !important;font-size:10.5px !important;letter-spacing:0.08em !important;text-transform:uppercase !important;}'
        . '.mail-value{padding:1px 0 10px !important;border-bottom:1px solid #eef1e8 !important;font-size:14.5px !important;}'
        . '.mail-footer{padding:18px 4px 0 !important;}'
        . '}'
        . '</style>';
}

/** Begin van de mail: papier, kaart, logo, kicker en kop. */
function email_header(string $locale, string $kicker, string $title): string
{
    return '<!doctype html><html lang="' . escape($locale) . '"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="x-apple-disable-message-reformatting">'
        . email_styles()
        . '</head>'
        . '<body style="margin:0;padding:0;background:#eef1e8;color:#123f2d;font-family:system-ui,-apple-system,\'Segoe UI\',Roboto,sans-serif;-webkit-text-size-adjust:100%;">'
        . '<div class="mail-pad" style="width:100%;background:#eef1e8;padding:26px 14px 38px;box-sizing:border-box;">'
        . '<div style="max-width:560px;margin:0 auto;">'
        . '<div style="border-radius:24px;background:#ffffff;border:1px solid #dfe4d8;overflow:hidden;">'
        . '<div class="mail-head" style="padding:24px 26px 0;">'
        . '<img class="mail-logo" src="' . escape(logo_url()) . '" width="210" height="60" alt="' . escape(SCHOOL_NAME) . '" '
        . 'style="display:block;width:210px;height:60px;border:0;outline:none;text-decoration:none;">'
        . '</div>'
        . '<div style="height:1px;background:#eef1e8;margin:22px 0 0;"></div>'
        . '<div class="mail-body" style="padding:22px 26px 26px;">'
        . '<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#b2441f;">' . escape($kicker) . '</p>'
        . '<h1 class="mail-title" style="margin:0 0 18px;font-size:22px;line-height:1.3;font-weight:700;color:#123f2d;letter-spacing:-0.02em;">' . escape($title) . '</h1>';
}

/** Einde van de mail: de voettekst met de schoolgegevens. */
function email_footer(string $locale, string $note): string
{
    return '</div></div>'
        . '<div class="mail-footer" style="padding:20px 6px 0;font-size:12.5px;line-height:1.7;color:#5b6b5f;">'
        . escape(SCHOOL_SLOGAN) . '<br>'
        . '<strong style="color:#123f2d;">' . escape(SCHOOL_NAME) . '</strong><br>'
        . escape(SCHOOL_ADDRESS) . '<br>'
        . '<a href="' . escape(SCHOOL_URL) . '" style="color:#123f2d;text-decoration:none;">' . escape(preg_replace('#^https?://#', '', SCHOOL_URL)) . '</a>'
        . '<p style="margin:12px 0 0;font-size:11.5px;line-height:1.6;color:#7c8a80;">' . escape($note) . '</p>'
        . '</div></div></div></body></html>';
}

/** Rijen met label en waarde, met een dunne scheiding ertussen. */
function email_rows(array $rows): string
{
    $cells = '';
    foreach ($rows as $label => $value) {
        $cells .= '<tr>'
            . '<td class="mail-label" style="padding:10px 14px 10px 0;border-bottom:1px solid #eef1e8;font-size:13.5px;color:#5b6b5f;vertical-align:top;white-space:nowrap;">' . escape((string) $label) . '</td>'
            . '<td class="mail-value" style="padding:10px 0;border-bottom:1px solid #eef1e8;font-size:13.5px;font-weight:600;color:#123f2d;word-break:break-word;overflow-wrap:anywhere;">' . nl2br(escape((string) $value)) . '</td>'
            . '</tr>';
    }
    return '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="width:100%;border-collapse:collapse;">' . $cells . '</table>';
}

/** Het aanvraagnummer in een eigen vlak, zodat het opvalt. */
function email_reference_box(string $label, string $reference): string
{
    return '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="width:100%;border-collapse:collapse;margin:0 0 20px;"><tr>'
        . '<td class="mail-ref" style="background:#f4f7ec;border:1px solid #e3e8d6;border-radius:14px;padding:13px 16px;">'
        . '<span style="display:block;font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#5b6b5f;">' . escape($label) . '</span>'
        . '<span class="mail-ref-value" style="display:block;margin-top:4px;font-size:20px;font-weight:700;letter-spacing:0.03em;color:#123f2d;word-break:break-word;">' . escape($reference) . '</span>'
        . '</td></tr></table>';
}

/**
 * Een knop die in de meeste mailprogramma's blijft werken. Op een breed scherm
 * staan ze naast elkaar, op een telefoon onder elkaar over de volle breedte.
 */
function email_button(string $url, string $label, string $tone = 'outline'): string
{
    if ($tone === 'solid') {
        $box = 'background:#123f2d;border:1px solid #123f2d;';
        $color = '#ffffff';
    } else {
        $box = 'background:#ffffff;border:1px solid #c9d0c0;';
        $color = '#123f2d';
    }

    return '<a class="mail-button" href="' . escape($url) . '" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;font-size:13.5px;font-weight:600;color:' . $color . ';text-decoration:none;border-radius:999px;' . $box . '">' . escape($label) . '</a>';
}

/** De rij met gegevens die in de mail staat. */
function request_rows(array $request, array $copy, string $locale): array
{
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

    return [
        $copy['kind'] => $copy['kinds'][$request['type']] ?? $copy['kinds']['proefles'],
        $copy['training'] => (string) $request['programmeTitle'],
        $copy['who'] => implode(', ', $people),
        $copy['court'] => $court,
        $copy['day'] => format_date_locale((string) $request['preferredDate'], $locale) ?? $copy['none'],
        $copy['slot'] => $copy['slots'][$request['preferredSlot']] ?? $copy['slots']['geen_voorkeur'],
    ];
}

/**
 * Bevestiging aan de bezoeker, in de taal van het formulier, met het logo en de
 * manieren om contact op te nemen als het moment niet meer lukt.
 */
function request_confirmation(array $request): array
{
    $locale = mail_locale((string) ($request['locale'] ?? 'nl'));
    $copy = MAIL_COPY[$locale];
    $rows = request_rows($request, $copy, $locale);
    $reference = (string) $request['reference'];

    $subject = strtr($copy['subject'], ['{ref}' => $reference]);
    $greeting = strtr($copy['greeting'], ['{name}' => (string) $request['contactName']]);
    $questions = strtr($copy['questions'], ['{phone}' => SCHOOL_PHONE]);

    $mailto = 'mailto:' . SCHOOL_EMAIL . '?subject=' . rawurlencode($subject);
    $whatsapp = 'https://wa.me/' . SCHOOL_WHATSAPP . '?text=' . rawurlencode(strtr($copy['whatsapp_text'], ['{ref}' => $reference]));
    $phone = 'tel:+' . SCHOOL_WHATSAPP;

    $content = '<p style="margin:0 0 16px;font-size:15px;line-height:1.6;">' . escape($greeting) . '</p>'
        . '<p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#3c4a3f;">' . escape($copy['intro']) . '</p>'
        . email_reference_box($copy['reference'], $reference)
        . email_rows($rows)
        . '<div style="margin:22px 0 0;border-top:1px solid #eef1e8;padding-top:18px;">'
        . '<p style="margin:0 0 6px;font-size:14px;font-weight:700;">' . escape($copy['next_title']) . '</p>'
        . '<p style="margin:0;font-size:14px;line-height:1.65;color:#3c4a3f;">' . escape($copy['next']) . '</p>'
        . '</div>'
        . '<div class="mail-contact" style="margin:24px 0 0;border-radius:16px;background:#f7f4ee;border:1px solid #e8ded0;padding:16px 18px;box-sizing:border-box;">'
        . '<p style="margin:0 0 6px;font-size:14px;font-weight:700;">' . escape($copy['contact_title']) . '</p>'
        . '<p style="margin:0 0 14px;font-size:13.5px;line-height:1.65;color:#3c4a3f;">' . escape($copy['contact_note']) . '</p>'
        . email_button($mailto, $copy['contact_mail'], 'solid')
        . email_button($whatsapp, $copy['contact_app'])
        . email_button($phone, $copy['contact_call'])
        . '</div>'
        . '<p style="margin:18px 0 0;font-size:13.5px;line-height:1.65;color:#5b6b5f;">' . escape($questions) . '</p>';

    $text = implode("\n", array_merge(
        [$greeting, '', $copy['intro'], '', $copy['reference'] . ': ' . $reference, ''],
        array_map(static fn ($label, $value) => $label . ': ' . $value, array_keys($rows), array_values($rows)),
        [
            '',
            $copy['next_title'],
            $copy['next'],
            '',
            $copy['contact_title'],
            $copy['contact_note'],
            $copy['contact_mail'] . ': ' . SCHOOL_EMAIL,
            $copy['contact_app'] . ': ' . $whatsapp,
            $copy['contact_call'] . ': ' . SCHOOL_PHONE,
            '',
            $questions,
            '',
            SCHOOL_SLOGAN,
            SCHOOL_NAME,
            SCHOOL_ADDRESS,
            SCHOOL_URL,
        ]
    ));

    return [
        'subject' => $subject,
        'html' => email_header($locale, $copy['kicker'], $subject) . $content . email_footer($locale, $copy['footer_note']),
        'text' => $text,
    ];
}
