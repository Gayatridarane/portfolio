from django.core.management.base import BaseCommand

from core.models import Project

PROJECTS = [
    {
        "title": "TrustRoute",
        "description": "Web application for monitoring APIs and analysing their reliability, with a Django REST backend and a React (Vite) frontend.",
        "tech_stack": "Django REST Framework, React, Vite, MySQL",
        "github_url": "https://github.com/Gayatridarane/TrustRoute",
        "live_url": "",
    },
    {
        "title": "E-Commerce Management System",
        "description": "Full-stack e-commerce management system with a JWT-protected admin dashboard, built with a Django REST API and a React frontend.",
        "tech_stack": "Django REST Framework, React, PostgreSQL, JWT",
        "github_url": "",
        "live_url": "",
    },
]


class Command(BaseCommand):
    help = "Add or update projects (safe to run many times)"

    def handle(self, *args, **options):
        for p in PROJECTS:
            Project.objects.update_or_create(title=p["title"], defaults=p)
        self.stdout.write("Projects ready")