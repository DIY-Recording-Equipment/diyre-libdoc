/**
 * POST /api/contact: the backend for every contact/support form on the site.
 *
 * A Cloudflare Pages Function. It replaces support-form-handler.php, which
 * emailed support@ over SMTP from SiteGround. This one opens a ticket in
 * FreeScout directly, through the API & Webhooks module
 * (POST /api/conversations), with any uploaded files attached.
 *
 * Like the PHP handler, it has no fixed field list: every form posts here
 * with its own fields, and every field that isn't a control field goes into
 * the ticket body in the order the form sent it. Each form needs:
 *   - name and email fields (required)
 *   - a `_subject` field (the ticket subject)
 *   - the honeypot field `website` (see custom.css's .hp-field)
 *   - enctype="multipart/form-data" and a `photos[]` input if it takes files
 *
 * On success it redirects to /docs/contact/thanks/. On failure it redirects
 * back to the form's page with ?error=<code>, which the page's script shows.
 *
 * Settings (Cloudflare dashboard → the Pages project → Settings → Variables
 * and Secrets; set them for Production and Preview separately):
 *   FREESCOUT_API_KEY     secret, required. FreeScout → Manage → API & Webhooks.
 *   FREESCOUT_URL         optional, defaults to DEFAULT_FREESCOUT_URL.
 *   FREESCOUT_MAILBOX_ID  optional, defaults to 1.
 */

const DEFAULT_FREESCOUT_URL = 'https://aspiring-hog.pikapod.net';

// Fields that control the handler rather than carry message content.
const CONTROL_FIELDS = new Set(['_subject', '_redirect', 'website', 'photos[]']);

// Upload limits, the same as the PHP handler's.
const MAX_FILES = 5;
const MAX_FILE_BYTES = 8 * 1024 * 1024;   // 8 MB per file
const MAX_TOTAL_BYTES = 20 * 1024 * 1024; // 20 MB in all

export async function onRequestPost({ request, env }) {
    const fail = (code) => redirectBack(request, code);

    let form;
    try {
        form = await request.formData();
    } catch {
        return fail('validation');
    }

    // Honeypot: a person never fills this in. Pretend it worked, so bots
    // don't learn the field is checked.
    if (text(form.get('website')) !== '') {
        return redirect(request, '/docs/contact/thanks/');
    }

    const name = text(form.get('name'));
    const email = text(form.get('email'));
    if (name === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return fail('validation');
    }

    const subject = text(form.get('_subject')).replace(/[\r\n]+/g, ' ') || 'Support Request';

    // Uploaded files: check the count, sizes and real type before anything
    // is sent on.
    const files = form.getAll('photos[]').filter((f) => typeof f === 'object' && f.size > 0);
    if (files.length > MAX_FILES) return fail('too_many_files');
    const attachments = [];
    let totalBytes = 0;
    for (const file of files) {
        if (file.size > MAX_FILE_BYTES) return fail('file_too_large');
        totalBytes += file.size;
        if (totalBytes > MAX_TOTAL_BYTES) return fail('file_too_large');
        const bytes = new Uint8Array(await file.arrayBuffer());
        const type = sniffType(bytes);
        if (!type) return fail('file_type');
        attachments.push({
            fileName: safeFileName(file.name, type.ext),
            mimeType: type.mime,
            data: toBase64(bytes),
        });
    }

    // The ticket body: every content field in form order, as HTML.
    const parts = [];
    for (const [field, value] of form.entries()) {
        if (CONTROL_FIELDS.has(field) || typeof value !== 'string') continue;
        const label = field.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        const body = value.trim() === '' ? '<em>(left blank)</em>' : escapeHtml(value.trim()).replace(/\r?\n/g, '<br>');
        parts.push(`<p><strong>${escapeHtml(label)}</strong><br>${body}</p>`);
    }
    const referer = sameSiteReferer(request);
    if (referer) {
        parts.push(`<p><small>Sent from ${escapeHtml(referer.origin + referer.pathname)}</small></p>`);
    }

    const [firstName, ...rest] = name.split(/\s+/);
    const customer = { email, firstName, lastName: rest.join(' ') || undefined };

    const payload = {
        type: 'email',
        mailboxId: Number(env.FREESCOUT_MAILBOX_ID || 1),
        subject,
        customer,
        status: 'active',
        // false: FreeScout handles it like an incoming email (agent
        // notifications, and the mailbox's auto-reply if it has one).
        imported: false,
        threads: [{
            type: 'customer',
            customer,
            text: parts.join('\n'),
            attachments: attachments.length ? attachments : undefined,
        }],
    };

    if (!env.FREESCOUT_API_KEY) {
        console.error('contact: FREESCOUT_API_KEY is not set for this environment');
        return fail('config');
    }

    let response;
    try {
        response = await fetch(`${(env.FREESCOUT_URL || DEFAULT_FREESCOUT_URL).replace(/\/+$/, '')}/api/conversations`, {
            method: 'POST',
            headers: {
                'X-FreeScout-API-Key': env.FREESCOUT_API_KEY,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(25000),
        });
    } catch (err) {
        console.error('contact: FreeScout request failed:', err);
        return fail('send');
    }
    if (!response.ok) {
        const detail = (await response.text().catch(() => '')).slice(0, 500);
        console.error(`contact: FreeScout returned ${response.status}: ${detail}`);
        return fail('send');
    }

    console.log(`contact: created FreeScout conversation ${response.headers.get('Resource-ID') || '?'}`);
    return redirect(request, '/docs/contact/thanks/');
}

// Anything but POST goes to the contact page.
export function onRequest({ request }) {
    return redirect(request, '/docs/contact/');
}

function text(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function redirect(request, path) {
    return Response.redirect(new URL(path, request.url).toString(), 303);
}

// The Referer, but only if it is this site (so this can't be used as an
// open redirect).
function sameSiteReferer(request) {
    try {
        const ref = new URL(request.headers.get('Referer') || '');
        return ref.host === new URL(request.url).host ? ref : null;
    } catch {
        return null;
    }
}

// Back to the page the form was on, with ?error=<code>.
function redirectBack(request, code) {
    const target = sameSiteReferer(request) || new URL('/docs/contact/', request.url);
    const url = new URL(target.pathname, request.url);
    url.searchParams.set('error', code);
    return Response.redirect(url.toString(), 303);
}

// The file's real type from its first bytes. Only the types the PHP handler
// accepted: JPEG, PNG, HEIC, WebP and PDF.
function sniffType(b) {
    const ascii = (start, end) => String.fromCharCode(...b.subarray(start, end));
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg' };
    if (b[0] === 0x89 && ascii(1, 4) === 'PNG') return { mime: 'image/png', ext: 'png' };
    if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return { mime: 'image/webp', ext: 'webp' };
    if (ascii(0, 5) === '%PDF-') return { mime: 'application/pdf', ext: 'pdf' };
    if (ascii(4, 8) === 'ftyp' && ['heic', 'heix', 'hevc', 'heim', 'heis', 'mif1', 'msf1'].includes(ascii(8, 12))) {
        return { mime: 'image/heic', ext: 'heic' };
    }
    return null;
}

function safeFileName(name, ext) {
    const base = String(name || '').split(/[\\/]/).pop().replace(/[^\w.\- ]+/g, '_').trim();
    return base || `photo.${ext}`;
}

function toBase64(bytes) {
    if (typeof bytes.toBase64 === 'function') return bytes.toBase64();
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
}

function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
