from rest_framework import serializers
from .models import BreakdownRequest

class BreakdownRequestSerializer(serializers.ModelSerializer):
    mechanic = serializers.SerializerMethodField()

    class Meta:
        model = BreakdownRequest
        fields = [
            "id",
            "latitude",
            "longitude",
            "vehicle_type",
            "problem",
            "contact_number",
            "status",
            "created_at",
            "mechanic",
        ]

    def get_mechanic(self, obj):
        if obj.assigned_mechanic:
            return {
                "shop_name": obj.assigned_mechanic.shop_name,
                "phone": obj.assigned_mechanic.contact_number,
            }
        return None
