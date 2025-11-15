#!/usr/bin/env python3
"""
Django Migration Script for Video Support
This script creates and applies migrations for the video fields added to Project and Service models.
"""

import os
import sys
import subprocess

def run_migration():
    """Create and apply Django migrations for video support."""
    
    # Set Django settings
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'agrifood_backend.settings')
    
    try:
        import django
        django.setup()
        
        print("🚀 Creating migrations for video support...")
        
        # Create migrations
        print("📝 Creating migration files...")
        result = subprocess.run([
            sys.executable, 'manage.py', 'makemigrations', 'api'
        ], capture_output=True, text=True, cwd='backend')
        
        if result.returncode == 0:
            print("✅ Migrations created successfully!")
            print(result.stdout)
        else:
            print("❌ Failed to create migrations:")
            print(result.stderr)
            return False
        
        # Apply migrations
        print("\n🔄 Applying migrations...")
        result = subprocess.run([
            sys.executable, 'manage.py', 'migrate'
        ], capture_output=True, text=True, cwd='backend')
        
        if result.returncode == 0:
            print("✅ Migrations applied successfully!")
            print(result.stdout)
            return True
        else:
            print("❌ Failed to apply migrations:")
            print(result.stderr)
            return False
            
    except Exception as e:
        print(f"❌ Error during migration: {e}")
        return False

if __name__ == "__main__":
    success = run_migration()
    if success:
        print("\n🎉 Video support migration completed!")
        print("\n📋 Next steps:")
        print("1. Start the backend server: python manage.py runserver")
        print("2. Access Django admin at: http://localhost:8000/admin/")
        print("3. Upload videos to projects and services")
        print("4. Start the frontend: npm run dev")
    else:
        print("\n❌ Migration failed. Please check the error messages above.")
        sys.exit(1)
