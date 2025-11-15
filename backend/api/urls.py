from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    HeroSectionViewSet, FooterContentViewSet, CompanyInfoViewSet, ServiceViewSet, StrategicObjectiveViewSet,
    ProjectViewSet, TrainingProgramViewSet, SocialMediaViewSet,
    submit_contact
)

router = DefaultRouter()
router.register(r'hero-section', HeroSectionViewSet, basename='hero-section')
router.register(r'footer-content', FooterContentViewSet, basename='footer-content')
router.register(r'company-info', CompanyInfoViewSet, basename='company-info')
router.register(r'services', ServiceViewSet, basename='services')
router.register(r'objectives', StrategicObjectiveViewSet, basename='objectives')
router.register(r'projects', ProjectViewSet, basename='projects')
router.register(r'training', TrainingProgramViewSet, basename='training')
router.register(r'social-media', SocialMediaViewSet, basename='social-media')

urlpatterns = [
    path('', include(router.urls)),
    path('contact/', submit_contact, name='contact'),
]
