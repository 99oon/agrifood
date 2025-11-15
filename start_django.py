#!/usr/bin/env python3
import subprocess
import time

# Start Django backend
print("Starting Django backend...")
django_proc = subprocess.Popen(
    ["bash", "-c", "cd /workspace/agrifood-website/backend && source venv/bin/activate && python manage.py runserver 0.0.0.0:8000"],
    shell=False
)

time.sleep(3)

print("\n" + "="*60)
print("AgriFood Website is running!")
print("="*60)
print(f"Frontend: http://localhost:5173 (already running)")
print(f"Backend API: http://localhost:8000/api")
print(f"Django Admin: http://localhost:8000/admin")
print(f"  Username: admin")
print(f"  Password: admin123")
print("="*60)

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print("\nStopping Django server...")
    django_proc.terminate()
    django_proc.wait()
    print("Server stopped.")
