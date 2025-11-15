from django.db import models
from django.utils import timezone


class HeroSection(models.Model):
    """Hero section content management"""
    # Main Content
    title = models.CharField(max_length=200, default="Modern Agriculture Solutions", help_text="Main hero title")
    title_ar = models.CharField(max_length=200, default="حلول زراعية حديثة", help_text="Arabic main title")
    subtitle = models.TextField(default="Comprehensive agricultural solutions for protected farming, greenhouse technology, and sustainable agriculture practices.", help_text="Hero subtitle/description")
    subtitle_ar = models.TextField(default="حلول زراعية شاملة للزراعة المحمية وتكنولوجيا البيوت المحمية وممارسات الزراعة المستدامة.", help_text="Arabic subtitle")
    
    # Call to Action Buttons
    primary_button_text = models.CharField(max_length=100, default="Start Your Farm Project", help_text="Primary CTA button text")
    primary_button_text_ar = models.CharField(max_length=100, default="ابدأ مشروعك الزراعي", help_text="Arabic primary button text")
    secondary_button_text = models.CharField(max_length=100, default="View Our Projects", help_text="Secondary CTA button text")
    secondary_button_text_ar = models.CharField(max_length=100, default="شاهد مشاريعنا", help_text="Arabic secondary button text")
    
    # Statistics
    projects_count = models.CharField(max_length=10, default="150+", help_text="Projects statistic")
    projects_label = models.CharField(max_length=50, default="Farm Projects", help_text="Projects label")
    projects_label_ar = models.CharField(max_length=50, default="مشاريع زراعية", help_text="Arabic projects label")
    
    experience_count = models.CharField(max_length=10, default="10+", help_text="Years of experience")
    experience_label = models.CharField(max_length=50, default="Years Experience", help_text="Experience label")
    experience_label_ar = models.CharField(max_length=50, default="سنوات خبرة", help_text="Arabic experience label")
    
    success_count = models.CharField(max_length=10, default="95%", help_text="Success rate")
    success_label = models.CharField(max_length=50, default="Success Rate", help_text="Success rate label")
    success_label_ar = models.CharField(max_length=50, default="معدل النجاح", help_text="Arabic success label")
    
    # Consultation Card
    consultation_title = models.CharField(max_length=200, default="Free Agricultural Consultation", help_text="Consultation card title")
    consultation_title_ar = models.CharField(max_length=200, default="استشارة زراعية مجانية", help_text="Arabic consultation title")
    
    # Consultation Features
    feature_assessment = models.CharField(max_length=100, default="Farm Site Assessment", help_text="Feature 1")
    feature_assessment_ar = models.CharField(max_length=100, default="تقييم موقع المزرعة", help_text="Arabic feature 1")
    feature_design = models.CharField(max_length=100, default="Greenhouse Design", help_text="Feature 2")
    feature_design_ar = models.CharField(max_length=100, default="تصميم البيوت المحمية", help_text="Arabic feature 2")
    feature_guidance = models.CharField(max_length=100, default="Crop Selection Guidance", help_text="Feature 3")
    feature_guidance_ar = models.CharField(max_length=100, default="إرشاد اختيار المحاصيل", help_text="Arabic feature 3")
    feature_planning = models.CharField(max_length=100, default="Investment Planning", help_text="Feature 4")
    feature_planning_ar = models.CharField(max_length=100, default="تخطيط الاستثمار", help_text="Arabic feature 4")
    
    # Form Elements
    form_name_placeholder = models.CharField(max_length=100, default="Your Name", help_text="Name input placeholder")
    form_name_placeholder_ar = models.CharField(max_length=100, default="اسمك", help_text="Arabic name placeholder")
    form_email_placeholder = models.CharField(max_length=100, default="Email Address", help_text="Email input placeholder")
    form_email_placeholder_ar = models.CharField(max_length=100, default="عنوان البريد الإلكتروني", help_text="Arabic email placeholder")
    form_phone_placeholder = models.CharField(max_length=100, default="Phone Number", help_text="Phone input placeholder")
    form_phone_placeholder_ar = models.CharField(max_length=100, default="رقم الهاتف", help_text="Arabic phone placeholder")
    form_submit_text = models.CharField(max_length=100, default="Schedule Farm Consultation", help_text="Submit button text")
    form_submit_text_ar = models.CharField(max_length=100, default="جدولة استشارة زراعية", help_text="Arabic submit text")
    form_note = models.CharField(max_length=200, default="Usually responds within 24 hours", help_text="Form note text")
    form_note_ar = models.CharField(max_length=200, default="عادة ما يتم الرد خلال 24 ساعة", help_text="Arabic form note")
    
    # Background Image
    hero_image = models.ImageField(upload_to='hero/', blank=True, null=True, help_text="Hero background image")
    
    # Introduction Video
    intro_video = models.FileField(upload_to='hero/videos/', blank=True, null=True, help_text="Introduction video for the hero card")
    
    # Meta
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = "Hero Section"
        verbose_name_plural = "Hero Section"
    
    def __str__(self):
        return "Hero Section Content"
    
    def save(self, *args, **kwargs):
        # Ensure only one instance exists
        if not self.pk and HeroSection.objects.exists():
            raise ValueError('There can only be one Hero Section instance')
        return super().save(*args, **kwargs)


