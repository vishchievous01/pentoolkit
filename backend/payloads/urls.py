from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PayloadTemplateViewSet, UserPayloadViewSet

router = DefaultRouter()
router.register(r'templates', PayloadTemplateViewSet, basename='template')
router.register(r'payloads', UserPayloadViewSet, basename='payload')

urlpatterns = [
    path('', include(router.urls)),
]