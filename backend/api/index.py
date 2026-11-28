import os
import sys
from pathlib import Path

# Add backend root to sys.path so Vercel's api/index.py resolves civicmind apps cleanly
BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from civicmind.wsgi import application

# When running on Vercel without a remote MySQL DB configured, initialize ephemeral /tmp SQLite on cold start
if os.getenv("VERCEL") and os.getenv("DB_ENGINE", "sqlite").lower() != "mysql":
    tmp_db = Path("/tmp/db.sqlite3")
    if not tmp_db.exists():
        from django.core.management import call_command

        call_command("migrate", interactive=False, verbosity=0)
        call_command("seed_civicmind", verbosity=0)

app = application
