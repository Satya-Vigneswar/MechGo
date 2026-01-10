# from django.urls import path
# from .views import create_breakdown
# from . import views

# urlpatterns = [
#     path('user/breakdown/',create_breakdown.as_view(),name='breakdown')
# ]

from django.urls import path
from .views import BreakdownRequestCreateView,set_mechanic_location, mechanic_dashboard_map,nearby_mechanics

urlpatterns = [
    path("breakdown/create/", BreakdownRequestCreateView.as_view()),
    path('set-location/', set_mechanic_location),
    path('map-data/', mechanic_dashboard_map),
    path("nearby-mechanics/", nearby_mechanics),

]
