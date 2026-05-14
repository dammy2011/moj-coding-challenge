# Import both the serializers library and the Task model
# serializers converts data to and from JSON format, which is essential for API communication between the frontend and backend. 
# The Task model defines the structure of the task data in the database.

from rest_framework import serializers
from .models import Task

# creates a serializer specifically for the task model and the ModelSerializer automatically create a serializer based on model fields.
class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id', 'title', 'description', 'status', 'due_date']
