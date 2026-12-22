from django.db import models

# Khớp với `events.list[].id` trong src/data/content.js của frontend.
EVENT_LABELS = {
    "com-than-mat-gai": "Cơm Thân Mật Nhà Gái",
    "vu-quy": "Lễ Vu Quy",
    "com-than-mat-trai": "Cơm Thân Mật Nhà Trai",
    "thanh-hon": "Lễ Thành Hôn",
}


class Wish(models.Model):
    class Side(models.TextChoices):
        GROOM = "Nhà Trai", "Nhà Trai"
        BRIDE = "Nhà Gái", "Nhà Gái"
        FRIEND = "Bạn chung", "Bạn chung"

    name = models.CharField("Tên", max_length=100)
    side = models.CharField("Thuộc", max_length=20, choices=Side.choices, default=Side.GROOM)
    message = models.TextField("Lời chúc", max_length=1000)
    is_visible = models.BooleanField(
        "Hiển thị", default=True, help_text="Bỏ chọn để ẩn lời chúc khỏi trang thiệp."
    )
    created_at = models.DateTimeField("Gửi lúc", auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Lời chúc"
        verbose_name_plural = "Lời chúc"

    def __str__(self):
        return f"{self.name} ({self.side})"


class Rsvp(models.Model):
    name = models.CharField("Họ và tên", max_length=100)
    phone = models.CharField("Số điện thoại", max_length=20, blank=True)
    attending = models.BooleanField("Tham dự", default=True)
    events = models.JSONField(
        "Sự kiện tham dự", default=list, blank=True, help_text="Danh sách id sự kiện."
    )
    note = models.TextField("Lời nhắn", max_length=1000, blank=True)
    created_at = models.DateTimeField("Gửi lúc", auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Xác nhận tham dự"
        verbose_name_plural = "Xác nhận tham dự"

    def __str__(self):
        return f"{self.name} – {'tham dự' if self.attending else 'không tham dự'}"

    @property
    def event_labels(self):
        return [EVENT_LABELS.get(event_id, event_id) for event_id in self.events]
