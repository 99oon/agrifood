from rest_framework import serializers
from .models import (
    HeroSection, FooterContent, CompanyInfo, Service, ServiceImage, ServiceVideo, StrategicObjective, 
    Project, ProjectImage, ProjectVideo, TrainingProgram, ContactSubmission, SocialMedia
)


class BilingualModelMixin:
    """Mixin to handle bilingual content based on language parameter"""
    def to_representation(self, instance):
        data = super().to_representation(instance)
        language = self.context.get('language', 'en')
        
        if language == 'ar':
            # Replace English fields with Arabic ones if they exist and are not empty
            bilingual_fields = getattr(self.Meta, 'bilingual_fields', [])
            for field in bilingual_fields:
                ar_field = f"{field}_ar"
                if hasattr(instance, ar_field):
                    ar_value = getattr(instance, ar_field)
                    if ar_value and ar_value.strip():  # Check for non-empty content
                        data[field] = ar_value
        
        return data


class HeroSectionSerializer(BilingualModelMixin, serializers.ModelSerializer):
    class Meta:
        model = HeroSection
        fields = [
            'id', 'title', 'subtitle', 'primary_button_text', 'secondary_button_text',
            'projects_count', 'projects_label', 'experience_count', 'experience_label',
            'success_count', 'success_label', 'consultation_title',
            'feature_assessment', 'feature_design', 'feature_guidance', 'feature_planning',
            'form_name_placeholder', 'form_email_placeholder', 'form_phone_placeholder',
            'form_submit_text', 'form_note', 'hero_image', 'intro_video', 'updated_at'
        ]
        bilingual_fields = [
            'title', 'subtitle', 'primary_button_text', 'secondary_button_text',
            'projects_label', 'experience_label', 'success_label', 'consultation_title',
            'feature_assessment', 'feature_design', 'feature_guidance', 'feature_planning',
            'form_name_placeholder', 'form_email_placeholder', 'form_phone_placeholder',
            'form_submit_text', 'form_note'
        ]


class FooterContentSerializer(BilingualModelMixin, serializers.ModelSerializer):
    class Meta:
        model = FooterContent
        fields = [
            'id', 'brand_name', 'brand_tagline', 'brand_description', 'phone', 'email', 'location',
            'facebook_url', 'instagram_url', 'twitter_url', 'services_title', 
            'service_1_name', 'service_2_name', 'service_3_name', 'service_4_name',
            'company_title', 'contact_title', 'privacy_policy_text', 'terms_of_service_text',
            'cookie_policy_text', 'copyright_text', 'updated_at'
        ]
        bilingual_fields = [
            'brand_tagline', 'brand_description', 'location', 'services_title',
            'service_1_name', 'service_2_name', 'service_3_name', 'service_4_name',
            'company_title', 'contact_title', 'privacy_policy_text', 'terms_of_service_text',
            'cookie_policy_text', 'copyright_text'
        ]


class CompanyInfoSerializer(BilingualModelMixin, serializers.ModelSerializer):
    class Meta:
        model = CompanyInfo
        fields = ['id', 'name', 'description', 'vision', 'mission', 'values', 'updated_at']
        bilingual_fields = ['name', 'description', 'vision', 'mission', 'values']


class ServiceImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceImage
        fields = ['id', 'image', 'caption', 'order']


class ServiceVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceVideo
        fields = ['id', 'video', 'caption', 'order']


class ServiceSerializer(BilingualModelMixin, serializers.ModelSerializer):
    images = ServiceImageSerializer(many=True, read_only=True)
    videos = ServiceVideoSerializer(many=True, read_only=True)

    class Meta:
        model = Service
        fields = ['id', 'title', 'description', 'icon', 'featured_image', 'featured_video', 'images', 'videos', 'order', 'is_active']
        bilingual_fields = ['title', 'description']


class StrategicObjectiveSerializer(BilingualModelMixin, serializers.ModelSerializer):
    class Meta:
        model = StrategicObjective
        fields = ['id', 'title', 'description', 'order']
        bilingual_fields = ['title', 'description']


class ProjectImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectImage
        fields = ['id', 'image', 'caption', 'order']


class ProjectVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectVideo
        fields = ['id', 'video', 'caption', 'order']


class ProjectSerializer(BilingualModelMixin, serializers.ModelSerializer):
    images = ProjectImageSerializer(many=True, read_only=True)
    videos = ProjectVideoSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = [
            'id', 'title', 'description', 'location', 'completion_date',
            'category', 'featured_image', 'video', 'is_featured', 'images', 'videos'
        ]
        bilingual_fields = ['title', 'description', 'location', 'category']


class TrainingProgramSerializer(BilingualModelMixin, serializers.ModelSerializer):
    class Meta:
        model = TrainingProgram
        fields = ['id', 'title', 'description', 'duration', 'level', 'topics', 'image']
        bilingual_fields = ['title', 'description', 'duration', 'level', 'topics']


class ContactSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = ['id', 'name', 'email', 'phone', 'subject', 'message']
        read_only_fields = ['id']


class SocialMediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialMedia
        fields = ['id', 'platform', 'url', 'icon', 'order']
