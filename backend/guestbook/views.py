from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, viewsets

from .models import Invitation, Rsvp, Wish
from .serializers import InvitationSerializer, RsvpSerializer, WishSerializer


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
        # Trang thiệp dùng chung cookie với admin, nên danh sách mặc định luôn chỉ
        # gồm lời chúc đang hiển thị; admin muốn xem cả lời chúc ẩn thì thêm ?include_hidden=1.
        include_hidden = (
            self.request.user.is_staff
            and (self.action != "list" or self.request.query_params.get("include_hidden") == "1")
        )
        if not include_hidden:
            queryset = queryset.filter(is_visible=True)
        return queryset


class RsvpViewSet(GuestViewSet):
    serializer_class = RsvpSerializer
    queryset = Rsvp.objects.all()


class InvitationDetailView(generics.RetrieveAPIView):
    """Tra mã mời từ `?code=` trên link thiệp. Không có endpoint liệt kê để tránh lộ danh sách khách."""

    serializer_class = InvitationSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    throttle_scope = "invitation-lookup"

    def get_object(self):
        return get_object_or_404(Invitation, code=self.kwargs["code"].strip().lower())
