# 🎀 Movie Date Invitation

A small Flask web app for creating a personalised "movie date" invitation experience ,an animated landing page, a venue picker, a movie selection flow, and a date/time confirmation step.

## Features

- Animated envelope/letter intro sequence
- Yes/No interactive landing page
- Venue selection (e.g. home vs cinema)
- Movie browsing grid with detail pages
- Date and time picker with calendar export
- Form submission via Formspree (no backend database required)
- Pink/girly themed UI with CSS animations throughout

## Stack

- Flask (Python)
- Vanilla JavaScript + CSS (no frontend framework)
- Formspree for form handling
- Google Calendar links for event export

## Setup

```bash
git clone https://github.com/yourusername/your-repo.git
cd your-repo

python -m venv venv
source venv/bin/activate   # venv\Scripts\activate on Windows

pip install -r requirements.txt

flask run
```

App runs at `http://localhost:5000`

## Project structure
```text
.
├── app.py                  # Flask routes
├── movies.py               # Movie data
├── templates/              # Jinja2 templates
└── static/
    ├── css/                # Styling
    ├── js/                 # Page-specific scripts
    ├── images/
    │   └── posters/        # Movie posters (not included)
    └── audio/              # Background music
```
## Customisation

This project is built to be reused and adapted:

- **`movies.py`** — add movie entries (title, genre, trailer link, poster filename, accent color)
- **`static/images/posters/`** — add poster images (excluded from this repo for copyright reasons)
- **`static/js/landing.js`** — edit the `nicknames` array
- **`static/js/envelope.js`** — edit the `letterLines` array for custom intro text
- **`.env`** — set a Formspree endpoint (see `.env.example`)

## Environment variables
FORMSPREE_ENDPOINT=your_formspree_url_here
## Deployment

Compatible with any platform supporting Python/Flask and a `Procfile` (Railway, Render, PythonAnywhere, etc).

## Credits

Background music sourced from Pixabay (royalty-free).