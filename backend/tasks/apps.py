# this is the configuartion file for my app.  it tells Django abnout my app settings and metadata
from django.apps import AppConfig

# this is the standard Django pattern for app configuration.
class TasksConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'tasks' #this is the name of the app/folder, which is used to reference it in other parts of the project, such as in urls.py and views.py.
# extra  information
# BigAutoField(64bit integer) - default, 8bytes, auto-incrementing primary key field. It is used to automatically generate unique IDs for each record in the database, and it can handle a very large number of records without running out of unique IDs.
# AutoField(32bit integer) - 4bytes, auto-incrementing primary key field. It is used to automatically generate unique IDs for each record in the database, but it has a smaller range than BigAutoField, which means it can run out of unique IDs if you have a very large number of records.
#UUIDField - 16bytes, universally unique identifier field. It is used to generate unique IDs that are not based on an auto-incrementing integer, which can be useful in distributed systems or when you want to ensure uniqueness across different databases.
# In this case, I chose BigAutoField to ensure that my application can handle a large number of tasks without running into issues with unique ID generation.