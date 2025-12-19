from django.urls import path
from . import views

urlpatterns = [
    path('hello-team/',views.hello_team,name='hello-team'),
]