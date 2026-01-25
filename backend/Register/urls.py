from django.urls import path
from .views import MechanicRegisterView,UserRegisterView,LoginView
from rest_framework_simplejwt.views import TokenRefreshView

from . import views

urlpatterns = [
    path('hello-team/',views.hello_team,name='hello-team'),
    path('register/mechanic/',MechanicRegisterView.as_view(),name='mechanic-register'),
    path('register/user/',UserRegisterView.as_view(),name='user=register'),

    path('login/', LoginView.as_view(), name='login'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]