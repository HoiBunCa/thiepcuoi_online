from django.contrib.auth import get_user_model
from django.test import override_settings
from rest_framework.test import APITestCase

from .models import Invitation, Rsvp, Wish


class WishApiTests(APITestCase):
    def test_guest_can_create_and_list_visible_wishes(self):
        res = self.client.post(
            "/api/wishes/",
            {"name": " Minh ", "side": "Nhà Gái", "message": "Chúc mừng!", "is_visible": False},
            format="json",
        )
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.data["name"], "Minh")
        self.assertTrue(res.data["is_visible"])

        Wish.objects.create(name="Spam", message="spam", is_visible=False)
        res = self.client.get("/api/wishes/")
        self.assertEqual([w["name"] for w in res.data], ["Minh"])

    def test_guest_cannot_update_or_delete(self):
        wish = Wish.objects.create(name="A", message="Hi")
        self.assertEqual(self.client.patch(f"/api/wishes/{wish.id}/", {"message": "x"}).status_code, 403)
        self.assertEqual(self.client.delete(f"/api/wishes/{wish.id}/").status_code, 403)

    def test_staff_has_full_crud(self):
        admin = get_user_model().objects.create_superuser("admin", "a@a.vn", "pass")
        self.client.force_authenticate(admin)
        wish = Wish.objects.create(name="A", message="Hi")
        res = self.client.patch(f"/api/wishes/{wish.id}/", {"is_visible": False}, format="json")
        self.assertEqual(res.status_code, 200)
        self.assertFalse(res.data["is_visible"])
        self.assertEqual(len(self.client.get("/api/wishes/").data), 0)
        self.assertEqual(len(self.client.get("/api/wishes/?include_hidden=1").data), 1)
        self.assertEqual(self.client.get(f"/api/wishes/{wish.id}/").status_code, 200)
        self.assertEqual(self.client.delete(f"/api/wishes/{wish.id}/").status_code, 204)


class RsvpApiTests(APITestCase):
    def test_guest_can_create_but_not_list(self):
        res = self.client.post(
            "/api/rsvps/",
            {"name": "Lan", "attending": True, "events": ["thanh-hon", "thanh-hon"]},
            format="json",
        )
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.data["events"], ["thanh-hon"])
        self.assertEqual(res.data["event_labels"], ["Lễ Thành Hôn"])
        self.assertEqual(self.client.get("/api/rsvps/").status_code, 403)

    def test_attending_requires_event_and_declining_clears_events(self):
        res = self.client.post("/api/rsvps/", {"name": "B", "attending": True, "events": []}, format="json")
        self.assertEqual(res.status_code, 400)
        res = self.client.post(
            "/api/rsvps/", {"name": "B", "attending": False, "events": ["vu-quy"]}, format="json"
        )
        self.assertEqual(res.status_code, 201)
        self.assertEqual(Rsvp.objects.get().events, [])

    def test_unknown_event_rejected(self):
        res = self.client.post("/api/rsvps/", {"name": "C", "events": ["abc"]}, format="json")
        self.assertEqual(res.status_code, 400)


@override_settings(SITE_URL="https://thiep.example")
class InvitationApiTests(APITestCase):
    def test_lookup_returns_only_greeting(self):
        Invitation.objects.create(code="Co-Lan", guest_name="Nguyễn Thị Lan", display_name="Cô Lan và gia đình")
        res = self.client.get("/api/invitations/CO-LAN/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.data, {"code": "co-lan", "display_name": "Cô Lan và gia đình"})

    def test_greeting_falls_back_to_guest_name(self):
        Invitation.objects.create(code="minh", guest_name="Anh Minh")
        self.assertEqual(self.client.get("/api/invitations/minh/").data["display_name"], "Anh Minh")

    def test_unknown_code_is_404_and_no_list_endpoint(self):
        self.assertEqual(self.client.get("/api/invitations/khong-co/").status_code, 404)
        self.assertEqual(self.client.get("/api/invitations/").status_code, 404)

    def test_code_and_link_are_generated(self):
        invitation = Invitation.objects.create(guest_name="Bác Hải")
        self.assertRegex(invitation.code, r"^[a-z0-9]{6}$")
        self.assertEqual(invitation.link, f"https://thiep.example/?code={invitation.code}")
