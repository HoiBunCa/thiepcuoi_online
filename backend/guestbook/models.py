import secrets
import string

from django.conf import settings
from django.core.validators import RegexValidator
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


CODE_ALPHABET = string.ascii_lowercase + string.digits
CODE_LENGTH = 6


def generate_code():
    while True:
        code = "".join(secrets.choice(CODE_ALPHABET) for _ in range(CODE_LENGTH))
        if not Invitation.objects.filter(code=code).exists():
            return code


class Invitation(models.Model):
    """Mã mời riêng cho từng khách: thiệp mở bằng `?code=<mã>` sẽ hiện `display_name` ở phong bì."""

    code = models.CharField(
        "Mã mời",
        max_length=32,
        unique=True,
        blank=True,
        validators=[
            RegexValidator(r"^[a-z0-9-]+$", "Chỉ dùng chữ thường không dấu, số và dấu gạch ngang.")
        ],
        help_text="Để trống để tự tạo mã ngẫu nhiên 6 ký tự.",
    )
    guest_name = models.CharField("Tên khách", max_length=100)
    display_name = models.CharField(
        "Lời mời trên thiệp",
        max_length=100,
        blank=True,
        help_text='Hiện ở dòng "Thân mời", ví dụ "Cô Lan và gia đình". Để trống thì dùng tên khách.',
    )
    link = models.URLField(
        "Link thiệp online",
        max_length=300,
        blank=True,
        help_text="Để trống để tự tạo từ SITE_URL và mã mời.",
    )
    created_at = models.DateTimeField("Tạo lúc", auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Mã mời"
        verbose_name_plural = "Mã mời"

    def __str__(self):
        return f"{self.code} – {self.guest_name}"

    @property
    def greeting(self):
        return self.display_name or self.guest_name

    def save(self, *args, **kwargs):
        self.code = self.code.strip().lower() or generate_code()
        if not self.link and settings.SITE_URL:
            self.link = f"{settings.SITE_URL}/?code={self.code}"
        super().save(*args, **kwargs)
