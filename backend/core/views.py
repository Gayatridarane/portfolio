from django.conf import settings
from django.core.mail import send_mail
from rest_framework import generics, viewsets
from rest_framework.throttling import AnonRateThrottle

from .models import Project, Skill
from .serializers import ContactSerializer, ProjectSerializer, SkillSerializer


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.order_by("-created_at")
    serializer_class = ProjectSerializer


class SkillViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Skill.objects.order_by("category", "name")
    serializer_class = SkillSerializer


class ContactView(generics.CreateAPIView):
    serializer_class = ContactSerializer
    throttle_classes = [AnonRateThrottle]

    def perform_create(self, serializer):
        msg = serializer.save()
        if settings.EMAIL_HOST_USER:
            send_mail(
                subject="New portfolio message",
                message=f"From: {msg.name} <{msg.email}>\n\n{msg.message}",
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[settings.EMAIL_HOST_USER],
                fail_silently=True,
            )