# this file contains tests for the Task model and API endpoints,
#  ensuring that the basic CRUD operations work as expected and that the API responds with the correct status codes and data.

from django.test import override_settings  # allows us to temporarily override Django settings for the duration of the test case
from django.urls import reverse # used to reverse-resolve URL names into actual URLs, making it easier to reference API endpoints in tests
from rest_framework import status # provides a set of standard HTTP status codes that can be used in assertions to check the responses from the API endpoints
from rest_framework.test import APITestCase # a test case class provided by Django REST Framework that extends Django's TestCase and can send fake API requests during tests.

from .models import Task #imports the task model to create test data and verify the database state during tests


@override_settings(ALLOWED_HOSTS=['testserver'])# temporarily allows Django's test client 'testserver' during the test class
class TaskApiTests(APITestCase): # this creates a test class
    def setUp(self):
        self.list_url = reverse('task-list')
        self.task = Task.objects.create(
            title='Existing task',
            description='Already in the database',
            status='incomplete',
        )

    def test_task_string_representation_is_title(self):
        self.assertEqual(str(self.task), 'Existing task')

    def test_can_list_tasks(self):
        response = self.client.get(self.list_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], self.task.title)

    def test_can_create_task(self):
        payload = {
            'title': 'New task',
            'description': 'Created from the API',
            'status': 'in_progress',
            'due_date': None,
        }

        response = self.client.post(self.list_url, payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Task.objects.count(), 2)
        self.assertEqual(response.data['title'], payload['title'])
        self.assertEqual(response.data['status'], payload['status'])

    def test_create_task_requires_title(self):
        payload = {
            'title': '',
            'description': 'Missing a title',
            'status': 'incomplete',
            'due_date': None,
        }

        response = self.client.post(self.list_url, payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('title', response.data)

    def test_can_retrieve_task(self):
        detail_url = reverse('task-detail', args=[self.task.id])

        response = self.client.get(detail_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['id'], self.task.id)
        self.assertEqual(response.data['title'], self.task.title)

    def test_can_update_task(self):
        detail_url = reverse('task-detail', args=[self.task.id])
        payload = {
            'title': 'Updated task',
            'description': 'Changed by the API',
            'status': 'completed',
            'due_date': None,
        }

        response = self.client.put(detail_url, payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.task.refresh_from_db()
        self.assertEqual(self.task.title, payload['title'])
        self.assertEqual(self.task.status, payload['status'])

    def test_can_delete_task(self):
        detail_url = reverse('task-detail', args=[self.task.id])

        response = self.client.delete(detail_url)

        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Task.objects.filter(id=self.task.id).exists())
