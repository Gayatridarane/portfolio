from django.core.management.base import BaseCommand

from core.models import Skill

SKILLS = {
    "Programming Languages": ["Python", "JavaScript", "SQL"],
    "Frontend Development": ["HTML5", "CSS3", "React.js"],
    "Backend Development": [
        "Django",
        "Django REST Framework (DRF)",
        "FastAPI",
        "REST APIs",
    ],
    "Database": ["MySQL", "PostgreSQL"],
    "AI & Machine Learning": [
        "AI-powered Application Development",
        "Google Gemini API",
        "Groq API Integration",
    ],
}


class Command(BaseCommand):
    help = "Add skills (safe to run many times)"

    def handle(self, *args, **options):
        for category, names in SKILLS.items():
            for name in names:
                Skill.objects.get_or_create(name=name, category=category)
        self.stdout.write("Skills ready")