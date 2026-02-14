from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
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

    requests_qs = BreakdownRequest.objects.filter(
        assigned_mechanic=mechanic,
        status="assigned"
    )

    user_points = []
    for r in requests_qs:
        user_points.append({
            "id": r.id,
            "lat": r.latitude,
            "lng": r.longitude,
            "vehicle": r.vehicle_type,
            "problem": r.problem,
            "contact": r.contact_number,
            "user_name": r.user.username,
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

    mechanics = MechanicProfile.objects.filter(is_approved=True,is_online=True)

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


from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import BreakdownRequest, MechanicProfile


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def assign_mechanic(request):
    breakdown_id = request.data.get("breakdown_id")
    mechanic_id = request.data.get("mechanic_id")

    if not breakdown_id or not mechanic_id:
        return Response(
            {"detail": "breakdown_id and mechanic_id required"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    try:
        breakdown = BreakdownRequest.objects.get(
            id=breakdown_id, user=request.user
        )
    except BreakdownRequest.DoesNotExist:
        return Response(
            {"detail": "Breakdown not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    try:
        mechanic = MechanicProfile.objects.get(id=mechanic_id)
    except MechanicProfile.DoesNotExist:
        return Response(
            {"detail": "Mechanic not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    if breakdown.assigned_mechanic:
        return Response(
            {"detail": "Mechanic already assigned"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    breakdown.assigned_mechanic = mechanic
    breakdown.status = "assigned"  # if you have status field
    breakdown.save()

    return Response(
        {"message": "Mechanic assigned successfully"},
        status=status.HTTP_200_OK,
    )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def respond_to_request(request):
    breakdown_id = request.data.get("breakdown_id")
    action = request.data.get("action")  # "accept", "reject", or "completed"

    if action not in ["accept", "reject", "completed"]:
        return Response({"detail": "Invalid action"}, status=400)

    try:
        mechanic = MechanicProfile.objects.get(user=request.user)
    except MechanicProfile.DoesNotExist:
        return Response({"detail": "Not a mechanic"}, status=403)

    try:
        breakdown = BreakdownRequest.objects.get(
            id=breakdown_id,
            assigned_mechanic=mechanic
        )
    except BreakdownRequest.DoesNotExist:
        return Response({"detail": "Request not found"}, status=404)

    # Handle state transitions
    if action in ["accept", "reject"]:
        if breakdown.status != "assigned":
            return Response({"detail": "Invalid request state"}, status=400)
        breakdown.status = "accepted" if action == "accept" else "rejected"
        breakdown.save()
        return Response({"message": f"Request {action}ed"})

    # completed
    if action == "completed":
        # Only an accepted request can be completed
        if breakdown.status != "accepted":
            return Response({"detail": "Only accepted requests can be completed"}, status=400)
        breakdown.status = "completed"
        breakdown.save()
        return Response({"message": "Request completed"})


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def mechanic_requests(request):
    mechanic = MechanicProfile.objects.get(user=request.user)

    requests = BreakdownRequest.objects.filter(
        assigned_mechanic=mechanic,
        status__in=["assigned", "accepted"]
    )

    serializer = BreakdownRequestSerializer(requests, many=True)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def user_active_request(request):
    breakdown = BreakdownRequest.objects.filter(
        user=request.user,
        status__in=["pending", "assigned", "accepted"]
    ).order_by("-created_at").first()

    if not breakdown:
        return Response({"has_request": False})

    mechanic = breakdown.assigned_mechanic
    mechanic_data = None
    if mechanic:
        mechanic_data = {"shop_name": mechanic.shop_name, "phone": mechanic.contact_number}

    return Response({
        "has_request": True,
        "status": breakdown.status,
        "breakdown_id": breakdown.id,
        "vehicle_type": breakdown.vehicle_type,
        "problem": breakdown.problem,
        "mechanic": mechanic_data,
    })


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def cancel_request(request):
    breakdown_id = request.data.get("breakdown_id")

    breakdown = BreakdownRequest.objects.get(
        id=breakdown_id,
        user=request.user
    )

    breakdown.status = "cancelled"
    breakdown.save()

    return Response({"message": "Request cancelled"})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mechanic_status(request):
    try:
        mechanic = MechanicProfile.objects.get(user=request.user)
        return Response({'status': mechanic.status})
    except MechanicProfile.DoesNotExist:
        return Response({'status': 'PENDING_LOCATION'})


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def user_requests(request):
    requests = BreakdownRequest.objects.filter(user=request.user).order_by("-created_at")
    serializer = BreakdownRequestSerializer(requests, many=True)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def mechanic_job_history(request):
    mechanic = MechanicProfile.objects.get(user=request.user)
    requests = BreakdownRequest.objects.filter(
        assigned_mechanic=mechanic,
        status="completed"
    ).order_by("-created_at")
    serializer = BreakdownRequestSerializer(requests, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def mechanic_profile(request):
    mechanic = MechanicProfile.objects.get(user=request.user)
    return Response({
        'shop_name': mechanic.shop_name,
        'contact_number': mechanic.contact_number,
        'latitude': mechanic.latitude,
        'longitude': mechanic.longitude,
        'status': mechanic.status,
        'is_approved': mechanic.is_approved,
        'is_online': mechanic.is_online,
        'rating': mechanic.rating,
        'earnings': mechanic.earnings,
        'today_earnings': mechanic.todayEarnings,
        'jobs_today': mechanic.jobsToday,
    })




# @api_view(['POST'])
# @permission_classes([IsAuthenticated])
# def toggle_online_status(request):
#     mechanic = MechanicProfile.objects.get(user=request.user)
#     mechanic.is_online = not mechanic.is_online
#     mechanic.save()
#     return Response({'is_online': mechanic.is_online})

from rest_framework.response import Response
from rest_framework import status

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_online_status(request):
    try:
        mechanic = MechanicProfile.objects.get(user=request.user)
    except MechanicProfile.DoesNotExist:
        return Response(
            {"error": "Mechanic profile not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    mechanic.is_online = not mechanic.is_online
    mechanic.save()

    return Response({"is_online": mechanic.is_online})

