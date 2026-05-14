#request handlers that process incoming HTTP requests and return appropriate responses.

from rest_framework import viewsets
from .models import Task
from .serializers import TaskSerializer

# A viewset that handles all CRUD operations(create, read, update, delete)
class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all() #tells Django to Get all the tasks from the database when this viewset is accessed
    serializer_class = TaskSerializer
#this tells Django to convert data to/from JSON because when the frontend sends JSON data, it converts it to python and stores it in the database and vice versa.