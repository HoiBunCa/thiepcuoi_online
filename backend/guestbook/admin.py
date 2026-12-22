from django.contrib import admin

from .models import Rsvp, Wish

admin.site.site_header = "Quản lý thiệp cưới"
admin.site.site_title = "Thiệp cưới"
admin.site.index_title = "Lời chúc & xác nhận tham dự"


@admin.register(Wish)
class WishAdmin(admin.ModelAdmin):
    list_display = ("name", "side", "short_message", "is_visible", "created_at")
    list_editable = ("is_visible",)
    list_filter = ("side", "is_visible", "created_at")
    search_fields = ("name", "message")
    date_hierarchy = "created_at"
    actions = ("show_wishes", "hide_wishes")

    @admin.display(description="Lời chúc")
    def short_message(self, obj):
        return obj.message if len(obj.message) <= 80 else f"{obj.message[:80]}…"

    @admin.action(description="Hiển thị các lời chúc đã chọn")
    def show_wishes(self, request, queryset):
        queryset.update(is_visible=True)

    @admin.action(description="Ẩn các lời chúc đã chọn")
    def hide_wishes(self, request, queryset):
        queryset.update(is_visible=False)


@admin.register(Rsvp)
class RsvpAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "attending", "event_list", "note", "created_at")
    list_filter = ("attending", "created_at")
    search_fields = ("name", "phone", "note")
    date_hierarchy = "created_at"

    @admin.display(description="Sự kiện")
    def event_list(self, obj):
        return ", ".join(obj.event_labels) or "—"
