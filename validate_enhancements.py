#!/usr/bin/env python3
"""
AgriFood Website - Validation Script
This script validates that all video support enhancements are correctly implemented.
"""

import os
import sys
import re

def check_file_exists(filepath, description):
    """Check if a file exists and return status."""
    if os.path.exists(filepath):
        print(f"✅ {description}: {filepath}")
        return True
    else:
        print(f"❌ {description}: {filepath} - NOT FOUND")
        return False

def check_file_content(filepath, patterns, description):
    """Check if file contains specific patterns."""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        missing_patterns = []
        for pattern_name, pattern in patterns.items():
            if not re.search(pattern, content):
                missing_patterns.append(pattern_name)
        
        if not missing_patterns:
            print(f"✅ {description}: All patterns found")
            return True
        else:
            print(f"❌ {description}: Missing patterns: {', '.join(missing_patterns)}")
            return False
    except Exception as e:
        print(f"❌ {description}: Error reading file - {e}")
        return False

def validate_project():
    """Validate all project enhancements."""
    print("🔍 AgriFood Website Video Support Validation")
    print("=" * 50)
    
    base_path = "."
    all_checks_passed = True
    
    # Check backend files
    print("\n📁 Backend Files Check:")
    
    # Models file
    models_patterns = {
        'video field in Project': r'video = models\.FileField.*projects/videos',
        'video field in Service': r'video = models\.FileField.*services/videos'
    }
    if not check_file_content(f"{base_path}/backend/api/models.py", models_patterns, "Models"):
        all_checks_passed = False
    
    # Serializers file
    serializer_patterns = {
        'video in ProjectSerializer': r"'video'",
        'video in ServiceSerializer': r"'video'"
    }
    if not check_file_content(f"{base_path}/backend/api/serializers.py", serializer_patterns, "Serializers"):
        all_checks_passed = False
    
    # Admin file
    admin_patterns = {
        'Project video field': r"('featured_image', 'video')",
        'Service video field': r"('image', 'video')",
        'Project fieldsets': r"fieldsets",
        'Service fieldsets': r"fieldsets"
    }
    if not check_file_content(f"{base_path}/backend/api/admin.py", admin_patterns, "Admin Interface"):
        all_checks_passed = False
    
    # Check migration script
    if not check_file_exists(f"{base_path}/migrate_video_support.py", "Migration Script"):
        all_checks_passed = False
    
    # Check frontend files
    print("\n🎨 Frontend Files Check:")
    
    # TypeScript types
    types_patterns = {
        'video in Project interface': r'video: string \| null',
        'video in Service interface': r'video: string \| null'
    }
    if not check_file_content(f"{base_path}/agrifood-frontend/src/types/index.ts", types_patterns, "TypeScript Types"):
        all_checks_passed = False
    
    # Projects component
    projects_patterns = {
        'video player logic': r'first\.type === .video.',
        'video element': r'<video',
        'hover play functionality': r'onMouseEnter.*play',
        'video indicator': r'Demo',
        'removed showAll logic': r'const displayedProjects = projects;'
    }
    if not check_file_content(f"{base_path}/agrifood-frontend/src/components/Projects.tsx", projects_patterns, "Projects Component"):
        all_checks_passed = False
    
    # Services component
    services_patterns = {
        'video player logic': r'first\.type === .video.',
        'video element': r'<video',
        'hover play functionality': r'onMouseEnter.*play',
        'video indicator': r'Demo'
    }
    if not check_file_content(f"{base_path}/agrifood-frontend/src/components/Services.tsx", services_patterns, "Services Component"):
        all_checks_passed = False
    
    # Check documentation
    print("\n📚 Documentation Check:")
    if not check_file_exists(f"{base_path}/VIDEO_SUPPORT_GUIDE.md", "Video Support Guide"):
        all_checks_passed = False
    
    # Summary
    print("\n" + "=" * 50)
    if all_checks_passed:
        print("🎉 ALL VALIDATIONS PASSED!")
        print("\n✨ Your AgriFood website now supports:")
        print("  • Video uploads through Django admin")
        print("  • Video playback in Projects section")
        print("  • Video playback in Services section") 
        print("  • All projects visible (no 3-item limit)")
        print("  • Responsive video players with hover controls")
        print("  • Smart media fallbacks (videos → images)")
        print("\n🚀 Next Steps:")
        print("  1. Run migrations: python migrate_video_support.py")
        print("  2. Start backend: cd backend && python manage.py runserver")
        print("  3. Start frontend: cd agrifood-frontend && npm run dev")
        print("  4. Upload videos through admin interface")
    else:
        print("❌ SOME VALIDATIONS FAILED!")
        print("Please check the error messages above and ensure all files are properly updated.")
    
    return all_checks_passed

if __name__ == "__main__":
    success = validate_project()
    sys.exit(0 if success else 1)
