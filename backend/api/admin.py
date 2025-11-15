from django.contrib import admin
from .models import (
    HeroSection, FooterContent, CompanyInfo, Service, ServiceImage, ServiceVideo, StrategicObjective, 
    Project, ProjectImage, ProjectVideo, TrainingProgram, ContactSubmission, SocialMedia
)


@admin.register(HeroSection)
class HeroSectionAdmin(admin.ModelAdmin):
    list_display = ['title', 'title_ar', 'is_active', 'updated_at']
    fieldsets = (
        ('Main Content / المحتوى الرئيسي', {
            'fields': ('title', 'title_ar', 'subtitle', 'subtitle_ar', 'hero_image', 'intro_video')
        }),
        ('Call to Action Buttons / أزرار الدعوة للعمل', {
            'fields': (
                ('primary_button_text', 'primary_button_text_ar'),
                ('secondary_button_text', 'secondary_button_text_ar')
            )
        }),
        ('Statistics / الإحصائيات', {
            'fields': (
                ('projects_count', 'projects_label', 'projects_label_ar'),
                ('experience_count', 'experience_label', 'experience_label_ar'),
                ('success_count', 'success_label', 'success_label_ar')
            ),
            'description': 'Statistics displayed in the hero section'
        }),
        ('Consultation Card / بطاقة الاستشارة', {
            'fields': (
                ('consultation_title', 'consultation_title_ar'),
                ('feature_assessment', 'feature_assessment_ar'),
                ('feature_design', 'feature_design_ar'),
                ('feature_guidance', 'feature_guidance_ar'),
                ('feature_planning', 'feature_planning_ar')
            ),
            'description': 'Free consultation offer content'
        }),
        ('Contact Form / نموذج الاتصال', {
            'fields': (
                ('form_name_placeholder', 'form_name_placeholder_ar'),
                ('form_email_placeholder', 'form_email_placeholder_ar'),
                ('form_phone_placeholder', 'form_phone_placeholder_ar'),
                ('form_submit_text', 'form_submit_text_ar'),
                ('form_note', 'form_note_ar')
            ),
            'description': 'Contact form text and placeholders'
        }),
        ('Settings / الإعدادات', {
            'fields': ('is_active',)
        }),
    )
    
    def has_add_permission(self, request):
        # Allow adding only if no instance exists
        return not HeroSection.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        # Prevent deletion to ensure at least one instance exists
        return False


@admin.register(FooterContent)
class FooterContentAdmin(admin.ModelAdmin):
    list_display = ['brand_name', 'brand_tagline', 'is_active', 'updated_at']
    fieldsets = (
        ('Brand Information / معلومات العلامة التجارية', {
            'fields': (
                'brand_name',
                ('brand_tagline', 'brand_tagline_ar'),
                ('brand_description', 'brand_description_ar')
            )
        }),
        ('Contact Information / معلومات الاتصال', {
            'fields': (
                'phone', 'email',
                ('location', 'location_ar')
            ),
            'description': 'Contact details displayed in footer'
        }),
        ('Social Media / وسائل التواصل الاجتماعي', {
            'fields': (
                'facebook_url', 'instagram_url', 'twitter_url'
            ),
            'description': 'Social media profile links'
        }),
        ('Services Section / قسم الخدمات', {
            'fields': (
                ('services_title', 'services_title_ar'),
                ('service_1_name', 'service_1_name_ar'),
                ('service_2_name', 'service_2_name_ar'),
                ('service_3_name', 'service_3_name_ar'),
                ('service_4_name', 'service_4_name_ar')
            ),
            'description': 'Services listed in footer'
        }),
        ('Navigation Sections / أقسام التنقل', {
            'fields': (
                ('company_title', 'company_title_ar'),
                ('contact_title', 'contact_title_ar')
            ),
            'description': 'Section headers in footer'
        }),
        ('Legal Pages / الصفحات القانونية', {
            'fields': (
                ('privacy_policy_text', 'privacy_policy_text_ar'),
                ('terms_of_service_text', 'terms_of_service_text_ar'),
                ('cookie_policy_text', 'cookie_policy_text_ar')
            ),
            'description': 'Legal page link texts'
        }),
        ('Copyright / حقوق الطبع والنشر', {
            'fields': (
                ('copyright_text', 'copyright_text_ar'),
            ),
            'description': 'Copyright notice text'
        }),
        ('Settings / الإعدادات', {
            'fields': ('is_active',)
        }),
    )
    
    def has_add_permission(self, request):
        # Allow adding only if no instance exists
        return not FooterContent.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        # Prevent deletion to ensure at least one instance exists
        return False


