from django.contrib import admin

from .models import ContactMessage, Project, Skill

admin.site.register([Project, Skill, ContactMessage])
