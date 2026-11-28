from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path


def health_check(request):
    return JsonResponse(
        {
            "service": "CivicMind AI – Smart Civic Grievance & Governance Backend",
            "status": "online",
            "api_base": "/api/",
            "endpoints": {
                "public_summary": "/api/complaints/public_summary/",
                "categories": "/api/categories/",
                "auth_login": "/api/auth/login/",
                "auth_register": "/api/auth/register/",
            },
        }
    )


urlpatterns = [
    path("", health_check, name="health-check"),
    path("admin/", admin.site.urls),
    path("api/", include("accounts.urls")),
    path("api/", include("complaints.urls")),
    path("api/", include("ai_engine.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
