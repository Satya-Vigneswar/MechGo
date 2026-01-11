from django.urls import path

from .views import send_message,get_messages

urlpatterns = [
    path("chat/send/", send_message),
    path("chat/<int:breakdown_id>/", get_messages),

]