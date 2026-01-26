from django.urls import path
from .views import BreakdownRequestCreateView,set_mechanic_location, mechanic_dashboard_map,nearby_mechanics,assign_mechanic,respond_to_request,mechanic_requests,user_active_request,cancel_request,mechanic_status,user_requests,mechanic_job_history,mechanic_profile,toggle_online_status

urlpatterns = [
    path("breakdown/create/", BreakdownRequestCreateView.as_view()),
    path('set-location/', set_mechanic_location),
    path('map-data/', mechanic_dashboard_map),
    path("nearby-mechanics/", nearby_mechanics),
    path("assign-mechanic/", assign_mechanic, name="assign-mechanic"),
    path("respond-request/", respond_to_request),
    path("mechanic/requests/", mechanic_requests),
    path("user/active-request/", user_active_request),
    path("cancel-request/",cancel_request),
    path("mechanic/status/", mechanic_status),
    path("user/requests/", user_requests),
    path("mechanic/job-history/", mechanic_job_history),
    path("mechanic/profile/", mechanic_profile),
    path("mechanic/toggle-online/", toggle_online_status),

]
