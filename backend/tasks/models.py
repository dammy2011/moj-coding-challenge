#this defines the database structure for tasks. this creates a Task table in MySQL with all the field I need.
from django.db import models

# Create your models here.
# first we define the database struture named task and describe the status fields
class Task(models.Model):
    STATUS_CHOICES = [
        ('incomplete', 'Incomplete'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed')
    ]
# the properties of the task
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='incomplete')
    due_date = models.DateTimeField(blank=True, null=True)
    
    # this method is used to return a string representation of the Task object rather than  default which is task object(1)
    # it actually returns the task title. this is useful for debugging and for displaying the task in the admin interface.
    # making it easier to identify each task when viewing a list of tasks in the admin panel or when printing the task object in the console.
    def __str__(self):
        return self.title
 