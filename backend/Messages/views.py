from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Message
from .serializers import MessageSerializer

# views.py
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def send_message(request):
    Message.objects.create(
        sender=request.user,
        breakdown_id=request.data["breakdown_id"],
        text=request.data["text"]
    )
    return Response({"message": "sent"})

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_messages(request, breakdown_id):
    messages = Message.objects.filter(
        breakdown_id=breakdown_id
    ).order_by("timestamp")

    serializer = MessageSerializer(messages, many=True)
    return Response(serializer.data)
