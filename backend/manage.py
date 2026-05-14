# this is the main entry point for Django's command-line utility, 
# which allows you to perform various administrative tasks such as running the development server, 
# applying database migrations, and creating new applications. 
# The script sets up the necessary environment and imports the required modules to execute these tasks effectively.

#!/usr/bin/env python
"""Django's command-line utility for administrative tasks."""
import os
import sys


def main():
    """Run administrative tasks."""
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')# tells django to load settings from config/settings.py and sets up the entire Django configuration.
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Are you sure it's installed and "
            "available on your PYTHONPATH environment variable? Did you "
            "forget to activate a virtual environment?"
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == '__main__':
    main()
