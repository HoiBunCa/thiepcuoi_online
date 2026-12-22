from rest_framework import serializers

from .models import EVENT_LABELS, Invitation, Rsvp, Wish


def is_staff_request(serializer):
    request = serializer.context.get("request")
    return bool(request and request.user and request.user.is_staff)


class WishSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wish
        fields = ["id", "name", "side", "message", "is_visible", "created_at"]
        read_only_fields = ["created_at"]

    def get_fields(self):
        fields = super().get_fields()
        if not is_staff_request(self):
            fields["is_visible"].read_only = True
        return fields

    def validate_name(self, value):
        return value.strip()

    def validate_message(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("Lời chúc không được để trống.")
        return value


class InvitationSerializer(serializers.ModelSerializer):
    """Chỉ trả về phần khách thấy trên phong bì."""

    display_name = serializers.CharField(source="greeting", read_only=True)

    class Meta:
        model = Invitation
        fields = ["code", "display_name"]


class RsvpSerializer(serializers.ModelSerializer):
    events = serializers.ListField(
        child=serializers.ChoiceField(choices=list(EVENT_LABELS)),
        required=False,
        allow_empty=True,
    )
    event_labels = serializers.ListField(read_only=True)

    class Meta:
        model = Rsvp
        fields = [
            "id",
            "name",
            "phone",
            "attending",
            "events",
            "event_labels",
            "note",
            "created_at",
        ]
        read_only_fields = ["created_at"]

    def validate(self, attrs):
        attending = attrs.get("attending", getattr(self.instance, "attending", True))
        events = attrs.get("events", getattr(self.instance, "events", []))
        if not attending:
            attrs["events"] = []
        elif not events:
            raise serializers.ValidationError(
                {"events": "Vui lòng chọn ít nhất một sự kiện."}
            )
        else:
            attrs["events"] = list(dict.fromkeys(events))
        return attrs