class FooterContent(models.Model):
    """Footer content management"""
    # Brand Section
    brand_name = models.CharField(max_length=100, default="AgriFood", help_text="Brand name")
    brand_tagline = models.CharField(max_length=100, default="Agricultural Business", help_text="Brand tagline")
    brand_tagline_ar = models.CharField(max_length=100, default="الأعمال الزراعية", help_text="Arabic brand tagline")
    brand_description = models.TextField(default="Providing comprehensive agricultural solutions for modern farming, greenhouse technology, and sustainable agriculture practices.", help_text="Brand description")
    brand_description_ar = models.TextField(default="تقديم حلول زراعية شاملة للزراعة الحديثة وتكنولوجيا البيوت المحمية وممارسات الزراعة المستدامة.", help_text="Arabic brand description")
    
    # Contact Information
    phone = models.CharField(max_length=20, default="+249 916 431 958", help_text="Contact phone number")
    email = models.EmailField(default="agrifoodaagricultural@gmail.com", help_text="Contact email")
    location = models.CharField(max_length=100, default="Kassala, Sudan", help_text="Business location")
    location_ar = models.CharField(max_length=100, default="كسلا، السودان", help_text="Arabic business location")
    
    # Social Media Links
    facebook_url = models.URLField(blank=True, null=True, help_text="Facebook page URL")
    instagram_url = models.URLField(blank=True, null=True, help_text="Instagram page URL")
    twitter_url = models.URLField(blank=True, null=True, help_text="Twitter page URL")
    
    # Services Section
    services_title = models.CharField(max_length=100, default="Services", help_text="Services section title")
    services_title_ar = models.CharField(max_length=100, default="الخدمات", help_text="Arabic services title")
    service_1_name = models.CharField(max_length=100, default="Greenhouse Solutions", help_text="Service 1 name")
    service_1_name_ar = models.CharField(max_length=100, default="حلول البيوت المحمية", help_text="Arabic service 1 name")
    service_2_name = models.CharField(max_length=100, default="Farm Development", help_text="Service 2 name")
    service_2_name_ar = models.CharField(max_length=100, default="تطوير المزارع", help_text="Arabic service 2 name")
    service_3_name = models.CharField(max_length=100, default="Agricultural Training", help_text="Service 3 name")
    service_3_name_ar = models.CharField(max_length=100, default="التدريب الزراعي", help_text="Arabic service 3 name")
    service_4_name = models.CharField(max_length=100, default="Consulting Services", help_text="Service 4 name")
    service_4_name_ar = models.CharField(max_length=100, default="خدمات الاستشارة", help_text="Arabic service 4 name")
    
    # Company Section
    company_title = models.CharField(max_length=100, default="Company", help_text="Company section title")
    company_title_ar = models.CharField(max_length=100, default="الشركة", help_text="Arabic company title")
    
    # Contact Section
    contact_title = models.CharField(max_length=100, default="Get In Touch", help_text="Contact section title")
    contact_title_ar = models.CharField(max_length=100, default="تواصل معنا", help_text="Arabic contact title")
    
    # Legal Links
    privacy_policy_text = models.CharField(max_length=100, default="Privacy Policy", help_text="Privacy policy link text")
    privacy_policy_text_ar = models.CharField(max_length=100, default="سياسة الخصوصية", help_text="Arabic privacy policy text")
    terms_of_service_text = models.CharField(max_length=100, default="Terms of Service", help_text="Terms of service link text")
    terms_of_service_text_ar = models.CharField(max_length=100, default="شروط الخدمة", help_text="Arabic terms of service text")
    cookie_policy_text = models.CharField(max_length=100, default="Cookie Policy", help_text="Cookie policy link text")
    cookie_policy_text_ar = models.CharField(max_length=100, default="سياسة الكوكيز", help_text="Arabic cookie policy text")
    
    # Copyright
    copyright_text = models.CharField(max_length=200, default="AgriFood Agricultural Business. All rights reserved.", help_text="Copyright text")
    copyright_text_ar = models.CharField(max_length=200, default="أجري فود للأعمال الزراعية. جميع الحقوق محفوظة.", help_text="Arabic copyright text")
    
    # Meta
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = "Footer Content"
        verbose_name_plural = "Footer Content"
    
    def __str__(self):
        return "Footer Content"
    
    def save(self, *args, **kwargs):
        # Ensure only one instance exists
        if not self.pk and FooterContent.objects.exists():
            raise ValueError('There can only be one Footer Content instance')
        return super().save(*args, **kwargs)


