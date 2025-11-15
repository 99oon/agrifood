from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.core.mail import send_mail, mail_admins
from django.conf import settings
from rest_framework import generics, status
from rest_framework.response import Response
from .models import (
    HeroSection, FooterContent, CompanyInfo, Service, StrategicObjective, Project,
    TrainingProgram, ContactSubmission, SocialMedia
)
from .serializers import (
    HeroSectionSerializer, FooterContentSerializer, CompanyInfoSerializer, ServiceSerializer, StrategicObjectiveSerializer,
    ProjectSerializer, TrainingProgramSerializer, ContactSubmissionSerializer,
    SocialMediaSerializer
)


class BilingualViewMixin:
    """Mixin to add language support to views"""
    def get_serializer_context(self):
        context = super().get_serializer_context()
        # Get language from query parameter or header
        language = self.request.GET.get('lang', 'en')
        if language not in ['en', 'ar']:
            language = 'en'
        context['language'] = language
        return context


class HeroSectionViewSet(BilingualViewMixin, viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for hero section content
    """
    queryset = HeroSection.objects.filter(is_active=True)
    serializer_class = HeroSectionSerializer


class FooterContentViewSet(BilingualViewMixin, viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for footer content
    """
    queryset = FooterContent.objects.filter(is_active=True)
    serializer_class = FooterContentSerializer


class CompanyInfoViewSet(BilingualViewMixin, viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for company information
    """
    queryset = CompanyInfo.objects.all()
    serializer_class = CompanyInfoSerializer


class ServiceViewSet(BilingualViewMixin, viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for services
    """
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class StrategicObjectiveViewSet(BilingualViewMixin, viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for strategic objectives
    """
    queryset = StrategicObjective.objects.filter(is_active=True)
    serializer_class = StrategicObjectiveSerializer


class ProjectViewSet(BilingualViewMixin, viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for projects
    """
    queryset = Project.objects.filter(is_active=True).prefetch_related('images')
    serializer_class = ProjectSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        featured = self.request.query_params.get('featured', None)
        if featured is not None and featured.lower() == 'true':
            queryset = queryset.filter(is_featured=True)
        return queryset


class TrainingProgramViewSet(BilingualViewMixin, viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for training programs
    """
    queryset = TrainingProgram.objects.filter(is_active=True)
    serializer_class = TrainingProgramSerializer


class SocialMediaViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for social media links
    """
    queryset = SocialMedia.objects.filter(is_active=True)
    serializer_class = SocialMediaSerializer


@api_view(['POST'])
def submit_contact(request):
    """
    API endpoint for contact form submission. Saves to DB and sends notification email.
    """
    serializer = ContactSubmissionSerializer(data=request.data)
    if serializer.is_valid():
        submission = serializer.save()

        # Compose email content
        subject = submission.subject or f"New contact message from {submission.name}"
        body_lines = [
            f"You have received a new contact message:",
            "",
            f"Name: {submission.name}",
            f"Email: {submission.email}",
            f"Phone: {submission.phone or '-'}",
            f"Subject: {submission.subject or '-'}",
            "",
            "Message:",
            submission.message,
            "",
            f"Submitted at: {submission.submitted_at}"
        ]
        body = "\n".join(body_lines)

        # Recipient configuration
        recipient_list = getattr(settings, 'CONTACT_NOTIFICATION_RECIPIENTS', None) or ['ja1119@protonmail.com']
        from_email = getattr(settings, 'DEFAULT_FROM_EMAIL', 'no-reply@localhost')

        try:
            send_mail(subject, body, from_email, recipient_list, fail_silently=False)
            # Optionally notify admins if configured
            if getattr(settings, 'SEND_CONTACT_TO_ADMINS', False):
                mail_admins(subject, body, fail_silently=True)
        except Exception as e:
            # Still return success for UX, but log could be added
            pass

        return Response(
            {'message': 'Thank you for your message. We will get back to you soon!'},
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
