from rest_framework import permissions, viewsets

from .models import Rsvp, Wish
from .serializers import RsvpSerializer, WishSerializer


class GuestPermission(permissions.BasePermission):
    """Khách: gửi mới (+ xem nếu `public_read`). Admin (is_staff): toàn quyền CRUD."""

    def has_permission(self, request, view):
        if request.user and request.user.is_staff:
            return True
        if view.action == "create":
            return True
        return getattr(view, "public_read", False) and request.method in permissions.SAFE_METHODS


class GuestViewSet(viewsets.ModelViewSet):
    permission_classes = [GuestPermission]
    public_read = False

    def get_authenticators(self):
        # Khách gửi form không cần đăng nhập; bỏ qua session để cookie admin
        # (cùng domain) không kích hoạt kiểm tra CSRF làm hỏng form của khách.
        if self.request.method == "POST":
            return []
        return super().get_authenticators()

    def get_throttles(self):
        if self.action == "create":
            self.throttle_scope = "guest-submit"
            return super().get_throttles()
        return []


class WishViewSet(GuestViewSet):
    serializer_class = WishSerializer
    public_read = True

    def get_queryset(self):
        queryset = Wish.objects.all()
        if not self.request.user.is_staff:
            queryset = queryset.filter(is_visible=True)
        return queryset


class RsvpViewSet(GuestViewSet):
    serializer_class = RsvpSerializer
    queryset = Rsvp.objects.all()
