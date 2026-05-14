#this returns the requested information by the user.

from django.urls import path, include  #URL routing tools
from rest_framework.routers import DefaultRouter #creates REST API URLs automatically
from .views import TaskViewSet #import the TaskViewSet from the views.py file to use it in the router


# this generates all API endpoints for the TaskViewSet, including list, create, retrieve, update, and delete operations for tasks.
router = DefaultRouter() 
router.register(r'tasks', TaskViewSet, basename='task')
#This automatically creates these endpoints:
#GET /tasks/ → List all tasks
#POST /tasks/ → Create task
#GET /tasks/{id}/ → Get specific task/retrieve task
#PUT /tasks/{id}/ → Update task
#DELETE /tasks/{id}/ → Delete task

urlpatterns = [
    path('', include(router.urls)),
]
# the path function is used to include the router's URLs in the url patterns list,
#  which Django uses to route incoming HTTP requests to the appropriate view based on the URL pattern.