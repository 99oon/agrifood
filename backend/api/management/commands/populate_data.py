from django.core.management.base import BaseCommand
from api.models import (
    CompanyInfo, Service, StrategicObjective, Project,
    TrainingProgram, SocialMedia
)


class Command(BaseCommand):
    help = 'Populate database with initial AgriFood data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Populating database with initial data...')

        # Create or update Company Info
        company_info, created = CompanyInfo.objects.update_or_create(
            id=1,
            defaults={
                'name': 'AgriFood Agricultural Business',
                'description': 'Specialized enterprise providing comprehensive solutions for protected and modern agriculture in Sudan',
                'vision': 'To be pioneers in applying innovation and modern agricultural technologies for food security and environmental sustainability',
                'mission': 'Excellence in integrated agricultural solutions supporting transition towards smart agriculture',
                'values': 'Integrity, Professionalism, Innovation, Perfection, Networking and Partnership Building'
            }
        )
        self.stdout.write(f'{"Created" if created else "Updated"} company info')

        # Create Services
        services_data = [
            {
                'title': 'Design, Installation, and Maintenance of Greenhouses',
                'description': 'Complete solutions for protected cultivation including design, construction, and ongoing maintenance of modern greenhouse facilities to optimize crop production.',
                'icon': 'home',
                'order': 1
            },
            {
                'title': 'Management and Execution of Agricultural Projects',
                'description': 'End-to-end project management services from planning to execution, ensuring successful implementation of agricultural initiatives.',
                'icon': 'clipboard-list',
                'order': 2
            },
            {
                'title': 'Marketing of Agricultural Products',
                'description': 'Strategic marketing services to help farmers and producers reach wider markets and maximize the value of their agricultural products.',
                'icon': 'shopping-cart',
                'order': 3
            },
            {
                'title': 'Agricultural Training and Capacity Building',
                'description': 'Professional training programs designed to enhance agricultural skills and promote adoption of modern farming techniques.',
                'icon': 'academic-cap',
                'order': 4
            },
            {
                'title': 'Landscaping and Pest Control',
                'description': 'Professional garden coordination and integrated pest management services to maintain healthy and attractive agricultural and landscape environments.',
                'icon': 'leaf',
                'order': 5
            }
        ]

        for service_data in services_data:
            service, created = Service.objects.get_or_create(
                title=service_data['title'],
                defaults=service_data
            )
            self.stdout.write(f'{"Created" if created else "Found"} service: {service.title}')

        # Create Strategic Objectives
        objectives_data = [
            {
                'title': 'Maximizing Benefit from Protected Cultivation',
                'description': 'Optimize the use of greenhouse and protected agriculture technologies to increase yields and improve crop quality year-round.',
                'order': 1
            },
            {
                'title': 'Reducing Agricultural Losses and Enhancing Product Value',
                'description': 'Implement best practices and modern techniques to minimize crop losses and maximize the market value of agricultural products.',
                'order': 2
            },
            {
                'title': 'Disseminating Smart and Sustainable Agriculture Concepts',
                'description': 'Promote and implement smart agricultural practices that ensure environmental sustainability and long-term productivity.',
                'order': 3
            },
            {
                'title': 'Developing Agricultural Skills Through Training and Technology',
                'description': 'Build local capacity through comprehensive training programs and technology transfer to create a skilled agricultural workforce.',
                'order': 4
            }
        ]

        for obj_data in objectives_data:
            objective, created = StrategicObjective.objects.get_or_create(
                title=obj_data['title'],
                defaults=obj_data
            )
            self.stdout.write(f'{"Created" if created else "Found"} objective: {objective.title}')

        # Create Sample Projects
        projects_data = [
            {
                'title': 'Modern Greenhouse Complex - Khartoum',
                'description': 'Designed and installed a state-of-the-art greenhouse complex spanning 5 hectares for vegetable production, featuring climate control systems and drip irrigation.',
                'location': 'Khartoum, Sudan',
                'category': 'Greenhouse Installation',
                'is_featured': True
            },
            {
                'title': 'Sustainable Farm Development Project',
                'description': 'Comprehensive agricultural project including land preparation, irrigation system installation, and training of local farmers in modern farming techniques.',
                'location': 'Gezira, Sudan',
                'category': 'Project Management',
                'is_featured': True
            },
            {
                'title': 'Urban Landscaping Initiative',
                'description': 'Large-scale landscaping project for corporate and residential areas, incorporating sustainable practices and native plant species.',
                'location': 'Omdurman, Sudan',
                'category': 'Landscaping',
                'is_featured': False
            }
        ]

        for project_data in projects_data:
            project, created = Project.objects.get_or_create(
                title=project_data['title'],
                defaults=project_data
            )
            self.stdout.write(f'{"Created" if created else "Found"} project: {project.title}')

        # Create Training Programs
        training_data = [
            {
                'title': 'Modern Greenhouse Management',
                'description': 'Comprehensive training on greenhouse operations, climate control, and protected cultivation techniques for optimal crop production.',
                'duration': '2 weeks',
                'level': 'Intermediate',
                'topics': 'Climate control systems\nIrrigation management\nPest and disease management\nCrop rotation in greenhouses\nHarvest and post-harvest handling'
            },
            {
                'title': 'Smart Agriculture Technologies',
                'description': 'Introduction to modern agricultural technologies including precision farming, IoT sensors, and data-driven decision making.',
                'duration': '1 week',
                'level': 'Beginner',
                'topics': 'Introduction to precision agriculture\nSensor technologies\nData collection and analysis\nIrrigation automation\nMobile applications for farming'
            },
            {
                'title': 'Sustainable Farming Practices',
                'description': 'Training focused on environmentally sustainable agricultural methods that ensure long-term productivity and environmental health.',
                'duration': '3 days',
                'level': 'All Levels',
                'topics': 'Organic farming principles\nSoil health management\nWater conservation techniques\nIntegrated pest management\nComposting and natural fertilizers'
            }
        ]

        for training in training_data:
            program, created = TrainingProgram.objects.get_or_create(
                title=training['title'],
                defaults=training
            )
            self.stdout.write(f'{"Created" if created else "Found"} training: {program.title}')

        # Create Social Media Links
        social_media_data = [
            {
                'platform': 'Facebook',
                'url': 'https://facebook.com/agrifoodsdn',
                'icon': 'facebook',
                'order': 1
            },
            {
                'platform': 'Twitter',
                'url': 'https://twitter.com/agrifoodsdn',
                'icon': 'twitter',
                'order': 2
            },
            {
                'platform': 'LinkedIn',
                'url': 'https://linkedin.com/company/agrifood',
                'icon': 'linkedin',
                'order': 3
            },
            {
                'platform': 'Instagram',
                'url': 'https://instagram.com/agrifoodsdn',
                'icon': 'instagram',
                'order': 4
            }
        ]

        for social_data in social_media_data:
            social, created = SocialMedia.objects.get_or_create(
                platform=social_data['platform'],
                defaults=social_data
            )
            self.stdout.write(f'{"Created" if created else "Found"} social media: {social.platform}')

        self.stdout.write(self.style.SUCCESS('Successfully populated database!'))
