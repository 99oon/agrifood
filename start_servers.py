#!/usr/bin/env python3
import subprocess
import sys
import time
from pathlib import Path

# Start Django backend
print("Starting Django backend...")
django_proc = subprocess.Popen(
    ["./venv/bin/python", "manage.py", "runserver", "0.0.0.0:8000"],
    cwd="./backend"
)

# Start frontend preview server
print("Starting frontend server...")
frontend_proc = subprocess.Popen(
    ["pnpm", "dev", "--port", "5173", "--host", "0.0.0.0"],
    cwd="./agrifood-frontend"
)

print("\n" + "="*60)
print("AgriFood Website is running!")
print("="*60)
print(f"Frontend: http://localhost:5173")
print(f"Backend API: http://localhost:8000/api")
print(f"Django Admin: http://localhost:8000/admin")
print("="*60)
print("\nPress Ctrl+C to stop all servers\n")

try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print("\nStopping servers...")
    django_proc.terminate()
    frontend_proc.terminate()
    django_proc.wait()
    frontend_proc.wait()
    print("Servers stopped.")
