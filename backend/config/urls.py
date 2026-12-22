from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from guestbook.views import InvitationDetailView, RsvpViewSet, WishViewSet

router = DefaultRouter()
router.register("wishes", WishViewSet, basename="wish")
router.register("rsvps", RsvpViewSet, basename="rsvp")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/invitations/<str:code>/", InvitationDetailView.as_view(), name="invitation-detail"),
    path("api/", include(router.urls)),
    path("api-auth/", include("rest_framework.urls")),
]