class CompanyInfo(models.Model):
    """Company information like vision, mission, values"""
    name = models.CharField(max_length=200, default="AgriFood Agricultural Business")
    name_ar = models.CharField(max_length=200, default="أجري فود للأعمال الزراعية", help_text="Arabic name")
    description = models.TextField()
    description_ar = models.TextField(blank=True, null=True, help_text="Arabic description")
    vision = models.TextField()
    vision_ar = models.TextField(blank=True, null=True, help_text="Arabic vision")
    mission = models.TextField()
    mission_ar = models.TextField(blank=True, null=True, help_text="Arabic mission")
    values = models.TextField(help_text="Comma-separated values")
    values_ar = models.TextField(blank=True, null=True, help_text="Arabic comma-separated values")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Company Information"
        verbose_name_plural = "Company Information"

    def __str__(self):
        return self.name


class Service(models.Model):
    """Services offered by the company"""
    title = models.CharField(max_length=200)
    title_ar = models.CharField(max_length=200, blank=True, null=True, help_text="Arabic title")
    description = models.TextField()
    description_ar = models.TextField(blank=True, null=True, help_text="Arabic description")
    icon = models.CharField(max_length=50, blank=True, help_text="Icon name for frontend")
    featured_image = models.ImageField(upload_to='services/', blank=True, null=True, help_text="Main service image")
    featured_video = models.FileField(upload_to='services/videos/', blank=True, null=True, help_text="Main service demonstration video")
    order = models.IntegerField(default=0, help_text="Display order")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'title']

    def __str__(self):
        return self.title


class StrategicObjective(models.Model):
    """Strategic objectives of the company"""
    title = models.CharField(max_length=200)
    title_ar = models.CharField(max_length=200, blank=True, null=True, help_text="Arabic title")
    description = models.TextField()
    description_ar = models.TextField(blank=True, null=True, help_text="Arabic description")
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'title']

    def __str__(self):
        return self.title


