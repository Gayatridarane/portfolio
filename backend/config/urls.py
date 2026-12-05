from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from core.views import ContactView, ProjectViewSet, SkillViewSet

router = DefaultRouter()
router.register("projects", ProjectViewSet)
router.register("skills", SkillViewSet)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/contact/", ContactView.as_view()),
    path("api/", include(router.urls)),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
