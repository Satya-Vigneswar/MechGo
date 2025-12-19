from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
# Create your views here.

@api_view(['Get'])
def hello_team(request):
    return Response({'message':'Hello team 5'})

