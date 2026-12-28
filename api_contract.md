# API contract: Profile Card Generator

## POST /profile
Body (JSON):

    {"name": "Asha Verma", "bio": "Final-year student...", "image_url": "https://..."}

Rules (checked on the server; spaces at both ends are removed first):

| Field | Rule |
|---|---|
| name | required text, 1–60 characters |
| bio | required text, 1–280 characters |
| image_url | required text, at most 500 characters, starts with https:// |

## Replies

| Situation | Status | Body |
|---|---|---|
| Valid | 200 | Cleaned profile JSON |
| Invalid fields | 400 | JSON object containing an errors map |
| Not JSON / not an object | 400 | {"errors": {"form": "Send the profile as a JSON object."}} |

Return text as received after trimming. Do not HTML-escape it on the server: the page shows it with textContent. HTTPS-only image URLs prevent unsafe schemes and mixed-content warnings.