class Project(models.Model):
    """Completed projects showcase"""
    title = models.CharField(max_length=200)
    title_ar = models.CharField(max_length=200, blank=True, null=True, help_text="Arabic title")
    description = models.TextField()
    description_ar = models.TextField(blank=True, null=True, help_text="Arabic description")
    location = models.CharField(max_length=200, blank=True)
    location_ar = models.CharField(max_length=200, blank=True, null=True, help_text="Arabic location")
    completion_date = models.DateField(blank=True, null=True)
    category = models.CharField(max_length=100, blank=True, help_text="e.g., Greenhouse, Landscaping, etc.")
    category_ar = models.CharField(max_length=100, blank=True, null=True, help_text="Arabic category")
    featured_image = models.ImageField(upload_to='projects/', blank=True, null=True)
    video = models.FileField(upload_to='projects/videos/', blank=True, null=True, help_text="Project demonstration video")
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-completion_date', '-created_at']

    def __str__(self):
        return self.title


class ServiceImage(models.Model):
    """Gallery images for services"""
    service = models.ForeignKey(Service, related_name='images', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='services/gallery/')
    caption = models.CharField(max_length=200, blank=True)
    order = models.IntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'uploaded_at']

    def __str__(self):
        return f"{self.service.title} - Image {self.order}"


class ServiceVideo(models.Model):
    """Gallery videos for services"""
    service = models.ForeignKey(Service, related_name='videos', on_delete=models.CASCADE)
    video = models.FileField(upload_to='services/videos/')
    caption = models.CharField(max_length=200, blank=True)
    order = models.IntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'uploaded_at']

    def __str__(self):
        return f"{self.service.title} - Video {self.order}"


class ProjectImage(models.Model):
    """Gallery images for projects"""
    project = models.ForeignKey(Project, related_name='images', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='projects/gallery/')
    caption = models.CharField(max_length=200, blank=True)
    order = models.IntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'uploaded_at']

    def __str__(self):
        return f"{self.project.title} - Image {self.order}"


class ProjectVideo(models.Model):
    """Gallery videos for projects"""
    project = models.ForeignKey(Project, related_name='videos', on_delete=models.CASCADE)
    video = models.FileField(upload_to='projects/videos/')
    caption = models.CharField(max_length=200, blank=True)
    order = models.IntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'uploaded_at']

    def __str__(self):
        return f"{self.project.title} - Video {self.order}"


class TrainingProgram(models.Model):
    """Agricultural training and capacity building programs"""
    title = models.CharField(max_length=200)
    title_ar = models.CharField(max_length=200, blank=True, null=True, help_text="Arabic title")
    description = models.TextField()
    description_ar = models.TextField(blank=True, null=True, help_text="Arabic description")
    duration = models.CharField(max_length=100, blank=True, help_text="e.g., 3 days, 2 weeks")
    duration_ar = models.CharField(max_length=100, blank=True, null=True, help_text="Arabic duration")
    level = models.CharField(max_length=50, blank=True, help_text="e.g., Beginner, Intermediate, Advanced")
    level_ar = models.CharField(max_length=50, blank=True, null=True, help_text="Arabic level")
    topics = models.TextField(help_text="Key topics covered (one per line)")
    topics_ar = models.TextField(blank=True, null=True, help_text="Arabic topics (one per line)")
    image = models.ImageField(upload_to='training/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class ContactSubmission(models.Model):
    """Contact form submissions"""
    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=50, blank=True)
    subject = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    submitted_at = models.DateTimeField(default=timezone.now)
    is_read = models.BooleanField(default=False)
    notes = models.TextField(blank=True, help_text="Admin notes")

    class Meta:
        ordering = ['-submitted_at']
        verbose_name = "Contact Submission"
        verbose_name_plural = "Contact Submissions"

    def __str__(self):
        return f"{self.name} - {self.submitted_at.strftime('%Y-%m-%d %H:%M')}"


class SocialMedia(models.Model):
    """Social media links"""
    platform = models.CharField(max_length=50, help_text="e.g., Facebook, Twitter, Instagram, LinkedIn")
    url = models.URLField()
    icon = models.CharField(max_length=50, blank=True)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order', 'platform']
        verbose_name = "Social Media Link"
        verbose_name_plural = "Social Media Links"

    def __str__(self):
        return self.platform
