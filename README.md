# Portfolio website (Django + React)

Needs Python 3.10+ and Node.js (current LTS).

## Backend (terminal 1)
    cd backend
    python -m venv venv
    venv\Scripts\activate
    pip install -r requirements.txt
    python manage.py makemigrations core
    python manage.py migrate
    python manage.py createsuperuser
    python manage.py runserver

## Frontend (terminal 2)
    cd frontend
    npm install
    npm run dev

Open http://localhost:5173. Add skills and projects at http://localhost:8000/admin.
Contact form messages also appear in admin.

On macOS/Linux, activate with: source venv/bin/activate

## Make it yours
- Name, bio, links: frontend/src/profile.js
- Page title and description: frontend/index.html
- Colours: top of frontend/src/styles.css

## Before deploying
Set DEBUG=False, SECRET_KEY, ALLOWED_HOSTS, CORS_ORIGINS and VITE_API_URL.
Use a production server (e.g. gunicorn), run collectstatic and configure static file
serving (e.g. WhiteNoise). Use PostgreSQL and cloud image storage if the host
erases files on redeploy; this needs code changes.
