from django.db import models

# Create your models here.
from RequestHelp.models import BreakdownRequest
from django.contrib.auth.models import User

class Message(models.Model):
    sender = models.ForeignKey(User, on_delete=models.CASCADE)
    breakdown = models.ForeignKey(
        BreakdownRequest,
        on_delete=models.CASCADE,
        related_name="messages"
    )
    text = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
