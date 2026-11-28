import os
import sys
from pathlib import Path

# Add backend root to sys.path so Vercel's api/index.py resolves civicmind apps cleanly
BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from civicmind.wsgi import application

app = application
