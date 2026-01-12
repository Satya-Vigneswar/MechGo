from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
# Create your views here.

@api_view(['GET'])
def hello_team(request):
    return Response({'message':'Hello team 5'})

@api_view(['GET'])
def root_view(request):
    return Response({'message': 'Welcome to MechGo API'})

from . serializers import MechanicSerializer,UserSerializer,LoginSerializer
from rest_framework import generics
from rest_framework.permissions import AllowAny
from django.contrib.auth import get_user_model

User = get_user_model()


class MechanicRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = MechanicSerializer
    permission_classes = [AllowAny]

class UserRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.views import APIView
from rest_framework import status

# Login
class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        role = serializer.validated_data['role']

        refresh = RefreshToken.for_user(user)

        # include mechanic status when applicable so frontend can route correctly
        mechanic_status = None
        if role == 'mechanic':
            from RequestHelp.models import MechanicProfile
            try:
                profile = MechanicProfile.objects.get(user=user)
                mechanic_status = profile.status
            except MechanicProfile.DoesNotExist:
                mechanic_status = None

        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "role": role,
            "mechanic_status": mechanic_status,
            "user":{
                "id":user.id,
                "username":user.username,
                "email":user.email,
            }
        }, status=status.HTTP_200_OK)
    
