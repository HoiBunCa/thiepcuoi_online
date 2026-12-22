"""Entrypoint cho Vercel: Vercel nạp biến `application` (WSGI) trong file này."""

from config.wsgi import application  # noqa: F401
