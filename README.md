# Profile Studio — Profile Card Generator

Profile Studio is a responsive profile-card creator built with Flask, HTML, CSS and vanilla JavaScript. Add a name, a short bio and an HTTPS image URL (or choose one of the supplied avatars), then create a polished card from the server's validated response.

## Features
- Responsive two-column editor and live preview that adapts to mobile screens.
- Six one-click avatar choices supplied for this task.
- Live bio character counter (280-character limit).
- Server-side validation with clear, field-level error messages.
- Loading and success feedback for form submission.
- Safe text rendering with `textContent` and `createElement`; HTML typed into the bio is displayed as text, not executed.
- Image fallback if a selected image cannot be loaded.
- Accessible labels, status announcements, focus styles and keyboard-operable controls.

## Built with
- Python 3.10+
- Flask
- HTML5 and CSS
- Vanilla JavaScript (`fetch`)
- Google Fonts: DM Sans and Manrope

## Run locally

### Windows PowerShell
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

### macOS / Linux
```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python app.py
```

Open **http://127.0.0.1:5000** in your browser.

## API
`POST /profile` accepts:
```json
{
  "name": "Asha Verma",
  "bio": "Final-year student who enjoys UI design, chess and filter coffee.",
  "image_url": "https://virtualwork.in/project-files/full-stack-development/avatars/avatar-1.png"
}
```

| Field | Validation |
|---|---|
| `name` | Required string, 1–60 characters after trimming |
| `bio` | Required string, 1–280 characters after trimming |
| `image_url` | Required string, maximum 500 characters, must start with `https://` |

A valid request returns HTTP `200` and the cleaned profile JSON. Invalid fields or a non-JSON/non-object body return HTTP `400` with an `errors` object. Text is returned without HTML escaping; the browser safely renders it with `textContent`.

## Run the supplied API tests
Keep the Flask server running. Open a second terminal in the project directory and run:
```powershell
python check_profile.py
```
The checker sends the supplied valid and invalid cases from `test_inputs.json` to `http://127.0.0.1:5000`.

## Project structure
```text
virtualworks-profile-card-generator/
├── app.py
├── requirements.txt
├── check_profile.py
├── test_inputs.json
├── api_contract.md
├── safe_rendering.md
├── avatar_urls.txt
├── README.md
└── static/
    ├── index.html
    ├── app.js
    └── style.css
```

## Security notes
- All three fields are validated on the server; browser constraints are only a usability aid.
- User text is assigned through `textContent`, never `innerHTML`.
- The image URL must use HTTPS before it is assigned to an image element.
- Image loading failure is handled with a visual placeholder.

## Credits
- Avatar images: VirtualWorks task-provided avatar set, listed in `avatar_urls.txt`.
- Fonts: DM Sans and Manrope via Google Fonts.
- Validation and API requirements: VirtualWorks Full Stack Development Task 2 brief.
