from django.apps import AppConfig
from django.db.models.signals import post_migrate

# Bật RLS (không policy) cho mọi bảng trong schema public: Supabase Data API
# (anon/authenticated) không đọc/ghi được, còn Django kết nối bằng chủ bảng nên không bị ảnh hưởng.
ENABLE_RLS_SQL = """
DO $$
DECLARE r record;
BEGIN
    FOR r IN
        SELECT c.relname FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relkind = 'r'
          AND NOT c.relrowsecurity AND pg_get_userbyid(c.relowner) = current_user
    LOOP
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);
    END LOOP;
END $$;
"""


def enable_rls(using, **kwargs):
    from django.db import connections

    connection = connections[using]
    if connection.vendor != "postgresql":
        return
    with connection.cursor() as cursor:
        cursor.execute(ENABLE_RLS_SQL)


class GuestbookConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "guestbook"
    verbose_name = "Sổ lưu bút"

    def ready(self):
        post_migrate.connect(enable_rls, sender=self, dispatch_uid="guestbook.enable_rls")
