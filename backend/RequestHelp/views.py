from django.shortcuts import render
# from .models import BreakdownRequest
from rest_framework.decorators import api_view
from rest_framework.response import Response

# Create your views here.

# @api_view(['POST'])
# def create_breakdown(request):
#     from .models import BreakdownRequest
#     BreakdownRequest.objects.create(
#         user=request.user,
#         email=request.email,
#         contactNumber=request.data['contactNumber'],
#         latitude=request.data['latitude'],
#         longitude=request.data['longitude'],
#         status = request.data['status']
#     )
#     return Response({"message": "Breakdown reported"})

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .serializers import BreakdownRequestSerializer

class BreakdownRequestCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = BreakdownRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        breakdown = serializer.save(user=request.user)

        return Response(
            BreakdownRequestSerializer(breakdown).data,
            status=status.HTTP_201_CREATED
        )

# mechanics/views.py
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import MechanicProfile

# mechanics/views.py
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import MechanicProfile

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def set_mechanic_location(request):
    print("REQUEST DATA 👉", request.data)  # DEBUG LINE

    lat = request.data.get("latitude")
    lng = request.data.get("longitude")
    shop_name = request.data.get("shop_name")
    contact = request.data.get("contact_number")
    stat = request.data.get("status")

    if not lat or not lng:
        return Response(
            {"error": "Latitude and longitude required"},
            status=400
        )

    profile, created = MechanicProfile.objects.get_or_create(
        user=request.user,
        defaults={
            "latitude": lat,
            "longitude": lng,
            "shop_name": shop_name,
            "contact_number": contact,
            "status": stat,
        }
    )

    # if profile already existed → update it
    if not created:
        profile.latitude = lat
        profile.longitude = lng
        profile.shop_name = shop_name
        profile.contact_number = contact
        profile.status = stat
        profile.save()

    return Response({"message": "Location saved"})


# mechanics/views.py
from .models import BreakdownRequest

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mechanic_dashboard_map(request):
    mechanic = MechanicProfile.objects.get(user=request.user)

    requests_qs = BreakdownRequest.objects.filter(status='pending')

    user_points = []
    for r in requests_qs:
        user_points.append({
            "id": r.id,
            "lat": r.latitude,
            "lng": r.longitude,
            "vehicle": r.vehicle_type,
            "problem": r.problem
        })

    return Response({
        "mechanic_location": {
            "lat": mechanic.latitude,
            "lng": mechanic.longitude
        },
        "requests": user_points
    })

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import MechanicProfile
from .utils import haversine

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def nearby_mechanics(request):
    user_lat = float(request.GET.get("lat"))
    user_lng = float(request.GET.get("lng"))

    mechanics = MechanicProfile.objects.filter(is_approved=True)

    nearby = []

    for mech in mechanics:
        distance = haversine(
            user_lat, user_lng, mech.latitude, mech.longitude
        )
        if distance <= 10:  # 10 KM radius
            nearby.append({
                "id": mech.id,
                "shop_name": mech.shop_name,
                "phone": mech.contact_number,
                "latitude": mech.latitude,
                "longitude": mech.longitude,
                "distance": round(distance, 2),
            })

    return Response(nearby)
