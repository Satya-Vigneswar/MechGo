from django.db import models
# from django.contrib.auth import get_user_model

# User = get_user_model()

# Create your models here.
# class BreakdownRequest(models.Model):
#     user = models.ForeignKey(User, on_delete=models.CASCADE,related_name='breakdown_requests')
#     email = models.ForeignKey(User,on_delete=models.CASCADE,related_name='email_requests')
#     latitude = models.FloatField()
#     longitude = models.FloatField()
#     contactNumber = models.IntegerField()
#     status = models.CharField(max_length=20, default="pending")
#     created_at = models.DateTimeField(auto_now_add=True)

from django.contrib.auth.models import User
from django.db import models

class BreakdownRequest(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="breakdown_requests"
    )

    latitude = models.FloatField()
    longitude = models.FloatField()

    vehicle_type = models.CharField(max_length=50)
    problem = models.TextField()

    contact_number = models.CharField(max_length=15)

    status = models.CharField(
        max_length=20,
        default="pending",
        choices=[
            ("pending", "Pending"),
            ("accepted", "Accepted"),
            ("completed", "Completed")
        ]
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.status}"

# mechanics/models.py
from django.contrib.auth.models import User
from django.db import models

# class MechanicProfile(models.Model):
#     user = models.OneToOneField(User, on_delete=models.CASCADE)
#     latitude = models.FloatField(null=True,blank=True)
#     longitude = models.FloatField(null=True,blank=True)
#     is_online = models.BooleanField(default=False)

#     def __str__(self):
#         return self.user.username

class MechanicProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    shop_name = models.CharField(max_length=150)
    contact_number = models.CharField(max_length=15)

    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)

    status = models.CharField(
        max_length=20,
        choices=[
            ("PENDING_LOCATION", "PendingLocation"),
            ("PENDING_APPROVAL","PendingApproval"),
            ("APPROVED", "Approved"),
            ("REJECTED", "Rejected"),
        ],
        default="PENDING_LOCATION",
    )

    is_approved = models.BooleanField(default=False)
    is_online = models.BooleanField(default=False)

    def __str__(self):
        return self.user.username
