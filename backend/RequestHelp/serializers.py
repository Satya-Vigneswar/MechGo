from rest_framework import serializers
from .models import BreakdownRequest

class BreakdownRequestSerializer(serializers.ModelSerializer):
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
        ]