@admin.register(CompanyInfo)
class CompanyInfoAdmin(admin.ModelAdmin):
    list_display = ['name', 'name_ar', 'updated_at']
    fieldsets = (
        ('English Content', {
            'fields': ('name', 'description', 'vision', 'mission', 'values')
        }),
        ('Arabic Content / المحتوى العربي', {
            'fields': ('name_ar', 'description_ar', 'vision_ar', 'mission_ar', 'values_ar'),
            'classes': ['collapse']
        }),
    )


class ServiceImageInline(admin.TabularInline):
    model = ServiceImage
    extra = 1
    fields = ['image', 'caption', 'order']


class ServiceVideoInline(admin.TabularInline):
    model = ServiceVideo
    extra = 1
    fields = ['video', 'caption', 'order']


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['title', 'title_ar', 'order', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['title', 'title_ar', 'description', 'description_ar']
    list_editable = ['order', 'is_active']
    ordering = ['order', 'title']
    inlines = [ServiceImageInline, ServiceVideoInline]
    fieldsets = (
        ('English Content', {
            'fields': ('title', 'description', 'icon')
        }),
        ('Arabic Content / المحتوى العربي', {
            'fields': ('title_ar', 'description_ar'),
            'classes': ['collapse']
        }),
        ('Featured Media', {
            'fields': ('featured_image', 'featured_video'),
            'description': 'Main image and video for the service. Additional media can be added below.'
        }),
        ('Display Options', {
            'fields': ('order', 'is_active')
        }),
    )


@admin.register(StrategicObjective)
class StrategicObjectiveAdmin(admin.ModelAdmin):
    list_display = ['title', 'title_ar', 'order', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['title', 'title_ar', 'description', 'description_ar']
    list_editable = ['order', 'is_active']
    fieldsets = (
        ('English Content', {
            'fields': ('title', 'description')
        }),
        ('Arabic Content / المحتوى العربي', {
            'fields': ('title_ar', 'description_ar'),
            'classes': ['collapse']
        }),
        ('Display Options', {
            'fields': ('order', 'is_active')
        }),
    )


class ProjectImageInline(admin.TabularInline):
    model = ProjectImage
    extra = 1
    fields = ['image', 'caption', 'order']


class ProjectVideoInline(admin.TabularInline):
    model = ProjectVideo
    extra = 1
    fields = ['video', 'caption', 'order']


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'title_ar', 'category', 'location', 'completion_date', 'is_featured', 'is_active']
    list_filter = ['category', 'is_featured', 'is_active', 'completion_date']
    search_fields = ['title', 'title_ar', 'description', 'description_ar', 'location', 'location_ar']
    list_editable = ['is_featured', 'is_active']
    date_hierarchy = 'completion_date'
    inlines = [ProjectImageInline, ProjectVideoInline]
    fieldsets = (
        ('English Content', {
            'fields': ('title', 'description', 'category', 'location')
        }),
        ('Arabic Content / المحتوى العربي', {
            'fields': ('title_ar', 'description_ar', 'category_ar', 'location_ar'),
            'classes': ['collapse']
        }),
        ('Project Details', {
            'fields': ('completion_date', 'featured_image', 'video'),
            'description': 'Main project details. Additional media can be added below.'
        }),
        ('Display Options', {
            'fields': ('is_featured', 'is_active')
        }),
    )


@admin.register(TrainingProgram)
class TrainingProgramAdmin(admin.ModelAdmin):
    list_display = ['title', 'title_ar', 'duration', 'level', 'is_active', 'created_at']
    list_filter = ['level', 'is_active', 'created_at']
    search_fields = ['title', 'title_ar', 'description', 'description_ar', 'topics', 'topics_ar']
    list_editable = ['is_active']
    fieldsets = (
        ('English Content', {
            'fields': ('title', 'description', 'duration', 'level', 'topics')
        }),
        ('Arabic Content / المحتوى العربي', {
            'fields': ('title_ar', 'description_ar', 'duration_ar', 'level_ar', 'topics_ar'),
            'classes': ['collapse']
        }),
        ('Media & Display', {
            'fields': ('image', 'is_active')
        }),
    )


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'phone', 'subject', 'submitted_at', 'is_read']
    list_filter = ['is_read', 'submitted_at']
    search_fields = ['name', 'email', 'subject', 'message']
    readonly_fields = ['name', 'email', 'phone', 'subject', 'message', 'submitted_at']
    list_editable = ['is_read']
    date_hierarchy = 'submitted_at'
    fieldsets = (
        ('Contact Information', {
            'fields': ('name', 'email', 'phone')
        }),
        ('Message', {
            'fields': ('subject', 'message', 'submitted_at')
        }),
        ('Admin', {
            'fields': ('is_read', 'notes')
        }),
    )


@admin.register(SocialMedia)
class SocialMediaAdmin(admin.ModelAdmin):
    list_display = ['platform', 'url', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    ordering = ['order', 'platform']
